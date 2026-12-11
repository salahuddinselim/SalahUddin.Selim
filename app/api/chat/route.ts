import { unstable_cache } from "next/cache"
import { NextResponse } from "next/server"
import { checkRateLimit } from "@/lib/rate-limit"
import { corsResponse, addCorsHeaders, requireSameOrigin } from "@/lib/cors"
import { buildKnowledge } from "@/lib/chat/knowledge"
import {
  REFUSAL,
  SUGGESTED_QUESTIONS,
  buildSystemPrompt,
  isBangla,
  parseQuestions,
  readReply,
} from "@/lib/chat/guard"
import { providers } from "@/lib/chat/providers"

export const runtime = "nodejs"
export const maxDuration = 30

const UNAVAILABLE =
  "I'm a bit overloaded right now, so please try again in a minute. Meanwhile, Salah's projects, skills, and education are all on this site, or you can email selimsalahuddin19@gmail.com."

const MINUTE = 60_000
const HOUR = 60 * MINUTE

// Checked in order. The last one is shared by all visitors and protects the
// AI quota from a distributed flood that stays under the per-IP limits.
const LIMITS = [
  { name: "chat-minute", max: 5, windowMs: MINUTE },
  { name: "chat-hour", max: 20, windowMs: HOUR },
  { name: "chat-global-day", max: 400, windowMs: 24 * HOUR, identifier: "all" },
]

/** Throws when every provider fails, so a failure is never cached. */
async function answer(questions: string[]): Promise<string> {
  const system = buildSystemPrompt(await buildKnowledge())
  const wantsBangla = isBangla(questions[questions.length - 1])
  // Right answer, wrong language: only used if no provider does better.
  let wrongLanguage: string | null = null
  for (const provider of providers) {
    try {
      const content = readReply(await provider.ask(system, questions))
      if (content && wantsBangla && content !== REFUSAL && !isBangla(content)) {
        wrongLanguage ??= content
        continue
      }
      if (content) return content
      console.error(`[chat] ${provider.name}: unusable reply`)
    } catch (error) {
      console.error(
        `[chat] ${provider.name} failed:`,
        error instanceof Error ? error.message : error,
      )
    }
  }
  if (wrongLanguage) return wrongLanguage
  throw new Error("All chat providers failed")
}

// Most visitors only tap a suggested question, so this keeps them off the
// free-tier AI quota (15 requests a minute) and makes the reply instant.
const answerSuggested = unstable_cache((q: string) => answer([q]), ["chat-suggested"], {
  revalidate: 3600,
  tags: ["sanity"],
})

export async function POST(request: Request) {
  const json = (body: unknown, init?: ResponseInit) =>
    addCorsHeaders(request, NextResponse.json(body, init))

  if (!requireSameOrigin(request)) return json({ error: "Forbidden" }, { status: 403 })
  if (!(request.headers.get("content-type") ?? "").includes("application/json")) {
    return json({ error: "Unsupported media type" }, { status: 415 })
  }

  for (const { name, identifier, ...config } of LIMITS) {
    const { success, reset } = await checkRateLimit(request, name, config, identifier)
    if (!success) {
      const seconds = Math.max(1, Math.ceil((reset - Date.now()) / 1000))
      return json(
        { error: "You've asked a lot of questions. Please try again a little later." },
        { status: 429, headers: { "Retry-After": String(seconds) } },
      )
    }
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return json({ error: "Invalid JSON body" }, { status: 400 })
  }
  const questions = parseQuestions(body)
  if (!questions) return json({ error: "Invalid message" }, { status: 422 })

  const question = questions[questions.length - 1]
  try {
    const content = SUGGESTED_QUESTIONS.includes(question)
      ? await answerSuggested(question)
      : await answer(questions)
    return json({ role: "assistant", content })
  } catch {
    return json({ role: "assistant", content: UNAVAILABLE })
  }
}

export async function OPTIONS(request: Request) {
  return corsResponse(request)
}
