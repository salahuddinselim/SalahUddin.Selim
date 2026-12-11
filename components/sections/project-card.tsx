import Image from "next/image"
import { ArrowUpRight, GitBranch } from "lucide-react"
import { ProjectScopeTabs } from "@/components/sections/project-scope-tabs"
import { ProjectSeeMore } from "@/components/sections/project-see-more"
import { projectCategoryLabels, projectScope } from "@/data/project-scope"
import type { SanityProject } from "@/types"

// Derives "owner/repo" from a GitHub URL, or null for a malformed one.
export function repoPathFrom(githubUrl?: string): string | null {
  if (!githubUrl) return null
  try {
    const { pathname } = new URL(githubUrl)
    const path = pathname.replace(/^\/+|\/+$/g, "")
    return path || null
  } catch {
    return null
  }
}

/** Short card for the projects grid. The full write-up opens from "See more". */
export function ProjectCard({
  project,
  priority = false,
}: {
  project: SanityProject
  /** Set for the first card, so its image is not lazy-loaded. */
  priority?: boolean
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-[#121414] transition-[border-color,translate,box-shadow] duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_0_34px_rgba(0,217,255,0.1)]">
      <div className="relative h-44 shrink-0 overflow-hidden bg-[#0c1114]">
        {project.image ? (
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 350px"
            priority={priority}
            className="object-cover object-top brightness-[0.8] transition-[scale,filter] duration-1000 ease-out group-hover:scale-105 group-hover:brightness-100"
          />
        ) : (
          // No screenshot on file: show the real repo name rather than a fake one.
          <p className="flex h-full items-center justify-center px-5 text-center font-mono text-xs text-accent">
            {repoPathFrom(project.githubUrl) ?? project.category}
          </p>
        )}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#121414] to-transparent"
        />
        <span className="absolute bottom-3 left-4 rounded-full border border-white/15 bg-black/85 px-2.5 py-1 text-[11px] font-semibold text-foreground">
          {projectCategoryLabels[project.category] ?? project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h2 className="line-clamp-2 text-lg font-bold leading-snug">{project.title}</h2>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-foreground/70">
          {project.description}
        </p>
        <ProjectScopeTabs scope={projectScope[project.slug]} tech={project.technologies ?? []} />
        <ProjectCardActions project={project} />
      </div>
    </article>
  )
}

/** "See more" plus every link the project has. */
export function ProjectCardActions({ project }: { project: SanityProject }) {
  return (
    <div className="mt-auto flex items-center gap-4 border-t border-white/[0.08] pt-3 text-sm">
      <ProjectSeeMore project={project} />
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} code on GitHub`}
          className="inline-flex min-h-10 items-center gap-1.5 text-foreground/65! hover:text-accent!"
        >
          <GitBranch size={14} aria-hidden />
          Code
        </a>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} live app`}
          className="inline-flex min-h-10 items-center gap-1 text-foreground! hover:text-accent!"
        >
          Live
          <ArrowUpRight size={14} aria-hidden />
        </a>
      )}
    </div>
  )
}
