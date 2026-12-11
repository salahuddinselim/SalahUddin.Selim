import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, MapPin } from "lucide-react"
import { GradeChart } from "@/components/ui/grade-chart"
import { SectionHeading } from "@/components/ui/section-heading"
import { currentFocusCopy } from "@/data/focus"
import { termGrades } from "@/data/grades"
import { tints } from "@/lib/tints"
import type { SanityProfile } from "@/types"

const cardClass = "rounded-lg border border-white/10 bg-white/[0.04] p-5 sm:p-6"
const labelClass = "font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/55"

const highlights = [
  {
    label: "Green AI",
    tint: tints.emerald,
    body: "Measured LLM precision against grid carbon data across 7 models. Quantization used more energy, not less.",
    href: "/research",
  },
  {
    label: "Medical AI",
    tint: tints.violet,
    body: "Final-year project: classifying leukemia subtypes from blood smears, with doubtful cases sent to a doctor.",
    href: "/research",
  },
  {
    label: "Right now",
    tint: tints.amber,
    body: currentFocusCopy.description,
    href: "/#contact",
  },
]

export function AboutPreview({ profile }: { profile?: SanityProfile }) {
  const tagline = profile?.tagline?.trim()
  const latest = termGrades[termGrades.length - 1]

  return (
    <section id="about-preview" className="w-full px-5 py-9 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Who I Am" title="About Me" />

        <div className="reveal mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="group relative flex min-h-60 flex-col justify-between overflow-hidden rounded-lg border border-white/10 p-5 sm:p-6">
            <Image
              src="/dhaka.webp"
              alt="Dhaka city skyline under a cloudy sky"
              fill
              sizes="(max-width: 768px) 100vw, 440px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,10,0.92),rgba(10,10,10,0.6)_50%,rgba(10,10,10,0.3))] transition-opacity duration-700 group-hover:opacity-80"
            />
            <p className="relative flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/85">
              <MapPin size={12} aria-hidden /> Based in
            </p>
            <div className="relative">
              <p className="font-heading text-4xl font-bold">DHAKA</p>
              <p className="mt-2 font-mono text-xs leading-relaxed text-foreground/80">
                Bangladesh · GMT+6
                <br />
                23.8103° N, 90.4125° E
              </p>
              {/* CC BY-SA 4.0 requires this credit to stay with the photo. */}
              <p className="mt-2 text-[11px] text-foreground/70">
                Photo:{" "}
                <a
                  href="https://commons.wikimedia.org/wiki/File:Skyline_View_of_the_City_of_Dhaka_on_a_Cloudy_Day.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1 text-foreground/70! underline"
                >
                  Tarunno
                </a>
                ,{" "}
                <a
                  href="https://creativecommons.org/licenses/by-sa/4.0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1 text-foreground/70! underline"
                >
                  CC BY-SA 4.0
                </a>
              </p>
            </div>
          </div>

          <div className={cardClass}>
            <p className={`${labelClass} mb-4`}>About</p>
            <p className="text-sm leading-relaxed text-foreground/75">
              I&apos;m Salah, a Computer Science &amp; Engineering graduate from United
              International University. I like questions that data can settle, and I build the
              models and the apps that answer them. I report the result even when it isn&apos;t the
              one I hoped for.
            </p>
            {tagline && (
              <p className="mt-4 border-t border-white/[0.08] pt-4 text-sm italic text-foreground/55">
                &ldquo;{tagline}&rdquo;
              </p>
            )}
          </div>
        </div>

        <div className={`${cardClass} reveal mb-4`}>
          <h3 className={`${labelClass} mb-3 font-normal`}>Academic Trend</h3>
          <p className="mb-4 text-sm text-foreground/65">
            <span className="mr-2 text-2xl font-bold tabular-nums text-foreground">
              {latest.cgpa.toFixed(2)}
            </span>
            final CGPA, up from {termGrades[0].cgpa.toFixed(2)} over {termGrades.length} terms
          </p>
          <GradeChart grades={termGrades} />
        </div>

        <div className="reveal mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {highlights.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`rounded-lg border p-5 transition-[border-color,translate] duration-500 hover:-translate-y-1 ${item.tint.card}`}
            >
              <span
                className={`mb-2 block font-mono text-xs font-medium uppercase tracking-[0.2em] ${item.tint.text}`}
              >
                {item.label}
              </span>
              <span className="text-sm leading-relaxed text-foreground/70">{item.body}</span>
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/persona" className="btn-secondary">
            Full Profile <ArrowUpRight size={16} aria-hidden />
          </Link>
          <Link href="/research" className="btn-secondary">
            All Research <ArrowUpRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}
