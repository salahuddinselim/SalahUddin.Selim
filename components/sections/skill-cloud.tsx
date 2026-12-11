"use client"

import { useCallback } from "react"
import { TagCloud } from "@/components/ui/tag-cloud"
import { TECH_STACK } from "@/lib/tech-stack"

const categoryColors: Record<string, string> = {
  languages: "#00D9FF",
  frontend: "#8B5CF6",
  backend: "#22C55E",
  ml: "#F472B6",
  iot: "#F97316",
  tools: "#EAB308",
}

// Module level, so the globe keeps the same array and never reloads its icons.
const skills = TECH_STACK.map((item) => {
  // IntelliJ's brand colour is black, which would vanish on the dark page.
  const color = item.brandColor === "#000000" ? "#F8FAFC" : item.brandColor
  return {
    name: item.name,
    category: item.category,
    brandColor: color,
    logoSvg: <item.icon color={color} />,
  }
})

interface SkillCloudProps {
  onCategorySelect?: (category: string) => void
}

export function SkillCloud({ onCategorySelect }: SkillCloudProps) {
  const handleTagClick = useCallback(
    (category: string) => {
      onCategorySelect?.(category)
    },
    [onCategorySelect],
  )

  return <TagCloud items={skills} categoryColors={categoryColors} onTagClick={handleTagClick} />
}
