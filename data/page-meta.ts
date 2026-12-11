import type { Metadata } from "next"
import { siteConfig } from "./site"

// Next.js replaces (rather than deep-merges) a parent segment's `openGraph` /
// `twitter` objects when a page defines its own. Every page therefore has to
// carry the full set — image, url, type, siteName — or link previews on
// LinkedIn/Facebook lose their image for that page.
export function buildPageMeta(path: string, title: string, description: string): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      url: path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: [siteConfig.ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [siteConfig.twitterImage],
    },
  }
}

export const pageMeta: Record<string, Metadata> = {
  projects: buildPageMeta(
    "/projects",
    "Projects: Web, IoT & Data Analysis",
    "Full-stack web, IoT, data science, and AI projects by Salah Uddin Selim, built with Next.js, React, Python, Java, PHP, and Arduino.",
  ),
  research: buildPageMeta(
    "/research",
    "Research: Green AI, Medical AI & Data Mining",
    "Research by Salah Uddin Selim: carbon-aware LLM inference, container forensics, leukemia classification, and gestational diabetes biomarkers.",
  ),
  credentials: buildPageMeta(
    "/credentials",
    "Credentials & Certifications",
    "Achievements, awards, and certifications earned by Salah Uddin Selim, CSE graduate from United International University.",
  ),
  forge: buildPageMeta(
    "/forge",
    "Skills & Technical Expertise",
    "Technical expertise and skill set of Salah Uddin Selim — languages, frameworks, data analysis, IoT, tools, and design.",
  ),
  persona: buildPageMeta(
    "/persona",
    "About Me",
    "Personal background of Salah Uddin Selim — BSc graduate in CSE from UIU (Nov 2026), education history, GitHub stats, and social links.",
  ),
  gallery: buildPageMeta(
    "/gallery",
    "Gallery",
    "Visual archive of Salah Uddin Selim's academic life, creations, and memorable moments.",
  ),
}
