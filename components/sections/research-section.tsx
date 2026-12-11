"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, FlaskConical, FileText, Lock } from "lucide-react"
import Link from "next/link"
import {
  academicPapers,
  appliedProjects,
  type BadgeType,
  type ResearchProject,
} from "@/data/research"

const badgeStyle: Record<BadgeType, string> = {
  paper: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  ml: "text-violet-400 bg-violet-400/10 border-violet-400/20",
  security: "text-rose-400 bg-rose-400/10 border-rose-400/20",
  fydp: "text-sky-400 bg-sky-400/10 border-sky-400/20",
  datamining: "text-violet-400 bg-violet-400/10 border-violet-400/20",
}

const badgeLabel: Record<BadgeType, string> = {
  paper: "Research Paper",
  ml: "ML / Data Science",
  security: "Security Research",
  fydp: "FYDP",
  datamining: "Data Mining",
}

function ResearchCard({ project, index }: { project: ResearchProject; index: number }) {
  return (
    <motion.article
      key={project.title}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="group relative flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/[0.14] p-5 transition-colors duration-200"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <span
          className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded-full border ${badgeStyle[project.type]}`}
        >
          {project.type === "paper" && <FileText size={9} aria-hidden="true" />}
          {badgeLabel[project.type]}
        </span>
        <span className="text-[11px] font-mono text-foreground/30">{project.year}</span>
      </div>

      <h3 className="text-sm font-semibold text-foreground leading-snug mb-1">{project.title}</h3>

      {project.coAuthor && (
        <p className="text-[11px] font-mono text-accent/50 mb-2">with {project.coAuthor}</p>
      )}

      <p className="text-xs text-foreground/50 leading-relaxed mb-4 flex-1">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.tags.slice(0, 4).map((tag) => (
          <span
            key={tag}
            className="text-[10px] font-mono text-foreground/40 bg-white/[0.04] border border-white/[0.06] px-2 py-0.5 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      {project.privateRepo ? (
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-foreground/35">
          <Lock size={11} aria-hidden="true" />
          Private — not yet published
        </span>
      ) : (
        <Link
          href={project.githubUrl!}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-accent/70 hover:text-accent transition-colors"
          aria-label={`View ${project.title} on GitHub`}
        >
          View on GitHub
          <ArrowUpRight size={11} aria-hidden="true" />
        </Link>
      )}
    </motion.article>
  )
}

export function ResearchSection() {
  return (
    <motion.section
      id="research"
      className="relative w-full py-24 sm:py-32 px-4"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div className="mb-12">
          <div className="flex items-center gap-2 mb-3">
            <FlaskConical size={14} className="text-accent/60" aria-hidden="true" />
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-accent/60">
              Academic &amp; Applied Research
            </p>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
            Research Work
          </h2>
          <p className="mt-4 text-sm text-foreground/50 max-w-xl">
            Course research papers, capstone projects, and applied experiments spanning green AI,
            digital forensics, data mining, medical imaging, and security.
          </p>
        </motion.div>

        {/* Academic papers */}
        <div className="mb-4">
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-foreground/30 mb-5">
            Course Research Papers &amp; FYDP
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12">
            {academicPapers.map((project, i) => (
              <ResearchCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </div>

        {/* Applied projects */}
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-foreground/30 mb-5">
            Applied &amp; Experimental Projects
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {appliedProjects.map((project, i) => (
              <ResearchCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <Link
            href="https://github.com/salahuddinselim"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            All Research on GitHub
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.section>
  )
}
