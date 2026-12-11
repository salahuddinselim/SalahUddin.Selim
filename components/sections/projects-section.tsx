"use client"

import { useId, useMemo, useState } from "react"
import { Search } from "lucide-react"
import { FaGithub } from "react-icons/fa"
import { ProjectCard } from "@/components/sections/project-card"
import { SectionHeading } from "@/components/ui/section-heading"
import { projectCategoryLabels } from "@/data/project-scope"
import type { SanityProject } from "@/types"

// Cards shown at first, and added by each "Show more".
const PAGE_SIZE = 6

export function ProjectsSection({ projects: initialProjects }: { projects: SanityProject[] }) {
  const [projects] = useState(initialProjects)
  const [limit, setLimit] = useState(PAGE_SIZE)
  const [activeCategory, setActiveCategory] = useState("All")
  const [query, setQuery] = useState("")
  const searchId = useId()

  const categories = useMemo(() => {
    const counts = new Map<string, number>()
    for (const project of projects) {
      const category = project.category || "Other"
      counts.set(category, (counts.get(category) ?? 0) + 1)
    }
    return [
      { name: "All", count: projects.length },
      ...Array.from(counts, ([name, count]) => ({ name, count })),
    ]
  }, [projects])

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter((project) => {
      if (activeCategory !== "All" && (project.category || "Other") !== activeCategory) {
        return false
      }
      if (!q) return true
      return [
        project.title,
        project.description,
        project.category,
        ...(project.technologies ?? []),
      ].some((value) => (value ?? "").toLowerCase().includes(q))
    })
  }, [projects, activeCategory, query])

  const isFiltering = activeCategory !== "All" || query.trim() !== ""
  const visibleCount = isFiltering
    ? filteredProjects.length
    : Math.min(limit, filteredProjects.length)

  return (
    <section id="projects" className="relative pb-16">
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            as="h1"
            eyebrow="The Project Collection"
            title="Built with curiosity."
            description="Short summaries here. Press See more on any project for the full story."
            className="mb-0"
          />
          <a
            href="https://github.com/salahuddinselim"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary self-start whitespace-nowrap md:self-auto"
          >
            <FaGithub size={16} aria-hidden />
            Explore GitHub
          </a>
        </div>

        <div className="mb-7 flex flex-col rounded-lg border border-white/10 bg-white/[0.04] p-4 divide-y divide-white/10">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 pb-4"
          >
            {categories.map(({ name, count }) => (
              <button
                key={name}
                type="button"
                aria-pressed={activeCategory === name}
                onClick={() => setActiveCategory(name)}
                className="btn-chip btn-chip-solid"
              >
                {projectCategoryLabels[name] ?? name}
                <span className="min-w-5 rounded-full bg-black/25 px-1.5 text-center font-mono text-[11px]">
                  {count}
                </span>
              </button>
            ))}
          </div>

          <div className="pt-4">
            <label htmlFor={searchId} className="sr-only">
              Search projects by name or technology
            </label>
            <div className="relative">
              <Search
                size={16}
                aria-hidden
                className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-foreground/55"
              />
              <input
                id={searchId}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search projects or tools"
                className="w-full rounded-xl border border-white/10 bg-black/40 py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-foreground/55 focus:border-accent/60 focus:outline-none"
              />
            </div>
          </div>
        </div>

        <p aria-live="polite" className="mb-4 text-xs text-foreground/60">
          Showing <span className="font-semibold text-foreground">{visibleCount}</span> of{" "}
          {projects.length} projects
        </p>

        {filteredProjects.length > 0 ? (
          <>
            {/* Hidden cards stay in the page so search engines can follow their links. */}
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project, index) => (
                <li key={project._id} hidden={index >= visibleCount}>
                  <ProjectCard project={project} priority={index === 0} />
                </li>
              ))}
            </ul>
            {visibleCount < filteredProjects.length && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setLimit((n) => n + PAGE_SIZE)}
                  className="btn-primary"
                >
                  Show more projects
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="py-16 text-center text-sm text-muted">
            No projects match that category or search.
          </div>
        )}
      </div>
    </section>
  )
}
