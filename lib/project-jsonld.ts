export interface ProjectJsonLdInput {
  title: string
  description: string
  technologies?: string[] | null
  year: number | string
  image?: string | null
  githubUrl?: string | null
}

/**
 * Project page structured data: the project itself plus a Home > Projects > Project
 * breadcrumb. Projects with a public repository are typed as SoftwareSourceCode
 * (with codeRepository); the rest (hardware/IoT builds, private work) stay
 * CreativeWork. The author references the site-wide Person node by @id so search
 * engines connect the project to the same entity as the homepage.
 */
export function buildProjectJsonLd(project: ProjectJsonLdInput, url: string) {
  const origin = new URL(url).origin
  const work = {
    "@type": project.githubUrl ? "SoftwareSourceCode" : "CreativeWork",
    "@id": `${url}#project`,
    name: project.title,
    description: project.description,
    url,
    author: { "@id": `${origin}/#person` },
    dateCreated: String(project.year),
    keywords: (project.technologies ?? []).join(", "),
    ...(project.image ? { image: project.image } : {}),
    ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
  }
  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: origin },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${origin}/projects` },
      { "@type": "ListItem", position: 3, name: project.title, item: url },
    ],
  }
  return { "@context": "https://schema.org", "@graph": [work, breadcrumb] as const }
}

export function serializeJsonLd(jsonLd: unknown): string {
  return JSON.stringify(jsonLd).replace(/</g, "\\u003c")
}
