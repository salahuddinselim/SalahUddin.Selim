"use client"

import type { ReactNode } from "react"
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion"
import { useRef } from "react"

export interface DockLink {
  label: string
  href: string
  /** Rendered on the server, so the icon packs stay out of the client bundle. */
  icon: ReactNode
}

const REST = 40
const PEAK = 58
// How far from the cursor an icon still reacts, in px.
const REACH = 110

function DockItem({
  link,
  mouseX,
  index,
}: {
  link: DockLink
  mouseX: MotionValue<number>
  index: number
}) {
  const ref = useRef<HTMLLIElement>(null)
  const target = useTransform(mouseX, (x) => {
    const box = ref.current?.getBoundingClientRect()
    if (!box || !Number.isFinite(x)) return REST
    const distance = Math.abs(x - (box.left + box.width / 2))
    return REST + (PEAK - REST) * Math.max(0, 1 - distance / REACH)
  })
  const size = useSpring(target, { stiffness: 170, damping: 20, mass: 0.3 })
  const iconScale = useTransform(size, [REST, PEAK], [1, 1.4])

  return (
    <motion.li
      ref={ref}
      style={{ width: size, height: size }}
      className="dock-item relative shrink-0"
    >
      <a
        href={link.href}
        target={link.href.startsWith("mailto:") ? undefined : "_blank"}
        rel="noopener noreferrer"
        aria-label={link.label}
        style={{ animationDelay: `${0.25 + index * 0.07}s` }}
        className="dock-link group flex h-full w-full items-center justify-center rounded-md border border-white/10 bg-white/[0.05] text-foreground/70! transition-[color,border-color,background-color,box-shadow] duration-300 hover:border-accent/50 hover:bg-accent/10 hover:text-accent! hover:shadow-[0_0_20px_rgba(0,217,255,0.25)] focus-visible:text-accent!"
      >
        <motion.span style={{ scale: iconScale }} aria-hidden>
          {link.icon}
        </motion.span>
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md border border-white/15 bg-[#101415] px-2 py-1 text-[11px] text-foreground opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
        >
          {link.label}
        </span>
      </a>
    </motion.li>
  )
}

/** Icon row that swells under the cursor. Touch screens get press feedback only. */
export function SocialDock({ links }: { links: DockLink[] }) {
  const mouseX = useMotionValue(Infinity)
  const reducedMotion = useReducedMotion()

  return (
    <ul
      aria-label="Social links"
      onPointerMove={(e) => {
        if (e.pointerType === "mouse" && !reducedMotion) mouseX.set(e.clientX)
      }}
      onPointerLeave={() => mouseX.set(Infinity)}
      className="flex h-14 w-max items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-2"
    >
      {links.map((link, i) => (
        <DockItem key={link.href} link={link} mouseX={mouseX} index={i} />
      ))}
    </ul>
  )
}
