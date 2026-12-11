"use client"

import { useEffect, useRef, useState } from "react"
import { Link2, X, Mail } from "lucide-react"
import { cn } from "@/lib/utils"
import type { SocialLinkData } from "@/lib/sanity/fetch"
import { getSocialIcon } from "@/lib/sanity/icon-map"
import { fallbackContactEmail } from "@/data"

interface SocialNode {
  id: string
  icon: React.ReactNode
  href: string
  label: string
}

export function SocialOrbit({
  socials,
  email = fallbackContactEmail,
}: {
  socials: SocialLinkData[]
  email?: string
}) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  // Fan the links out on their own once the card is on screen, so nobody has to
  // find the button first. The button still folds and unfolds them.
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setOpen(true)
        observer.disconnect()
      },
      { threshold: 0.6 },
    )
    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  const socialLinks: SocialNode[] = socials
    .filter((l) => l.url && l.name)
    .map((l) => {
      const Icon = getSocialIcon(l.icon)
      return {
        id: l.name.toLowerCase().replace(/\s+/g, "-"),
        icon: <Icon size={16} />,
        href: l.url,
        label: l.name,
      }
    })

  const emailNode: SocialNode = {
    id: "email",
    icon: <Mail size={18} />,
    href: `mailto:${email}`,
    label: "Email",
  }

  const allNodes = [emailNode, ...socialLinks]

  return (
    <div
      ref={rootRef}
      className="relative mx-auto flex h-[252px] w-full max-w-[280px] items-center justify-center pb-3"
    >
      <style>{`
        @keyframes soc-pulse { 0%{transform:scale(1);opacity:.4} 50%{transform:scale(1.15);opacity:0} 100%{transform:scale(1);opacity:.4} }
        @keyframes soc-tooltip { from{opacity:0} to{opacity:1} }
      `}</style>

      {/* Rings stay visible while closed, so the card never looks empty */}
      <div
        aria-hidden
        className={cn(
          "orbit-ring absolute h-[172px] w-[172px] border-accent/40 transition-[opacity,scale] duration-1000",
          open ? "opacity-100" : "scale-90 opacity-60",
        )}
      />
      <div
        aria-hidden
        className={cn(
          "orbit-ring orbit-ring-reverse absolute h-28 w-28 border-violet-400/40 transition-[opacity,scale] duration-1000",
          open ? "scale-110 opacity-40" : "opacity-70",
        )}
      />

      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close social links" : "Open social links"}
        onClick={() => setOpen(!open)}
        style={{
          boxShadow: open
            ? "0 0 30px rgba(0, 217, 255, 0.25), 0 0 60px rgba(0, 217, 255, 0.1)"
            : "0 0 0px rgba(0, 217, 255, 0)",
          transition: "box-shadow 0.4s cubic-bezier(0.16,1,0.3,1), scale 0.2s",
        }}
        className={cn(
          "relative z-10 w-12 h-12 rounded-full",
          "bg-[rgba(10,10,15,0.8)] backdrop-blur-[20px]",
          "border-2",
          "flex items-center justify-center",
          "transition-colors duration-300",
          "hover:scale-105 active:scale-[0.93]",
          open ? "border-accent/50 bg-accent/10" : "border-white/10 hover:border-accent/30",
        )}
      >
        <div
          style={{
            rotate: open ? "90deg" : "0deg",
            transition: "rotate 0.4s cubic-bezier(0.16,1,0.3,1)",
          }}
          className="text-accent"
        >
          {open ? <X size={20} /> : <Link2 size={20} />}
        </div>

        {!open && (
          <span
            className="absolute inset-0 rounded-full border border-accent/20"
            style={{ animation: "soc-pulse 2.5s ease-in-out infinite" }}
          />
        )}
      </button>

      {allNodes.map((node, i) => {
        const angle = (i / allNodes.length) * Math.PI * 2 - Math.PI / 2
        const radius = 86
        const x = Math.cos(angle) * radius
        const y = Math.sin(angle) * radius
        const delay = open ? i * 0.07 + 0.1 : (allNodes.length - 1 - i) * 0.03

        return (
          <a
            key={node.id}
            href={node.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              transform: `translate(${open ? x : 0}px, ${open ? y : 0}px) scale(${open ? 1 : 0.3})`,
              opacity: open ? 1 : 0,
              pointerEvents: open ? "auto" : "none",
              transition: `transform ${open ? 0.8 : 0.5}s cubic-bezier(0.16,1,0.3,1) ${delay}s, opacity ${open ? 0.5 : 0.35}s ease ${delay}s`,
              border: "1px solid rgba(255, 255, 255, 0.1)",
            }}
            className={cn(
              "absolute w-11 h-11 rounded-full",
              "bg-[rgba(10,10,15,0.75)] backdrop-blur-[12px]",
              "flex items-center justify-center",
              "text-white/75!",
              "transition-colors duration-200",
              "hover:text-accent! hover:scale-110 hover:border-[rgba(0,217,255,0.5)] hover:shadow-[0_0_25px_rgba(0,217,255,0.15)]",
            )}
            aria-label={node.label}
            // Closed links are invisible, so keep them out of the tab order too.
            tabIndex={open ? undefined : -1}
            aria-hidden={!open}
          >
            {node.icon}

            {open && (
              <span
                className="absolute top-[calc(100%+2px)] text-[11px] text-foreground/70 font-body whitespace-nowrap pointer-events-none"
                style={{ animation: "soc-tooltip 0.15s ease-out" }}
              >
                {node.label}
              </span>
            )}
          </a>
        )
      })}
    </div>
  )
}
