import Link from "next/link"
import { BrainCircuit, Database, Layers } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { SectionHeading } from "@/components/ui/section-heading"
import { tints } from "@/lib/tints"

interface Reason {
  icon: LucideIcon
  title: string
  body: string
  tint: (typeof tints)[keyof typeof tints]
}

// Every claim here is backed by something on this site or in the CV
// (public/Salah_Uddin_Selim.pdf). Keep it that way when editing — recruiters
// check, and one inflated line undermines the rest.
const reasons: Reason[] = [
  {
    icon: Database,
    tint: tints.cyan,
    title: "I work with real data, not toy datasets",
    body: "Analysed NHANES 2007–2018 (n = 2,641) with LightGBM, XGBoost, and logistic regression, validated externally, and explained why published results disagree.",
  },
  {
    icon: BrainCircuit,
    tint: tints.violet,
    title: "I take ML from notebook to something usable",
    body: "My final-year project distils a ResNet50 / ConvNeXt / Swin ensemble into lightweight models that run on cheap hardware, with Grad-CAM explanations and trust scores that flag uncertain cases for a doctor.",
  },
  {
    icon: Layers,
    tint: tints.amber,
    title: "I can build the whole pipeline myself",
    body: "Python, SQL, Java, PHP, and C/C++ on the back end; React and Next.js on the front; Arduino for IoT. I can get the data in and put a dashboard in front of people.",
  },
]

export function WhyHireMe({ projectCount }: { projectCount?: number }) {
  const stats = [
    { value: "3.79", label: "CGPA / 4.00 · UIU", color: tints.cyan.text },
    { value: `${projectCount || 22}`, label: "Projects built", color: tints.emerald.text },
    { value: "4", label: "Research manuscripts", color: tints.violet.text },
    { value: "6th Runner-Up", label: "UIU Project Competition", color: tints.amber.text },
  ]

  return (
    <section
      id="why-hire-me"
      aria-labelledby="why-hire-me-heading"
      className="w-full px-5 py-9 sm:px-6 sm:py-12"
    >
      <div className="reveal mx-auto max-w-4xl">
        <SectionHeading eyebrow="What I Bring" title="Why Hire Me" id="why-hire-me-heading" />

        <dl className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse justify-end rounded-lg border border-white/10 bg-white/[0.04] p-4"
            >
              <dt className="mt-1 text-xs text-foreground/60">{stat.label}</dt>
              <dd
                className={`font-heading whitespace-nowrap text-[17px] font-bold sm:text-xl ${stat.color}`}
              >
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <ul className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {reasons.map((reason) => {
            const Icon = reason.icon
            return (
              <li
                key={reason.title}
                className={`rounded-lg border p-5 transition-[border-color,translate] duration-500 hover:-translate-y-1 ${reason.tint.card}`}
              >
                <Icon size={20} className={`mb-3 ${reason.tint.text}`} aria-hidden />
                <h3 className="mb-2 text-base font-semibold leading-snug">{reason.title}</h3>
                <p className="text-sm leading-relaxed text-foreground/65">{reason.body}</p>
              </li>
            )
          })}
        </ul>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/#contact" className="btn-primary">
            Let&apos;s Talk
          </Link>
          <a href="/api/cv" target="_blank" rel="noopener noreferrer" className="btn-secondary">
            View CV
          </a>
        </div>
      </div>
    </section>
  )
}
