import { cn } from "@/lib/utils"

export type SectionVariant = "default" | "muted" | "dark" | "accent"

interface SectionProps {
  id?: string
  children: React.ReactNode
  className?: string
  variant?: SectionVariant
}

const variantStyles: Record<SectionVariant, string> = {
  default: "bg-background text-foreground",
  muted: "bg-muted text-foreground",
  dark: "bg-section-dark text-section-dark-foreground",
  accent: "bg-primary/5 text-foreground",
}

export function Section({
  id,
  children,
  className,
  variant = "default",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-16 px-4 py-10 md:py-16 md:px-8 lg:px-16",
        variantStyles[variant],
        className,
      )}
    >
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  )
}
