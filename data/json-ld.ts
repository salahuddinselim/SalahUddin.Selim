import { s } from "./site"
import type { SocialLinkData } from "@/lib/sanity/fetch"

export const fallbackContactEmail = "selimsalahuddin19@gmail.com"
const fallbackGpaText = "GPA 3.79/4.0"

// Social profile URLs (sameAs) come from Sanity's socialLink documents so this
// stays in sync with what's actually configured in the CMS — no duplicated,
// driftable copies of LinkedIn/Instagram/Facebook/etc. URLs in code.
export function buildJsonLd(socials: SocialLinkData[], email?: string, gpaText?: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${s}/#person`,
        name: "Salah Uddin Selim",
        alternateName: ["Sala Uddin Selim", "Salauddin Selim"],
        url: s,
        email: email || fallbackContactEmail,
        jobTitle: "BSc Graduate in CSE & Aspiring Data Analyst",
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "United International University",
          address: { "@type": "PostalAddress", addressCountry: "BD" },
        },
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "degree",
          educationalLevel: "Bachelor's Degree",
          name: "B.Sc. in Computer Science & Engineering",
          dateCreated: "2026-11-02",
        },
        award: "6th Runner-Up — UIU Software Project Competition, Spring 2025",
        sameAs: socials.map((social) => social.url),
      },
      {
        "@type": "WebSite",
        "@id": `${s}/#website`,
        url: s,
        name: "Salah Uddin Selim",
        description: `BSc graduate in Computer Science & Engineering from UIU (${gpaText ?? fallbackGpaText}, graduated Nov 2026) with hands-on experience in full-stack web development, IoT systems, and algorithm design.`,
        publisher: { "@id": `${s}/#person` },
      },
      // No site-wide BreadcrumbList here: a breadcrumb describes where the
      // *current* page sits, so it's emitted per page (see lib/project-jsonld.ts).
    ],
  }
}
