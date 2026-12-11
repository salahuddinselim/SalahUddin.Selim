import { ResearchSection } from "@/components/sections/research-section"
import { pageMeta } from "@/data"

export const metadata = pageMeta.research
export const dynamic = "force-static"

export default function ResearchPage() {
  return (
    <main className="min-h-screen pt-28 md:pt-32">
      <ResearchSection />
    </main>
  )
}
