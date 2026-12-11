import type { TermGrade } from "@/data/grades"
import { InView } from "@/components/ui/in-view"
import { cn } from "@/lib/utils"

const MIN = 2.75
const MAX = 4.05
const GRIDLINES = [3, 3.5, 4]
const SERIES = [
  { key: "gpa", label: "Term GPA", color: "#d97706" },
  { key: "cgpa", label: "CGPA", color: "#0891b2" },
] as const

const yPct = (value: number) => ((MAX - value) / (MAX - MIN)) * 100
const formatGpa = (g: TermGrade) => `${g.gpaEstimated ? "≈ " : ""}${g.gpa.toFixed(2)}`

// Plain SVG + CSS. The lines draw from left to right when scrolled into view
// (.grade-plot in globals.css). The SVG stretches to fill its box, so
// anything that must keep its shape (markers, text) is positioned HTML instead.
export function GradeChart({ grades }: { grades: TermGrade[] }) {
  const xPct = (i: number) => (i / (grades.length - 1)) * 100
  const last = grades.length - 1
  const points = (key: "gpa" | "cgpa") =>
    grades.map((g, i) => `${xPct(i)},${yPct(g[key])}`).join(" ")

  return (
    <figure>
      <figcaption className="mb-3 flex flex-wrap gap-4 text-xs text-foreground/65">
        {SERIES.map((s) => (
          <span key={s.key} className="inline-flex items-center gap-2">
            <span className="h-0.5 w-4 rounded-full" style={{ background: s.color }} aria-hidden />
            {s.label}
          </span>
        ))}
      </figcaption>

      <InView className="grade-plot pl-8 pr-5">
        <div aria-hidden>
          <div className="relative h-36 sm:h-40">
            {GRIDLINES.map((v) => (
              <div
                key={v}
                className="absolute inset-x-0 border-t border-white/[0.07]"
                style={{ top: `${yPct(v)}%` }}
              >
                <span className="absolute -left-8 -top-2 font-mono text-[11px] text-foreground/50">
                  {v.toFixed(1)}
                </span>
              </div>
            ))}

            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="grade-lines absolute inset-0 h-full w-full overflow-visible"
            >
              <defs>
                <linearGradient id="cgpa-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#0891b2" stopOpacity="0.35" />
                  <stop offset="1" stopColor="#0891b2" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polygon points={`0,100 ${points("cgpa")} 100,100`} fill="url(#cgpa-fill)" />
              {SERIES.map((s) => (
                <polyline
                  key={s.key}
                  points={points(s.key)}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={2}
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>

            {grades.map((g, i) => (
              <div
                key={g.term}
                className="group absolute inset-y-0 -translate-x-1/2"
                style={{ left: `${xPct(i)}%`, width: `${100 / (grades.length - 1)}%` }}
              >
                <span className="absolute inset-y-0 left-1/2 w-px bg-white/25 opacity-0 group-hover:opacity-100" />
                {SERIES.map((s) => (
                  <span
                    key={s.key}
                    className={cn(
                      "grade-dot absolute left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-[#111]",
                      s.key === "cgpa" && i === last && "grade-dot-last",
                    )}
                    style={{
                      top: `${yPct(g[s.key])}%`,
                      background: s.color,
                      animationDelay: `${(i / last) * 2}s`,
                    }}
                  />
                ))}
                <span
                  className={cn(
                    "pointer-events-none invisible absolute bottom-1 z-10 whitespace-nowrap rounded-lg border border-white/15 bg-[#161616] px-3 py-2 text-xs text-foreground/80 group-hover:visible",
                    i < grades.length / 2 ? "left-full" : "right-full",
                  )}
                >
                  <span className="mb-1 block font-semibold text-foreground">{g.term}</span>
                  CGPA {g.cgpa.toFixed(2)}
                  <br />
                  GPA {formatGpa(g)}
                </span>
              </div>
            ))}
          </div>

          <div className="relative mt-2 h-4">
            {grades.map((g, i) => (
              <span
                key={g.term}
                className={cn(
                  "absolute -translate-x-1/2 whitespace-nowrap font-mono text-[10px] text-foreground/50",
                  i % 3 !== 0 && i !== grades.length - 1 && "hidden lg:block",
                  i === 9 && "hidden sm:block",
                )}
                style={{ left: `${xPct(i)}%` }}
              >
                {g.short}
              </span>
            ))}
          </div>
        </div>
      </InView>

      <details className="mt-3 text-xs text-foreground/65">
        <summary className="cursor-pointer py-1 text-accent/80 hover:text-accent">
          View as table
        </summary>
        <table className="mt-2 w-full max-w-sm text-left tabular-nums">
          <thead>
            <tr className="text-foreground/50">
              <th className="py-1 font-medium">Term</th>
              <th className="py-1 font-medium">Term GPA</th>
              <th className="py-1 font-medium">CGPA</th>
            </tr>
          </thead>
          <tbody>
            {grades.map((g) => (
              <tr key={g.term} className="border-t border-white/[0.06]">
                <td className="py-1">{g.term}</td>
                <td className="py-1">{formatGpa(g)}</td>
                <td className="py-1">{g.cgpa.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}
