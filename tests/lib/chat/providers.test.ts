import { describe, expect, it } from "vitest"
import { formatQuestions, providers } from "@/lib/chat/providers"

describe("formatQuestions", () => {
  it("asks for a Bangla reply only when the current question is in Bangla", () => {
    expect(formatQuestions(["Ayn প্রজেক্টটি কী করে?"])).toContain("must be written in Bangla")
    expect(formatQuestions(["Ayn কী?", "What is Igris?"])).not.toContain(
      "must be written in Bangla",
    )
  })
})

describe("providers", () => {
  it("uses Gemini models only", () => {
    expect(providers.every((p) => p.name.startsWith("gemini-"))).toBe(true)
  })
})
