"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight, FileText, Lock } from "lucide-react"
import Link from "next/link"
import { DetailDialog } from "@/components/ui/detail-dialog"
import { SectionHeading } from "@/components/ui/section-heading"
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
  const [open, setOpen] = useState(false)

  return (
    <motion.article
      key={project.title}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="group relative flex flex-col rounded-lg border border-white/10 bg-white/[0.04] p-5 transition-colors duration-500 hover:border-accent/40"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <span
          className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded-full border ${badgeStyle[project.type]}`}
        >
          {project.type === "paper" && <FileText size={9} aria-hidden="true" />}
          {badgeLabel[project.type]}
        </span>
        <span className="text-[11px] font-mono text-foreground/60">{project.year}</span>
      </div>

      <h3 className="mb-1.5 text-base font-bold leading-snug text-foreground">{project.title}</h3>

      {project.coAuthor && (
        <p className="text-[11px] font-mono mb-2 text-foreground/60">with {project.coAuthor}</p>
      )}

      <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-foreground/65">
        {project.description}
      </p>

      <div className="mt-auto flex items-center gap-4 border-t border-white/[0.08] pt-3 text-sm">
        <button
          type="button"
          aria-haspopup="dialog"
          aria-label={`See more about ${project.title}`}
          onClick={() => setOpen(true)}
          className="btn-secondary btn-sm"
        >
          See more
        </button>
        {project.privateRepo ? (
          <span className="inline-flex items-center gap-1.5 text-xs text-foreground/60">
            <Lock size={12} aria-hidden /> Not yet published
          </span>
        ) : (
          <a
            href={project.githubUrl!}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} code on GitHub`}
            className="inline-flex min-h-10 items-center gap-1 text-foreground/65! hover:text-accent!"
          >
            Code <ArrowUpRight size={14} aria-hidden />
          </a>
        )}
      </div>

      {open && (
        <DetailDialog
          label={project.title}
          onClose={() => setOpen(false)}
          footer={
            project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary btn-sm"
              >
                View on GitHub <ArrowUpRight size={14} aria-hidden />
              </a>
            ) : undefined
          }
        >
          <div className="p-5 sm:p-6">
            <p className="pr-12 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              {badgeLabel[project.type]} · {project.year}
            </p>
            <h3 className="mt-2 pr-12 text-xl font-bold leading-snug">
              {project.paperTitle ?? project.title}
            </h3>
            {project.coAuthor && (
              <p className="mt-1 text-sm text-foreground/65">with {project.coAuthor}</p>
            )}
            <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-relaxed text-foreground/75">
              {project.description}
            </p>
            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Topics">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-accent/25 bg-accent/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-cyan-200/85"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </DetailDialog>
      )}
    </motion.article>
  )
}

export function ResearchSection() {
  return (
    <motion.section
      id="research"
      className="relative w-full px-5 pb-16 sm:px-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          as="h1"
          eyebrow="Academic & Applied Research"
          title="Research Work"
          description="Papers, capstone work, and applied experiments in green AI, digital forensics, data mining, medical imaging, and security."
        />

        {/* Academic papers */}
        <div className="mb-4">
          <h2 className="text-[11px] font-mono uppercase tracking-[0.18em] text-foreground/60 mb-5">
            Course Research Papers &amp; FYDP
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {academicPapers.map((project, i) => (
              <ResearchCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </div>

        {/* Applied projects */}
        <div>
          <h2 className="text-[11px] font-mono uppercase tracking-[0.18em] text-foreground/60 mb-5">
            Applied &amp; Experimental Projects
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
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
