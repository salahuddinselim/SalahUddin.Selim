"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  BrainCircuit,
  Database,
  Layers,
  Microscope,
  Trophy,
  ShieldCheck,
  Sparkles,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface Reason {
  icon: LucideIcon
  title: string
  body: string
}

// Every claim here is backed by something on this site or in the CV
// (public/Salah_Uddin_Selim.pdf). Keep it that way when editing — recruiters
// check, and one inflated line undermines the rest.
const reasons: Reason[] = [
  {
    icon: Database,
    title: "I work with real data, not toy datasets",
    body: "Analysed NHANES 2007–2018 (n = 2,641) with LightGBM, XGBoost, and logistic regression, validated externally, and explained why published results disagree. I know how to clean, model, and question a dataset end to end.",
  },
  {
    icon: Microscope,
    title: "I report what the data says — even when it's a no",
    body: "My LLM-inference study found INT8 and INT4 used 2.4× and 7.8× the energy of FP16 for the Qwen model on a consumer GPU, the opposite of the usual assumption. I wrote it up as the negative result it was. You get conclusions you can trust in a decision meeting.",
  },
  {
    icon: BrainCircuit,
    title: "I take ML from notebook to something usable",
    body: "My final-year project distils a ResNet50 / ConvNeXt / Swin ensemble into lightweight models that run on cheap hardware, with Grad-CAM explanations and trust scores that flag uncertain cases for a doctor.",
  },
  {
    icon: Layers,
    title: "I can build the whole pipeline myself",
    body: "Python, SQL, Java, PHP, and C/C++ on the back end; React and Next.js on the front; Arduino for IoT. I don't need a separate engineer to get data in, or to put a dashboard in front of people.",
  },
  {
    icon: ShieldCheck,
    title: "I ship production-quality work",
    body: "This portfolio runs on Next.js with a CMS, strict security headers, rate limiting, automated tests, and CI. I care about the details that keep software fast, safe, and maintainable after launch.",
  },
  {
    icon: Trophy,
    title: "I deliver under pressure, in a team",
    body: "Won 6th Runner-Up at UIU's Software Project Competition (Spring 2025) with a multiplayer Java puzzle game, and co-wrote three research manuscripts. I communicate clearly and finish what I start.",
  },
]

export function WhyHireMe({ projectCount }: { projectCount?: number }) {
  const stats = [
    { value: "3.79", label: "CGPA / 4.00 · UIU" },
    { value: `${projectCount || 22}`, label: "Projects built" },
    { value: "4", label: "Research manuscripts" },
    { value: "6th Runner-Up", label: "UIU Software Project Competition" },
  ]

  return (
    <motion.section
      id="why-hire-me"
      aria-labelledby="why-hire-me-heading"
      className="relative w-full py-24 sm:py-32 px-4"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={14} className="text-accent/60" aria-hidden="true" />
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-accent/60">
              What I Bring
            </p>
          </div>
          <h2
            id="why-hire-me-heading"
            className="text-3xl md:text-5xl font-bold tracking-tight text-foreground"
          >
            Why Hire Me
          </h2>
          <p className="mt-4 text-sm text-foreground/50 max-w-xl">
            A CSE graduate who combines data analysis and machine-learning research with the
            engineering skills to turn findings into working software.
          </p>
        </div>

        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5"
            >
              <dt className="text-[11px] font-mono uppercase tracking-widest text-foreground/40">
                {stat.label}
              </dt>
              <dd className="mt-2 text-2xl sm:text-3xl font-heading font-bold text-accent">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {reasons.map((reason, i) => {
            const Icon = reason.icon
            return (
              <motion.li
                key={reason.title}
                className="flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/[0.14] p-6 transition-colors duration-200"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.05, ease: "easeOut" }}
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 border border-accent/15 text-accent mb-4">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <h3 className="text-base font-semibold text-foreground leading-snug mb-2">
                  {reason.title}
                </h3>
                <p className="text-sm text-foreground/55 leading-relaxed">{reason.body}</p>
              </motion.li>
            )
          })}
        </ul>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/#contact" className="btn-primary text-sm px-5 py-2.5">
            Let&apos;s Talk
          </Link>
          <a
            href="/api/cv"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-sm px-5 py-2.5"
          >
            Download CV
          </a>
        </div>
      </div>
    </motion.section>
  )
}
