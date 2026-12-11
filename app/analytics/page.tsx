import type { Metadata } from "next"
import nextDynamic from "next/dynamic"
import { buildPageMeta } from "@/data/page-meta"

const MonitorSection = nextDynamic(
  () => import("@/components/sections/monitor-section").then((mod) => mod.MonitorSection),
  { loading: () => <div className="min-h-[400px] animate-pulse bg-white/5 rounded-2xl m-8" /> },
)

export const metadata: Metadata = {
  ...buildPageMeta(
    "/analytics",
    "Monitor",
    "Public system dashboard — real-time analytics, infrastructure health, and content metrics for this portfolio.",
  ),
  // A live-metrics dashboard has no search value; keep it out of the index
  // (links on it are still followed).
  robots: { index: false, follow: true },
}
export const dynamic = "force-static"

export default function AnalyticsPage() {
  return (
    <main className="min-h-screen pt-28 md:pt-32">
      <MonitorSection />
    </main>
  )
}
