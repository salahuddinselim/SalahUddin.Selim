"use client"

import { useEffect, useRef } from "react"

const SIZE = 900
const ARMS = 2
const DOTS_PER_ARM = 190
const COLORS = ["0, 217, 255", "167, 139, 250", "255, 255, 255", "45, 212, 191"]

// Repeatable pseudo-random value in 0..1, so the galaxy looks the same on every visit.
function noise(n: number) {
  const x = Math.sin(n * 127.1) * 43758.5453
  return x - Math.floor(x)
}

/**
 * Slowly turning spiral galaxy, two drifting glows and a rare shooting star.
 * The canvas is painted once; every movement is a CSS transform on the
 * compositor, so there is no per-frame JavaScript. Safe for phones.
 */
export function Galaxy() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d")
    if (!ctx) return
    ctx.clearRect(0, 0, SIZE, SIZE)
    const center = SIZE / 2

    for (let arm = 0; arm < ARMS; arm++) {
      for (let i = 0; i < DOTS_PER_ARM; i++) {
        const seed = arm * 1000 + i
        const t = i / DOTS_PER_ARM
        const angle = t * Math.PI * 4.2 + (arm * Math.PI * 2) / ARMS
        const radius = 6 + t * 420 + (noise(seed) - 0.5) * (6 + t * 26)
        ctx.beginPath()
        ctx.arc(
          center + Math.cos(angle) * radius,
          center + Math.sin(angle) * radius,
          0.7 + noise(seed + 0.3) * 0.9,
          0,
          Math.PI * 2,
        )
        const color = COLORS[Math.floor(noise(seed + 0.6) * COLORS.length)]
        ctx.fillStyle = `rgba(${color}, ${(0.75 - t * 0.5).toFixed(2)})`
        ctx.fill()
      }
    }
  }, [])

  return (
    <div className="galaxy pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
      <div className="galaxy-glow galaxy-glow-a" />
      <div className="galaxy-glow galaxy-glow-b" />
      <div className="galaxy-core" />
      <canvas ref={canvasRef} width={SIZE} height={SIZE} className="galaxy-arms" />
      <span className="galaxy-comet" />
    </div>
  )
}
