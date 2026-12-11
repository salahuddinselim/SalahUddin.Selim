"use client"

import { useEffect, useRef, type ReactNode } from "react"

/**
 * Plays a CSS entrance once, when the content scrolls into view. It sets
 * data-inview to "wait", then "play". Without JavaScript, with reduced motion,
 * or if already on screen, the content simply stays visible.
 */
export function InView({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (el.getBoundingClientRect().top < window.innerHeight) return

    el.dataset.inview = "wait"
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.dataset.inview = "play"
        observer.disconnect()
      },
      { threshold: 0.5 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
