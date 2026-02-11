import { cn } from "@/lib/utils"

interface SectionProps {
  id?: string
  children: React.ReactNode
  className?: string
}

export function Section({ id, children, className }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-16 py-16 px-4 md:px-8 lg:px-16", className)}
    >
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  )
}
