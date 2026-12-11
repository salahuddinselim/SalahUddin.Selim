import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { ProjectCardActions } from "@/components/sections/project-card"
import { SectionHeading } from "@/components/ui/section-heading"
import { tints } from "@/lib/tints"
import type { SanityProject } from "@/types"

// Link colors use `!` because the inline `a { color }` rule in app/layout.tsx is
// unlayered, so it beats normal Tailwind utilities.
const cardTints = [tints.cyan, tints.amber, tints.violet, tints.emerald]

function pickFeatured(projects: SanityProject[]) {
  const featured = projects.filter((p) => p.featured)
  return [
    ...featured.filter((p) => p.awardWinner),
    ...featured.filter((p) => !p.awardWinner),
  ].slice(0, 4)
}

export function ProjectsPreview({ projects }: { projects: SanityProject[] }) {
  return (
    <section id="projects-preview" className="w-full px-5 py-9 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Featured Work" title="Projects" />

        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {pickFeatured(projects).map((project, i) => (
            <article
              key={project._id}
              className="reveal flex flex-col rounded-lg border border-white/10 bg-white/[0.04] p-5 transition-[border-color,translate] duration-500 hover:-translate-y-1 hover:border-white/25 sm:p-6"
            >
              <span className={`mb-4 h-0.5 w-8 rounded-full ${cardTints[i].bar}`} aria-hidden />
              <p className="mb-2 text-xs uppercase tracking-wide text-foreground/55">
                {project.category}
              </p>
              <h3 className="mb-2 text-lg font-bold">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-block py-0.5 text-foreground! hover:text-accent!"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="mb-3 line-clamp-2 text-sm leading-relaxed text-foreground/65">
                {project.description}
              </p>
              <ul className="mb-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                {(project.technologies ?? []).slice(0, 3).map((tech) => (
                  <li
                    key={tech}
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${cardTints[i].chip}`}
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <ProjectCardActions project={project} />
            </article>
          ))}
        </div>

        <div className="flex justify-center">
          <Link href="/projects" className="btn-secondary">
            View All Projects
            <ArrowUpRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  )
}
