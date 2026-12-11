import Image from "next/image"
import { Mail } from "lucide-react"
import { HeroContent } from "@/components/hero/hero-content"
import { HeroActions } from "@/components/hero/hero-actions"
import { SocialDock, type DockLink } from "@/components/hero/social-dock"
import { HeroVisualsShell } from "@/components/sections/hero-visuals-shell"
import { getProfile, getSocialLinks } from "@/lib/sanity/fetch"
import { getSocialIcon } from "@/lib/sanity/icon-map"
import type { SanityProfile } from "@/types"
import type { SocialLinkData } from "@/lib/sanity/fetch"

const photoTags = [
  { label: "Python · PyTorch", className: "-left-6 -top-3 border-accent/30 text-accent" },
  { label: "Next.js · SQL", className: "-right-5 bottom-10 border-violet-400/30 text-violet-300" },
]

function HeroPhotoCard({
  profile,
  socials,
}: {
  profile: SanityProfile | null
  socials: SocialLinkData[]
}) {
  const name = profile?.name?.trim() || "Salah Uddin Selim"
  const links: DockLink[] = socials.slice(0, 5).map((social) => {
    const Icon = getSocialIcon(social.icon)
    return { label: social.name ?? social.url, href: social.url, icon: <Icon size={16} /> }
  })
  if (profile?.email) {
    links.unshift({ label: "Email", href: `mailto:${profile.email}`, icon: <Mail size={16} /> })
  }

  return (
    <div className="flex w-full flex-col items-center gap-5 lg:w-[300px]">
      <div
        className="group relative w-64 shrink-0 sm:w-72 lg:w-[300px]"
        style={{ aspectRatio: "4/5" }}
      >
        <div className="absolute inset-0 overflow-hidden rounded-3xl border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
          <Image
            src={profile?.avatar?.trim() || "/hero.webp"}
            alt={name}
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 640px) 256px, 300px"
            quality={80}
            className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
          />
          <span className="photo-scan" aria-hidden />
        </div>

        {/* Near-opaque fill instead of backdrop blur, so labels stay readable over the photo */}
        {photoTags.map((tag) => (
          <span
            key={tag.label}
            className={`absolute rounded-md border bg-[#101415]/90 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] ${tag.className}`}
          >
            {tag.label}
          </span>
        ))}
        {profile?.available && (
          <span className="absolute -right-5 top-8 inline-flex items-center gap-1.5 rounded-md border border-emerald-400/30 bg-[#101415]/90 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden />
            Available
          </span>
        )}
      </div>

      <SocialDock links={links} />
    </div>
  )
}

export async function HeroSection() {
  let profile = null
  let socials: SocialLinkData[] = []
  try {
    ;[profile, socials] = await Promise.all([getProfile(), getSocialLinks()])
  } catch (error) {
    console.error("Failed to load profile for HeroSection:", error)
  }

  return (
    <section className="relative w-full overflow-x-hidden lg:min-h-screen">
      <HeroVisualsShell />
      <div className="relative z-10 mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-12 px-5 pb-12 pt-32 sm:px-6 lg:min-h-screen lg:grid-cols-[1fr_auto] lg:gap-16">
        <div className="flex flex-col items-start">
          <HeroContent />
          <HeroActions />
        </div>
        <HeroPhotoCard profile={profile} socials={socials} />
      </div>
    </section>
  )
}
