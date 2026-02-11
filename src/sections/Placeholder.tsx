import { cn } from "@/lib/utils"
import { Section } from "@/components/Section"
import type { SectionVariant } from "@/components/Section"

interface PlaceholderSectionProps {
  id: string
  title: string
  variant?: SectionVariant
}

export function PlaceholderSection({
  id,
  title,
  variant,
}: PlaceholderSectionProps) {
  return (
    <Section id={id} variant={variant} className="flex min-h-[50vh] items-center">
      <div className="w-full text-center">
        <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
        <p
          className={cn(
            "mt-4",
            variant === "dark" ? "text-neutral-400" : "text-muted-foreground",
          )}
        >
          This section is coming soon.
        </p>
      </div>
    </Section>
  )
}
