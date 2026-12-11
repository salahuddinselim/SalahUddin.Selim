// Translucent accent tints for cards, chips and icons. Full class strings, so
// Tailwind can find them.
export const tints = {
  cyan: {
    text: "text-accent",
    card: "border-accent/20 bg-accent/[0.05] hover:border-accent/45",
    chip: "border-accent/25 bg-accent/[0.06] text-cyan-200/85",
    bar: "bg-accent",
  },
  amber: {
    text: "text-amber-400",
    card: "border-amber-500/20 bg-amber-500/[0.05] hover:border-amber-500/45",
    chip: "border-amber-500/25 bg-amber-500/[0.06] text-amber-200/85",
    bar: "bg-amber-500",
  },
  violet: {
    text: "text-violet-400",
    card: "border-violet-400/20 bg-violet-400/[0.05] hover:border-violet-400/45",
    chip: "border-violet-400/25 bg-violet-400/[0.06] text-violet-200/85",
    bar: "bg-violet-400",
  },
  emerald: {
    text: "text-emerald-400",
    card: "border-emerald-400/20 bg-emerald-400/[0.05] hover:border-emerald-400/45",
    chip: "border-emerald-400/25 bg-emerald-400/[0.06] text-emerald-200/85",
    bar: "bg-emerald-400",
  },
  pink: {
    text: "text-pink-400",
    card: "border-pink-400/20 bg-pink-400/[0.05] hover:border-pink-400/45",
    chip: "border-pink-400/25 bg-pink-400/[0.06] text-pink-200/85",
    bar: "bg-pink-400",
  },
  orange: {
    text: "text-orange-400",
    card: "border-orange-400/20 bg-orange-400/[0.05] hover:border-orange-400/45",
    chip: "border-orange-400/25 bg-orange-400/[0.06] text-orange-200/85",
    bar: "bg-orange-400",
  },
} as const
