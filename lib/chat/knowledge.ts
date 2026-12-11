import {
  getCredentials,
  getEducation,
  getExperience,
  getProfile,
  getProjects,
  getSkills,
  getSocialLinks,
} from "@/lib/sanity/fetch"
import { academicPapers } from "@/data/research"
import { currentFocusCopy } from "@/data/focus"
import { s as siteUrl } from "@/data/site"

const settled = <T>(r: PromiseSettledResult<T>, fallback: T): T =>
  r.status === "fulfilled" && r.value ? r.value : fallback

/**
 * The chatbot's whole world. Built from the same Sanity content the pages
 * render (cached for an hour by lib/sanity/fetch), so the bot can't drift out
 * of date the way a hard-coded copy did. Everything in here is already public
 * on the site — never add anything private, the model may repeat it.
 */
export async function buildKnowledge(): Promise<string> {
  const [profileR, projectsR, experienceR, educationR, credentialsR, skillsR, socialsR] =
    await Promise.allSettled([
      getProfile(),
      getProjects(),
      getExperience(),
      getEducation(),
      getCredentials(),
      getSkills(),
      getSocialLinks(),
    ])
  const profile = settled(profileR, null)
  const projects = settled(projectsR, [])
  const experience = settled(experienceR, [])
  const education = settled(educationR, [])
  const credentials = settled(credentialsR, [])
  const skills = settled(skillsR, [])
  const socials = settled(socialsR, [])

  return [
    "PROFILE",
    "Name: Salah Uddin Selim",
    `Title: ${profile?.title ?? "BSc Graduate in CSE & Aspiring Data Analyst"}`,
    `Location: ${profile?.location ?? "Dhaka, Bangladesh"}`,
    profile?.bio ? `Bio: ${profile.bio}` : "",
    `Availability: ${currentFocusCopy.description}`,
    `Contact: ${profile?.email ?? "selimsalahuddin19@gmail.com"}, or the contact form at ${siteUrl}/#contact`,
    `CV: ${siteUrl}/api/cv`,
    ...socials.map((x) => `${x.name}: ${x.url}`),
    "",
    "EDUCATION",
    ...education.map(
      (e) =>
        `- ${[e.degree, e.field].filter(Boolean).join(" in ")}, ${e.institution}, ${e.startYear}–${e.endYear}, GPA ${e.gpa}/${e.gpaScale}` +
        (e.completedCredits ? `, ${e.completedCredits}/${e.totalCredits} credits` : "") +
        (e.status ? ` (${e.status})` : ""),
    ),
    "",
    "EXPERIENCE",
    ...experience.map(
      (e) =>
        `- ${e.role}, ${e.company} (${e.period}): ${e.description} ${(e.achievements ?? []).join("; ")}`,
    ),
    "- Teamwork and leadership: university group projects, including Mystic Maze (the Multilevel Puzzle Solving Game) and TournyMate.",
    "",
    "AWARDS AND CREDENTIALS",
    ...credentials.map((c) => `- ${c.title}, ${c.issuer} (${c.date}): ${c.description ?? ""}`),
    "",
    `SKILLS: ${skills.map((x) => x.name).join(", ")}`,
    "",
    "RESEARCH (none of it is published yet)",
    ...academicPapers.map(
      (p) =>
        `- ${p.title} (${p.year})${p.coAuthor ? `, with ${p.coAuthor}` : ""}: ${p.description}`,
    ),
    "",
    `PROJECTS (${projects.length} in total)`,
    ...projects.map(
      (p) =>
        `- ${p.title} (${p.year}) [${(p.technologies ?? []).join(", ")}]: ${p.description} ` +
        `${(p.longDescription ?? "").replace(/\s+/g, " ")} ` +
        `Page: ${siteUrl}/projects/${p.slug}${p.liveUrl ? ` Live: ${p.liveUrl}` : ""}`,
    ),
  ]
    .filter((line, i, all) => line !== "" || all[i - 1] !== "")
    .join("\n")
}
