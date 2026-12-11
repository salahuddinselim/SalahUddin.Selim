import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { GitBranch, ExternalLink, ArrowLeft } from "lucide-react"
import { getProjects } from "@/lib/sanity/fetch"
import type { SanityProject } from "@/types"
import { s as siteUrl } from "@/data/site"
import { buildProjectJsonLd, serializeJsonLd } from "@/lib/project-jsonld"
import { splitParagraphs } from "@/lib/utils"

export const dynamic = "force-static"
export const revalidate = 3600

export async function generateStaticParams() {
  const projects = await getProjects()
  return projects.filter((p) => p.slug).map((p) => ({ slug: p.slug }))
}

async function getProject(slug: string) {
  const projects = await getProjects()
  return projects.find((p) => p.slug === slug) ?? null
}

// Up to 3 other projects, same category first, so every detail page links
// onward instead of being a crawl dead-end.
async function getRelatedProjects(current: SanityProject) {
  const others = (await getProjects()).filter((p) => p.slug && p._id !== current._id)
  const sameCategory = others.filter((p) => p.category === current.category)
  const rest = others.filter((p) => p.category !== current.category)
  return [...sameCategory, ...rest].slice(0, 3)
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) return {}

  // Keep search titles near 60 characters: drop the descriptive half of
  // "Name — What it is" when the site name would push it past that.
  // (The layout's title template appends " | Salah Uddin Selim".)
  const title =
    `${project.title} | Salah Uddin Selim`.length <= 65
      ? project.title
      : project.title.split(" — ")[0]
  const description = project.description

  return {
    title,
    description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title: `${project.title} | Salah Uddin Selim`,
      description,
      type: "article",
      url: `${siteUrl}/projects/${slug}`,
      images: project.image ? [{ url: project.image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Salah Uddin Selim`,
      description,
      images: project.image ? [project.image] : undefined,
    },
  }
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) notFound()

  const jsonLd = buildProjectJsonLd(project, `${siteUrl}/projects/${slug}`)
  const related = await getRelatedProjects(project)

  return (
    <main className="min-h-screen pt-28 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <div className="max-w-3xl mx-auto px-6">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          Back to Projects
        </Link>

        <div className="relative w-full aspect-video overflow-hidden rounded-2xl border border-white/10 mb-8 bg-gradient-to-br from-accent/20 via-accent-secondary/10 to-bg-secondary flex items-center justify-center">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 768px"
            />
          ) : (
            <span className="text-5xl font-heading font-bold text-accent/30 select-none">
              {project.title.charAt(0)}
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-foreground">
          {project.title}
        </h1>
        <p className="text-accent font-body mt-2">{project.description}</p>
        <p className="text-xs text-secondary font-mono mt-2">
          {project.year} &middot; {project.category === "ml" ? "data & ml" : project.category}
        </p>

        <div className="mt-6 space-y-4 max-w-prose">
          {splitParagraphs(project.longDescription).map((para) => (
            <p key={para} className="text-base text-secondary font-body leading-relaxed">
              {para}
            </p>
          ))}
        </div>

        {project.technologies && project.technologies.length > 0 && (
          <div className="mt-6">
            <h2 className="text-xs font-heading font-semibold text-foreground/60 uppercase tracking-wider mb-2">
              Tech Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full text-xs font-mono bg-accent/10 text-accent border border-accent/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center gap-3 pt-8">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-sm px-4 py-2"
            >
              <GitBranch size={14} />
              GitHub
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm px-4 py-2"
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )}
        </div>

        {related.length > 0 && (
          <nav aria-labelledby="more-projects" className="mt-16 pt-8 border-t border-white/10">
            <h2
              id="more-projects"
              className="text-xs font-heading font-semibold text-foreground/60 uppercase tracking-wider mb-4"
            >
              More Projects
            </h2>
            <ul className="grid gap-3 sm:grid-cols-3">
              {related.map((p) => (
                <li key={p._id}>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="block h-full rounded-xl border border-white/10 p-4 hover:border-accent/40 transition-colors"
                  >
                    <span className="block text-sm font-heading font-semibold text-foreground">
                      {p.title}
                    </span>
                    <span className="block text-xs text-secondary font-body mt-1 line-clamp-2">
                      {p.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </main>
  )
}
