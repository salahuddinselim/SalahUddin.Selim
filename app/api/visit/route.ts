import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"
import {
  writeClient,
  VISITOR_DOC_ID,
  type VisitorStats,
  type CountryStat,
  type DeviceStat,
} from "@/lib/sanity/write"
import { checkRateLimit, getIP } from "@/lib/rate-limit"
import { corsResponse, addCorsHeaders, isPrimaryOrigin, requireSameOrigin } from "@/lib/cors"

const TIMEOUT_MS = 3500

async function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error("timeout")), ms)),
  ])
}

function getDevice(userAgent: string): string {
  const ua = userAgent.toLowerCase()
  if (ua.includes("iphone") || ua.includes("ipad")) return "iOS"
  if (ua.includes("android")) return "Android"
  if (ua.includes("mac")) return "macOS"
  if (ua.includes("windows")) return "Windows"
  if (ua.includes("linux")) return "Linux"
  return "Other"
}

function codeToFlag(code: string): string {
  return (
    String.fromCodePoint(code.codePointAt(0)! - 0x41 + 0x1f1e6) +
    String.fromCodePoint(code.codePointAt(1)! - 0x41 + 0x1f1e6)
  )
}

// Use Vercel's trusted edge headers when available; fall back to ip-api.com only in local dev.
async function lookupCountry(ip: string, request: NextRequest) {
  const vercelCode = request.headers.get("x-vercel-ip-country")
  if (vercelCode && vercelCode.length === 2) {
    const vercelRegion = request.headers.get("x-vercel-ip-country-region") ?? ""
    const name = vercelRegion ? `${vercelCode} (${vercelRegion})` : vercelCode
    return { name, code: vercelCode, flag: codeToFlag(vercelCode) }
  }

  // Local dev fallback only — not reached on Vercel production
  if (ip === "127.0.0.1" || ip === "unknown") return null
  try {
    const res = await fetch(`https://ip-api.com/json/${ip}?fields=status,country,countryCode`, {
      signal: AbortSignal.timeout(3000),
    })
    const data = await res.json()
    if (data.status !== "success") return null
    const code = data.countryCode as string
    return { name: data.country as string, code, flag: codeToFlag(code) }
  } catch {
    return null
  }
}

export async function POST(request: NextRequest) {
  if (!requireSameOrigin(request)) {
    return addCorsHeaders(request, NextResponse.json({ ok: false }, { status: 403 }))
  }

  if (request.method === "OPTIONS") {
    return corsResponse(request)
  }

  // Previews share the live Sanity dataset, so their visits are not counted.
  if (!isPrimaryOrigin(request)) return NextResponse.json({ ok: true })

  const { success: allowed } = await checkRateLimit(request, "visit", {
    max: 120,
    windowMs: 3600_000,
  })
  if (!allowed) {
    return NextResponse.json({ ok: true }, { status: 200 })
  }

  try {
    const ip = getIP(request)

    const ua = request.headers.get("user-agent") ?? "Unknown"
    const countryInfo = await lookupCountry(ip, request)

    const MAX_ATTEMPTS = 3
    let persisted = false

    for (let attempt = 0; attempt < MAX_ATTEMPTS && !persisted; attempt++) {
      const currentDoc = await withTimeout(
        writeClient.getDocument<VisitorStats & { _rev: string }>(VISITOR_DOC_ID),
        2500,
      ).catch(() => null)

      const now = new Date()
      const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`

      const total = (currentDoc?.totalViews ?? 0) + 1
      let thisMonthViews = (currentDoc?.thisMonthViews ?? 0) + 1
      let thisMonth = currentDoc?.thisMonth ?? monthKey

      if (thisMonth !== monthKey) {
        thisMonthViews = 1
        thisMonth = monthKey
      }

      const countries: CountryStat[] = currentDoc?.countries ?? []
      const devices: DeviceStat[] = currentDoc?.devices ?? []
      const monthlyHistory: { month: string; views: number }[] = currentDoc?.monthlyHistory ?? []

      if (countryInfo) {
        const existing = countries.find((c) => c.code === countryInfo.code)
        if (existing) {
          existing.count += 1
        } else {
          countries.push({ ...countryInfo, count: 1 })
        }
        countries.sort((a, b) => b.count - a.count)
      }

      const deviceName = getDevice(ua)
      const existingDevice = devices.find((d) => d.name === deviceName)
      if (existingDevice) {
        existingDevice.count += 1
      } else {
        devices.push({ name: deviceName, count: 1 })
      }
      devices.sort((a, b) => b.count - a.count)

      const historyEntry = monthlyHistory.find((h) => h.month === thisMonth)
      if (historyEntry) {
        historyEntry.views = thisMonthViews
      } else {
        monthlyHistory.push({ month: thisMonth, views: thisMonthViews })
      }
      monthlyHistory.sort((a, b) => a.month.localeCompare(b.month))

      const payload = {
        _id: VISITOR_DOC_ID,
        _type: "visitorStats",
        totalViews: total,
        thisMonthViews,
        thisMonth,
        countries,
        devices,
        monthlyHistory,
        lastUpdated: now.toISOString(),
      }

      try {
        const tx = writeClient.transaction()
        if (currentDoc) {
          tx.patch(VISITOR_DOC_ID, (p) => p.set(payload).ifRevisionId(currentDoc._rev))
        } else {
          tx.createIfNotExists(payload)
        }
        await withTimeout(tx.commit(), TIMEOUT_MS)
        persisted = true
      } catch {
        // revision conflict (or doc created concurrently) — retry with fresh doc
      }
    }

    const response = NextResponse.json({ ok: true, persisted })
    return addCorsHeaders(request, response)
  } catch {
    const response = NextResponse.json({ ok: true, persisted: false }, { status: 202 })
    return addCorsHeaders(request, response)
  }
}

export async function OPTIONS(request: Request) {
  return corsResponse(request)
}
