"use client"

import dynamic from "next/dynamic"
import { useEffect, useState, startTransition } from "react"

const SpaceBackground = dynamic(() => import("./space-background").then((m) => m.SpaceBackground), {
  ssr: false,
})
const Galaxy = dynamic(() => import("./galaxy").then((m) => m.Galaxy), { ssr: false })

export function SpaceBackgroundWrapper() {
  const [showBackground, setShowBackground] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px), (pointer: coarse)")
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const isLowPower = (navigator.hardwareConcurrency || 8) <= 4
    const update = () =>
      startTransition(() =>
        setShowBackground(!media.matches && !prefersReducedMotion.matches && !isLowPower),
      )
    update()
    media.addEventListener("change", update)
    prefersReducedMotion.addEventListener("change", update)
    return () => {
      media.removeEventListener("change", update)
      prefersReducedMotion.removeEventListener("change", update)
    }
  }, [])

  // The starfield redraws every frame, so it stays off phones and weak PCs. The
  // galaxy is compositor-only and runs everywhere.
  return (
    <>
      {showBackground && <SpaceBackground />}
      <Galaxy />
    </>
  )
}
