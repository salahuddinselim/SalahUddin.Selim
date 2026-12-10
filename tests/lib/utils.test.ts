import { describe, it, expect } from "vitest"
import { cn, splitParagraphs } from "@/lib/utils"

describe("cn", () => {
  it("merges class names", () => {
    expect(cn("px-4", "py-2")).toBe("px-4 py-2")
  })

  it("handles conditional classes via clsx", () => {
    expect(cn("base", false && "hidden", "visible")).toBe("base visible")
  })

  it("resolves tailwind conflicts (last wins)", () => {
    expect(cn("px-4", "px-6")).toBe("px-6")
  })

  it("accepts no arguments", () => {
    expect(cn()).toBe("")
  })

  it("handles undefined and null", () => {
    expect(cn("a", undefined, "b", null)).toBe("a b")
  })
})

describe("splitParagraphs", () => {
  it("splits on blank lines and trims", () => {
    expect(splitParagraphs("One.\n\n  Two.\n \nThree.")).toEqual(["One.", "Two.", "Three."])
  })

  it("keeps single newlines inside a paragraph", () => {
    expect(splitParagraphs("a\nb")).toEqual(["a\nb"])
  })

  it("handles empty input", () => {
    expect(splitParagraphs(undefined)).toEqual([])
    expect(splitParagraphs("  \n\n ")).toEqual([])
  })
})
