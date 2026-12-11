import { Briefcase } from "lucide-react"
import { SectionHeading } from "@/components/ui/section-heading"
import type { EducationData } from "@/lib/sanity/fetch"
import type { SanityExperience } from "@/types"

function EducationTimeline({ education }: { education: EducationData[] }) {
  return (
    <ol className="space-y-8 border-l border-white/10" aria-label="Education, most recent first">
      {education.map((item, i) => (
        <li key={item.institution} className="relative pl-6">
          <span
            aria-hidden
            className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full ${i === 0 ? "bg-accent" : "bg-[#4a4a4a]"}`}
          />
          <p className="mb-2 font-mono text-xs tracking-widest text-accent">
            {[item.startYear, item.endYear].filter(Boolean).join(" — ")}
          </p>
          <h3 className={i === 0 ? "text-lg font-bold" : "text-base font-semibold"}>
            {item.degree}
            {item.field ? ` in ${item.field}` : ""}
          </h3>
          <p className="mt-1 text-sm text-foreground/65">{item.institution}</p>
          {item.gpa && (
            <p className="mt-1 text-sm tabular-nums text-foreground/65">
              GPA {item.gpa}
              {item.gpaScale ? ` / ${item.gpaScale}` : ""}
              {item.completedCredits ? ` · ${item.completedCredits} credits` : ""}
            </p>
          )}
        </li>
      ))}
    </ol>
  )
}

function WorkCard({ item }: { item: SanityExperience }) {
  return (
    <article className="rounded-lg border border-amber-500/20 bg-amber-500/[0.04] p-5 sm:p-6">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="mb-2 font-mono text-xs tracking-widest text-amber-400">{item.period}</p>
          <h3 className="text-lg font-bold">{item.role}</h3>
          <p className="mt-1 text-sm font-medium text-amber-400">{item.company}</p>
        </div>
        <span className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-2.5 text-amber-400">
          <Briefcase size={16} aria-hidden />
        </span>
      </div>
      <p className="mb-3 text-sm leading-relaxed text-foreground/70">{item.description}</p>
      {item.achievements && item.achievements.length > 0 && (
        <ul className="mb-4 list-disc space-y-1.5 pl-4 text-sm text-foreground/65 marker:text-amber-500/60">
          {item.achievements.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      )}
      {item.technologies && (
        <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
          {item.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-amber-500/20 px-2.5 py-0.5 font-mono text-[11px] text-amber-200/80"
            >
              {tech}
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}

export function ExperienceSection({
  experience,
  education,
}: {
  experience: SanityExperience[]
  education: EducationData[]
}) {
  return (
    <section id="experience" className="w-full px-5 py-9 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Education & Work" title="Experience" />
        <div className="reveal grid grid-cols-1 items-start gap-8 md:grid-cols-2">
          <EducationTimeline education={education} />
          <div className="space-y-4">
            {experience.map((item) => (
              <WorkCard key={item._id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
