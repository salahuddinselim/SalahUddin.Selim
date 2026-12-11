"use client"

import { useState } from "react"

/** The Scope / Tech switch on a project card. Pressing the open one closes it. */
export function ProjectScopeTabs({ scope, tech }: { scope?: string; tech: string[] }) {
  const tabs = [...(scope ? ["Scope"] : []), ...(tech.length > 0 ? ["Tech"] : [])]
  const [active, setActive] = useState<string | null>(tabs[0] ?? null)
  if (tabs.length === 0) return null

  return (
    <div className="mb-5 mt-4">
      <div role="group" aria-label="Card details" className="flex gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={active === tab}
            onClick={() => setActive((open) => (open === tab ? null : tab))}
            className="btn-chip btn-chip-solid btn-chip-xs"
          >
            {tab}
          </button>
        ))}
      </div>
      {/* Both share one grid cell, so switching between them never changes the card's height. */}
      <div
        hidden={active === null}
        className="mt-3 grid text-sm leading-relaxed text-foreground/75"
      >
        {scope && (
          <p className={`col-start-1 row-start-1 ${active === "Scope" ? "" : "invisible"}`}>
            {scope}
          </p>
        )}
        {tech.length > 0 && (
          <ul
            aria-label="Technologies"
            className={`col-start-1 row-start-1 flex flex-wrap content-start gap-1.5 ${active === "Tech" ? "" : "invisible"}`}
          >
            {tech.map((name) => (
              <li
                key={name}
                className="rounded-full border border-accent/25 bg-accent/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-cyan-200/85"
              >
                {name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
