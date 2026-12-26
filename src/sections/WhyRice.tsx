import type { LucideIcon } from "lucide-react"
import { Thermometer, Zap, ShieldCheck, Wind, Check, HelpCircle } from "lucide-react"
import { Section } from "@/components/Section"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { AnimatedSection } from "@/components/ui/animated-section"

interface RiceStat {
  icon: LucideIcon
  value: string
  label: string
  description: string
}

interface ComparisonRow {
  property: string
  ecoBlock: string
  chb: string
  winner: "eco" | "chb" | "tie"
}

const riceStats: RiceStat[] = [
  {
    icon: Thermometer,
    value: "Cooler walls",
    label: "Thermal comfort",
    description:
      "A rice-husk fiber wall is thicker and more porous than a typical uninsulated hollow-block wall, which helps interiors stay more comfortable in tropical heat.",
  },
  {
    icon: Zap,
    value: "Less AC load",
    label: "Energy use",
    description:
      "When walls hold less heat, households can rely less on air conditioning. Actual savings depend on the house, the climate, and how the rooms are used.",
  },
  {
    icon: ShieldCheck,
    value: "Lime finish",
    label: "Breathable walls",
    description:
      "The specified finish is breathable lime plaster and lime wash, so the wall can still dry instead of being sealed with a film-forming paint.",
  },
  {
    icon: Wind,
    value: "Plant fiber",
    label: "Rice husk + lime",
    description:
      "Walls use rice husks and a natural lime binder. There is no synthetic foam insulation in the FiberCrete wall itself.",
  },
]

const comparisonData: ComparisonRow[] = [
  {
    property: "Wall material",
    ecoBlock: "Rice-husk fiber + natural lime binder",
    chb: "Cement, sand, and aggregate",
    winner: "eco",
  },
  {
    property: "How the wall is made",
    ecoBlock: "Preformed blocks or cast-in-place in formwork",
    chb: "Hollow blocks laid with mortar",
    winner: "tie",
  },
  {
    property: "Typical finish",
    ecoBlock: "Breathable lime plaster and lime wash",
    chb: "Often plastered and painted",
    winner: "eco",
  },
  {
    property: "Heat behavior",
    ecoBlock: "Thicker fiber wall; rooms tend to stay more comfortable",
    chb: "Thin uninsulated wall; interiors heat up quickly",
    winner: "eco",
  },
  {
    property: "Raw material",
    ecoBlock: "Rice husks from local mills",
    chb: "Mined aggregate and Portland cement",
    winner: "eco",
  },
]

export function WhyRice() {
  return (
    <Section id="why-rice">
      <AnimatedSection>
        <div className="text-center">
          <Badge variant="secondary" className="mb-4">
            Rice Husk + Lime
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Why Rice Husks?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            In the Philippines, BioBuild and FiberCrete use locally abundant
            rice husk with a natural lime binder. The husks come from rice
            mills and would otherwise often be burned or discarded. Walls are
            finished with breathable lime plaster and lime wash.
          </p>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={100}>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {riceStats.map((stat) => (
            <Card key={stat.label}>
              <CardHeader>
                <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-primary/10">
                  <stat.icon className="size-6 text-primary" />
                </div>
                <p className="text-3xl font-bold">{stat.value}</p>
                <CardTitle>{stat.label}</CardTitle>
                <CardDescription>{stat.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection delay={200}>
        <div className="mt-16">
          <h3 className="text-center text-2xl font-bold tracking-tight">
            FiberCrete wall and a standard CHB wall
          </h3>
          <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-muted-foreground">
            A side-by-side look at materials and finish. This table does not
            quote lab numbers or structural ratings.
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full text-left text-sm" aria-label="FiberCrete wall and standard CHB wall comparison">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-3 px-4 font-semibold text-muted-foreground">
                    Property
                  </th>
                  <th className="py-3 px-4 font-semibold text-muted-foreground">
                    FiberCrete wall
                  </th>
                  <th className="py-3 px-4 font-semibold text-muted-foreground">
                    CHB wall
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row) => (
                  <tr
                    key={row.property}
                    className="border-b border-border transition-colors even:bg-muted/30 hover:bg-muted/50"
                  >
                    <td className="py-3 px-4 font-medium">{row.property}</td>
                    <td
                      className={cn(
                        "py-3 px-4",
                        row.winner === "eco" && "font-semibold text-primary",
                      )}
                    >
                      {row.winner === "eco" && (
                        <Check className="mr-1 inline size-4" aria-hidden="true" />
                      )}
                      {row.ecoBlock}
                      {row.winner === "eco" && (
                        <span className="sr-only"> (advantage)</span>
                      )}
                    </td>
                    <td
                      className={cn(
                        "py-3 px-4",
                        row.winner === "chb" && "font-semibold",
                      )}
                    >
                      {row.chb}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={300}>
        <div className="mx-auto mt-16 max-w-3xl rounded-xl border bg-muted/50 p-6 md:p-8 text-center">
          <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-primary/10">
            <HelpCircle className="size-6 text-primary" />
          </div>
          <h3 className="text-lg font-semibold">Why Not Hemp?</h3>
          <p className="mt-3 text-muted-foreground">
            BioBuild and FiberCrete in the Philippines use locally abundant
            rice husk in place of hemp. Rice husks come from local mills.
            The wall is still a plant fiber mixed with lime, formed as
            blocks or cast in place, then finished with breathable lime
            plaster and lime wash.
          </p>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={400}>
        <div className="mt-12 text-center">
          <Button size="lg" asChild>
            <a href="#about">About BioBuilds</a>
          </Button>
        </div>
      </AnimatedSection>
    </Section>
  )
}
