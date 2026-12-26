import { Link } from "react-router-dom"
import { Box, Layers, TreePine } from "lucide-react"
import { Section } from "@/components/Section"

const systems = [
  {
    icon: Box,
    title: "Preformed Fiber Blocks",
    description:
      "Rice-husk fiber blocks molded before they reach the wall, then laid in courses. Circle House uses this method.",
    href: "/projects#circle-house",
  },
  {
    icon: Layers,
    title: "Cast-in-Place Fiber Walls",
    description:
      "The same kind of rice-husk mix, hand-tamped in reusable formwork around the frame. Dirty Kitchen uses this method.",
    href: "/projects#dirty-kitchen",
  },
  {
    icon: TreePine,
    title: "Bamboo Roof",
    description:
      "Bamboo posts and roof framing, as shown on the Dirty Kitchen build, paired with the fiber walls below.",
    href: "/projects#dirty-kitchen",
  },
] as const

export function SystemsStrip() {
  return (
    <Section id="systems" className="py-8 md:py-10">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {systems.map((system) => (
          <Link
            key={system.title}
            to={system.href}
            className="rounded-xl border border-border bg-card p-5 shadow-sm transition hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-primary/10">
              <system.icon className="size-5 text-primary" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-semibold">{system.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {system.description}
            </p>
          </Link>
        ))}
      </div>
    </Section>
  )
}
