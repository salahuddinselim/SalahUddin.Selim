import { beforeEach, describe, it, expect, vi } from "vitest"

const ask = vi.hoisted(() => [vi.fn(), vi.fn()])
vi.mock("next/cache", () => ({ unstable_cache: (fn: unknown) => fn }))
vi.mock("@/lib/chat/knowledge", () => ({ buildKnowledge: async () => "FACTS" }))
vi.mock("@/lib/chat/providers", () => ({
  providers: ask.map((fn, i) => ({ name: `p${i}`, ask: fn })),
}))

import { POST } from "@/app/api/chat/route"

const origin = "https://salah-uddin-selim.vercel.app"
const post = (ip: string, headers: Record<string, string> = { origin }, content = "Hi") =>
  POST(
    new Request(`${origin}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-vercel-forwarded-for": ip, ...headers },
      body: JSON.stringify({ messages: [{ role: "user", content }] }),
    }),
  )

describe("POST /api/chat", () => {
  beforeEach(() => {
    ask.forEach((fn) => fn.mockReset())
    vi.spyOn(console, "error").mockImplementation(() => {})
  })

  it("rejects requests that don't come from this site", async () => {
    expect((await post("1.1.1.1", {})).status).toBe(403)
    expect(ask[0]).not.toHaveBeenCalled()
  })

  it("falls through to the next provider on failure", async () => {
    ask[0].mockRejectedValue(new Error("down"))
    ask[1].mockResolvedValue('{"onTopic":true,"answer":"Hello"}')
    expect(await (await post("2.2.2.2")).json()).toEqual({ role: "assistant", content: "Hello" })
  })

  it("retries when a Bangla question is answered in English", async () => {
    ask[0].mockResolvedValue('{"onTopic":true,"answer":"Hello"}')
    ask[1].mockResolvedValue('{"onTopic":true,"answer":"হ্যালো"}')
    const reply = async (ip: string) =>
      (await (await post(ip, { origin }, "তিনি কে?")).json()).content
    expect(await reply("6.6.6.6")).toBe("হ্যালো")
    ask[1].mockRejectedValue(new Error("down"))
    expect(await reply("7.7.7.7")).toBe("Hello")
  })

  it("apologises instead of erroring when every provider is down", async () => {
    ask.forEach((fn) => fn.mockRejectedValue(new Error("down")))
    const res = await post("5.5.5.5")
    expect(res.status).toBe(200)
    expect((await res.json()).content).toMatch(/try again/)
  })

  it("rate limits one visitor without blocking another", async () => {
    ask[0].mockResolvedValue('{"onTopic":true,"answer":"Hello"}')
    for (let i = 0; i < 5; i++) expect((await post("3.3.3.3")).status).toBe(200)
    const limited = await post("3.3.3.3")
    expect(limited.status).toBe(429)
    expect(Number(limited.headers.get("Retry-After"))).toBeGreaterThan(0)
    expect((await post("4.4.4.4")).status).toBe(200)
  })
})
