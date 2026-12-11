import { Comfortaa, Inter, JetBrains_Mono } from "next/font/google"

export const fontHeading = Comfortaa({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
  preload: true,
  fallback: ["Space Grotesk", "system-ui", "sans-serif"],
})

export const fontBody = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  // Body text is the homepage's largest paint. "swap" repainted it when Inter
  // arrived late; "optional" keeps the size-matched fallback for that one visit.
  display: "optional",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
})

export const fontCode = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-code",
  display: "swap",
  preload: false,
  fallback: ["monospace"],
})

export const fontVariables = `${fontHeading.variable} ${fontBody.variable} ${fontCode.variable}`
