"use client"

import { useCallback, useMemo, useState } from "react"
import dynamic from "next/dynamic"
import { SectionHeading } from "@/components/ui/section-heading"
import { getSkillIcon } from "@/lib/sanity/icon-map"
import type { SanitySkill } from "@/types"
import { categoryDefaults, forgeSectionCopy } from "@/data"

const SkillCloud = dynamic(() => import("./skill-cloud").then((mod) => mod.SkillCloud), {
  ssr: false,
})

function categoryInfo(id: string) {
  return categoryDefaults[id] ?? { heading: id, description: "", color: "#00D9FF" }
}

export function ForgeSection({ skills }: { skills: SanitySkill[] }) {
  const grouped = useMemo(() => {
    const map: Record<string, SanitySkill[]> = {}
    for (const skill of skills) {
      const id = skill.category ?? "tools"
      ;(map[id] ??= []).push(skill)
    }
    return map
  }, [skills])
  const categoryIds = Object.keys(grouped)
  const [active, setActive] = useState<string | null>(categoryIds[0] ?? null)

  // The globe also holds categories that have no panel, so ignore those.
  const selectFromGlobe = useCallback(
    (id: string) => {
      if (grouped[id]) setActive(id)
    },
    [grouped],
  )

  return (
    <section className="mx-auto max-w-5xl px-5 pb-16 sm:px-6">
      <SectionHeading
        as="h1"
        centered
        eyebrow={forgeSectionCopy.eyecatch}
        title={forgeSectionCopy.heading}
        className="mb-2"
      />

      <div className="relative h-[380px] sm:h-[560px] md:h-[680px] lg:-mx-16">
        <SkillCloud onCategorySelect={selectFromGlobe} />
      </div>

      <div
        role="group"
        aria-label="Choose a skill category"
        className="mb-5 mt-6 flex flex-wrap justify-center gap-2 sm:justify-start"
      >
        {categoryIds.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={active === id}
            onClick={() => setActive((open) => (open === id ? null : id))}
            className="btn-chip"
          >
            <span
              aria-hidden
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: categoryInfo(id).color }}
            />
            {categoryInfo(id).heading}
          </button>
        ))}
      </div>

      {/* Every panel is in the page, so search engines see all the skills. */}
      {categoryIds.map((id) => {
        const info = categoryInfo(id)
        return (
          <article
            key={id}
            hidden={active !== id}
            className="skill-panel overflow-hidden rounded-lg border bg-white/[0.04]"
            style={{ borderColor: `${info.color}55`, boxShadow: `0 0 34px ${info.color}14` }}
          >
            <header className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
              <div>
                <h2 className="text-lg font-bold">{info.heading}</h2>
                {info.description && (
                  <p className="mt-1 text-sm text-foreground/65">{info.description}</p>
                )}
              </div>
              <span
                className="shrink-0 rounded-full border px-3 py-1 font-mono text-[11px]"
                style={{
                  color: info.color,
                  borderColor: `${info.color}55`,
                  backgroundColor: `${info.color}14`,
                }}
              >
                {grouped[id].length} skills
              </span>
            </header>
            <ul className="flex flex-wrap gap-2 p-5 sm:px-6">
              {grouped[id].map((skill) => {
                const Icon = getSkillIcon(skill.icon)
                return (
                  <li
                    key={skill._id || skill.name}
                    className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-foreground/85 transition-colors duration-500 hover:border-accent/45"
                  >
                    <Icon className="h-4 w-4" style={{ color: info.color }} aria-hidden />
                    {skill.name}
                  </li>
                )
              })}
            </ul>
          </article>
        )
      })}
    </section>
  )
}
