import type { LucideIcon } from "lucide-react"
import { Wheat, Recycle, Feather, TreeDeciduous, Check, HelpCircle } from "lucide-react"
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

// ─── Types ──────────────────────────────────────────────────────────────────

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

// ─── Data ───────────────────────────────────────────────────────────────────

const riceStats: RiceStat[] = [
  {
    icon: Wheat,
    value: "19M+ Tons",
    label: "Annual Rice Production",
    description:
      "One of the world's largest rice producers — an enormous renewable resource base.",
  },
  {
    icon: Recycle,
    value: "4M+ Tons",
    label: "Rice Husks Generated",
    description:
      "Agricultural waste currently burned or dumped. We turn it into building material.",
  },
  {
    icon: Feather,
    value: "~33% Lighter",
    label: "Than Traditional CHB",
    description:
      "Reduces transportation costs and makes on-site handling significantly easier.",
  },
  {
    icon: TreeDeciduous,
    value: "Net Negative",
    label: "Carbon Footprint",
    description:
      "Each block sequesters CO₂ during curing — building that fights climate change.",
  },
]

const comparisonData: ComparisonRow[] = [
  { property: "Cost per Unit", ecoBlock: "Lower", chb: "Standard", winner: "eco" },
  { property: "Weight", ecoBlock: "~8 kg", chb: "~12 kg", winner: "eco" },
  {
    property: "Thermal Insulation",
    ecoBlock: "Superior (R-2.4)",
    chb: "Low (R-0.5)",
    winner: "eco",
  },
  {
    property: "Carbon Footprint",
    ecoBlock: "Net negative",
    chb: "High emissions",
    winner: "eco",
  },
  {
    property: "Termite Resistance",
    ecoBlock: "Naturally resistant",
    chb: "Vulnerable",
    winner: "eco",
  },
  {
    property: "Fire Rating",
    ecoBlock: "Non-combustible",
    chb: "Non-combustible",
    winner: "tie",
  },
  {
    property: "Compressive Strength",
    ecoBlock: "3.5–5.0 MPa",
    chb: "5.0–7.0 MPa",
    winner: "chb",
  },
  {
    property: "Raw Material",
    ecoBlock: "Agricultural waste",
    chb: "Mined aggregate + cement",
    winner: "eco",
  },
]

// ─── Component ──────────────────────────────────────────────────────────────

export function WhyRice() {
  return (
    <Section id="why-rice">
      {/* Block 1 — Header */}
      <AnimatedSection>
        <div className="text-center">
          <Badge variant="secondary" className="mb-4">
            Sustainable Innovation
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Why Rice Husks?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            The Philippines produces millions of tons of rice every year — and
            with it, millions of tons of husks that typically go to waste. We
            turn that waste into high-performance building blocks.
          </p>
        </div>
      </AnimatedSection>

      {/* Block 2 — Stats Grid */}
      <AnimatedSection delay={100}>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {riceStats.map((stat) => (
            <Card key={stat.label}>
              <CardHeader>
                <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-primary/10">
                  <stat.icon className="size-6 text-primary" />
                </div>
                <div className="text-3xl font-bold">{stat.value}</div>
                <CardTitle>{stat.label}</CardTitle>
                <CardDescription>{stat.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </AnimatedSection>

      {/* Block 3 — Comparison Table */}
      <AnimatedSection delay={200}>
        <div className="mt-16">
          <h3 className="text-center text-2xl font-bold tracking-tight">
            Eco Blocks vs Concrete Hollow Blocks
          </h3>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-3 px-4 font-semibold text-muted-foreground">
                    Property
                  </th>
                  <th className="py-3 px-4 font-semibold text-muted-foreground">
                    Eco Block
                  </th>
                  <th className="py-3 px-4 font-semibold text-muted-foreground">
                    Traditional CHB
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
                        <Check className="mr-1 inline size-4" />
                      )}
                      {row.ecoBlock}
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

      {/* Block 4 — "Why Not Hemp?" Callout */}
      <AnimatedSection delay={300}>
        <div className="mx-auto mt-16 max-w-3xl rounded-xl border bg-muted/50 p-8 text-center">
          <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-primary/10">
            <HelpCircle className="size-6 text-primary" />
          </div>
          <h3 className="text-lg font-semibold">Why Not Hemp?</h3>
          <p className="mt-3 text-muted-foreground">
            Unlike hemp-based alternatives popular in other countries, hemp
            cultivation is prohibited in the Philippines. Rice husks are an
            abundant, locally-sourced alternative that delivers comparable
            performance — with the added benefit of repurposing millions of
            tons of agricultural waste that would otherwise be burned.
          </p>
        </div>
      </AnimatedSection>

      {/* Block 5 — CTA */}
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
