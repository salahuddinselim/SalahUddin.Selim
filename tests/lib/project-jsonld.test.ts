import { describe, it, expect } from "vitest"
import { buildProjectJsonLd, serializeJsonLd } from "@/lib/project-jsonld"

const url = "https://example.com/projects/agripos"
const base = {
  title: "AgriPOS",
  description: "POS app",
  technologies: ["Next.js", "React"],
  year: 2026,
}

describe("buildProjectJsonLd", () => {
  it("types projects with a repo as SoftwareSourceCode with codeRepository", () => {
    const [work] = buildProjectJsonLd({ ...base, githubUrl: "https://github.com/x/y" }, url)[
      "@graph"
    ]
    expect(work["@type"]).toBe("SoftwareSourceCode")
    expect(work).toMatchObject({
      codeRepository: "https://github.com/x/y",
      keywords: "Next.js, React",
    })
  })

  it("falls back to CreativeWork without a repo", () => {
    const [work] = buildProjectJsonLd(base, url)["@graph"]
    expect(work["@type"]).toBe("CreativeWork")
    expect(work).not.toHaveProperty("codeRepository")
  })

  it("links the author to the site-wide Person node", () => {
    const [work] = buildProjectJsonLd(base, url)["@graph"]
    expect(work.author).toEqual({ "@id": "https://example.com/#person" })
  })

  it("emits a Home > Projects > Project breadcrumb", () => {
    const [, crumb] = buildProjectJsonLd(base, url)["@graph"]
    expect(
      crumb.itemListElement.map((i: { name: string; item: string }) => [i.name, i.item]),
    ).toEqual([
      ["Home", "https://example.com"],
      ["Projects", "https://example.com/projects"],
      ["AgriPOS", url],
    ])
  })

  it("escapes < when serializing", () => {
    expect(serializeJsonLd({ a: "</script>" })).not.toContain("</script>")
  })
})
