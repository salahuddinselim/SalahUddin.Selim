import { cn } from "@/lib/utils"

export function SectionHeading({
  eyebrow,
  title,
  id,
  as: Heading = "h2",
  description,
  centered = false,
  className,
}: {
  eyebrow: string
  title: string
  id?: string
  /** Use "h1" for the main heading of a page. */
  as?: "h1" | "h2"
  description?: string
  centered?: boolean
  className?: string
}) {
  return (
    <div className={cn("mb-7", centered && "text-center", className)}>
      <p
        className={cn(
          "mb-3 font-mono text-[11px] uppercase tracking-[0.3em]",
          Heading === "h1" ? "text-accent" : "text-foreground/55",
        )}
      >
        {eyebrow}
      </p>
      <Heading id={id} className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            "mt-3 max-w-xl text-sm leading-relaxed text-foreground/65",
            centered && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
