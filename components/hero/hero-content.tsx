"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const roles = ["DATA ANALYST", "AI/ML ENGINEER", "RESEARCHER", "DEVELOPER"]

export function HeroContent() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % roles.length)
    }, 2600)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-col items-start text-left w-full">
      <h1
        className="font-heading font-bold leading-[1.02]"
        style={{ fontSize: "clamp(3.1rem, 8vw, 88px)" }}
      >
        <span className="block text-foreground">Salah Uddin</span>{" "}
        <span className="block w-fit bg-gradient-to-r from-accent to-violet-400 bg-clip-text text-transparent">
          Selim
        </span>
      </h1>

      <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.22em] text-foreground/60">
        Data Analysis <span className="text-accent">&nbsp;·&nbsp;</span> ML{" "}
        <span className="text-accent">&nbsp;·&nbsp;</span> Full-Stack
      </p>

      <p className="mt-6 max-w-md text-balance font-body text-base leading-relaxed text-foreground/70">
        Turning <strong className="font-semibold text-foreground">raw data into decisions</strong> —
        from cleaning and modelling to the full-stack apps that put results in people&apos;s hands.
      </p>

      {/* Cycling role word */}
      <div className="mt-5 flex h-16 items-center overflow-hidden sm:h-20">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={roleIndex}
            initial={{ y: 28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -28, opacity: 0 }}
            transition={{ duration: 0.32, ease: "easeOut" }}
            className="whitespace-nowrap bg-gradient-to-r from-amber-500 to-accent bg-clip-text font-heading font-bold text-transparent"
            style={{ fontSize: "clamp(2.2rem, 10vw, 64px)" }}
          >
            {roles[roleIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Role progress dots */}
      <div className="mt-3 flex items-center gap-1.5" aria-hidden>
        {roles.map((role, i) => (
          <span
            key={role}
            className="h-1 rounded-full transition-all duration-300"
            style={{
              width: i === roleIndex ? "1.5rem" : "0.375rem",
              background: i === roleIndex ? "#00d9ff" : "rgba(255,255,255,0.2)",
            }}
          />
        ))}
      </div>
    </div>
  )
}
