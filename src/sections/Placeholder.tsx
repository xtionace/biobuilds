import { Section } from "@/components/Section"

interface PlaceholderSectionProps {
  id: string
  title: string
}

export function PlaceholderSection({ id, title }: PlaceholderSectionProps) {
  return (
    <Section id={id} className="flex min-h-[50vh] items-center">
      <div className="w-full text-center">
        <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
        <p className="mt-4 text-muted-foreground">
          This section is coming soon.
        </p>
      </div>
    </Section>
  )
}
