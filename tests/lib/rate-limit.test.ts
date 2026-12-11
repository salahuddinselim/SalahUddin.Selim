import { afterEach, describe, it, expect, vi } from "vitest"
import { checkRateLimit, getIP, getRedisCredentials } from "@/lib/rate-limit"

function req(headers: Record<string, string>): Request {
  return new Request("https://example.com/api/test", { headers })
}

describe("getIP", () => {
  it("prefers x-vercel-forwarded-for (trusted header, unspoofable by client)", () => {
    expect(getIP(req({ "x-vercel-forwarded-for": "1.2.3.4", "x-forwarded-for": "5.6.7.8" }))).toBe(
      "1.2.3.4",
    )
  })

  it("takes the LAST entry of x-forwarded-for to defeat client spoofing", () => {
    // Trusted proxies append to the end; first entry is client-controllable
    expect(getIP(req({ "x-forwarded-for": "10.0.0.1, 10.0.0.2, 1.2.3.4" }))).toBe("1.2.3.4")
  })

  it("ignores a spoofed first x-forwarded-for entry", () => {
    const spoofed = getIP(req({ "x-forwarded-for": "evil-spoof, 1.2.3.4" }))
    expect(spoofed).toBe("1.2.3.4")
    expect(spoofed).not.toBe("evil-spoof")
  })

  it("falls back to x-real-ip when no other header is set", () => {
    expect(getIP(req({ "x-real-ip": "9.9.9.9" }))).toBe("9.9.9.9")
  })

  it("returns 'unknown' when no IP header is present", () => {
    expect(getIP(req({}))).toBe("unknown")
  })

  it("handles a single-entry x-forwarded-for without commas", () => {
    expect(getIP(req({ "x-forwarded-for": "1.2.3.4" }))).toBe("1.2.3.4")
  })

  it("trims whitespace from x-forwarded-for entries", () => {
    expect(getIP(req({ "x-forwarded-for": " 10.0.0.1 , 1.2.3.4 " }))).toBe("1.2.3.4")
  })
})

describe("getRedisCredentials", () => {
  const upstash = { UPSTASH_REDIS_REST_URL: "https://a.upstash.io", UPSTASH_REDIS_REST_TOKEN: "a" }
  const kv = { KV_REST_API_URL: "https://b.upstash.io", KV_REST_API_TOKEN: "b" }

  it("accepts the names copied from Upstash and the ones Vercel sets", () => {
    expect(getRedisCredentials(upstash)).toEqual({ url: "https://a.upstash.io", token: "a" })
    expect(getRedisCredentials(kv)).toEqual({ url: "https://b.upstash.io", token: "b" })
  })

  it("never pairs a URL with another database's token", () => {
    expect(getRedisCredentials({ UPSTASH_REDIS_REST_URL: "https://a.upstash.io", ...kv })).toEqual({
      url: "https://b.upstash.io",
      token: "b",
    })
    expect(
      getRedisCredentials({
        UPSTASH_REDIS_REST_URL: "https://a.upstash.io",
        KV_REST_API_TOKEN: "b",
      }),
    ).toBeNull()
  })
})

describe("checkRateLimit when Redis fails", () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.restoreAllMocks()
    vi.doUnmock("@upstash/ratelimit")
  })

  it("keeps limiting in memory instead of throwing", async () => {
    vi.stubEnv("KV_REST_API_URL", "https://b.upstash.io")
    vi.stubEnv("KV_REST_API_TOKEN", "wrong")
    const limit = vi.fn().mockRejectedValue(new Error("WRONGPASS"))
    vi.doMock("@upstash/ratelimit", () => ({
      Ratelimit: class {
        static slidingWindow = () => ({})
        limit = limit
      },
    }))
    vi.spyOn(console, "error").mockImplementation(() => {})

    const call = () =>
      checkRateLimit(req({ "x-real-ip": "1.1.1.1" }), "redis-down", { max: 1, windowMs: 60_000 })
    expect((await call()).success).toBe(true)
    expect((await call()).success).toBe(false)
    expect(limit).toHaveBeenCalledTimes(2)
  })
})
