"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, GitBranch } from "lucide-react"
import { DetailDialog } from "@/components/ui/detail-dialog"
import { splitParagraphs } from "@/lib/utils"
import type { SanityProject } from "@/types"

/**
 * "See more" button that opens the full write-up in a pop-up. It is a real link
 * to the project's page, so it still works in a new tab and for search engines.
 */
export function ProjectSeeMore({ project }: { project: SanityProject }) {
  const [open, setOpen] = useState(false)
  const href = project.slug ? `/projects/${project.slug}` : "/projects"

  return (
    <>
      <Link
        href={href}
        prefetch={false}
        aria-haspopup="dialog"
        aria-label={`See more about ${project.title}`}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
          e.preventDefault()
          setOpen(true)
        }}
        className="btn-secondary btn-sm"
      >
        See more
      </Link>

      {open && (
        <DetailDialog
          label={project.title}
          onClose={() => setOpen(false)}
          footer={
            <>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary btn-sm"
                >
                  Live app <ArrowUpRight size={14} aria-hidden />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary btn-sm"
                >
                  <GitBranch size={14} aria-hidden /> Code
                </a>
              )}
              <Link href={href} className="btn-secondary btn-sm">
                Full page
              </Link>
            </>
          }
        >
          {project.image && (
            <div className="relative aspect-[2/1] w-full bg-bg-secondary">
              <Image
                src={project.image}
                alt=""
                fill
                sizes="(max-width: 700px) 94vw, 660px"
                className="object-cover object-top"
              />
            </div>
          )}
          <div className="p-5 sm:p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              {project.category} · {project.year}
            </p>
            <h2 className={`mt-2 text-2xl font-bold ${project.image ? "" : "pr-12"}`}>
              {project.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-foreground/85">{project.description}</p>
            <div className="mt-4 space-y-3 border-t border-white/10 pt-4">
              {splitParagraphs(project.longDescription).map((para) => (
                <p key={para} className="text-sm leading-relaxed text-foreground/70">
                  {para}
                </p>
              ))}
            </div>
            {project.technologies && project.technologies.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-accent/25 bg-accent/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-cyan-200/85"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </DetailDialog>
      )}
    </>
  )
}
