import type { MetadataRoute } from "next"
import { s as base } from "@/data/site"
import { getProjects } from "@/lib/sanity/fetch"

// lastModified is only set where we know a real edit date (Sanity's _updatedAt).
// Stamping every URL with the build time teaches crawlers to ignore lastmod.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let projects: Awaited<ReturnType<typeof getProjects>> = []
  try {
    projects = await getProjects()
  } catch (error) {
    console.error("Failed to load projects for sitemap:", error)
  }

  const toDate = (value?: string) => (value ? new Date(value) : undefined)
  const latestProjectEdit = projects
    .map((p) => p._updatedAt)
    .filter((d): d is string => Boolean(d))
    .sort()
    .at(-1)

  const projectUrls: MetadataRoute.Sitemap = projects
    .filter((p) => p.slug)
    .map((p) => ({
      url: `${base}/projects/${p.slug}`,
      lastModified: toDate(p._updatedAt),
      changeFrequency: "monthly",
      priority: 0.6,
    }))

  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    {
      url: `${base}/projects`,
      lastModified: toDate(latestProjectEdit),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...projectUrls,
    { url: `${base}/research`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/credentials`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/forge`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/persona`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/gallery`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/api/cv`, changeFrequency: "monthly", priority: 0.5 },
  ]
}
