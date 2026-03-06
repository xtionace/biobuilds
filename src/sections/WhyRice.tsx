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
    icon: Thermometer,
    value: "~10× Better",
    label: "Thermal Insulation",
    description:
      "A 300 mm ricecrete wall provides roughly ten times the insulation of a standard CHB wall — keeping homes noticeably cooler in tropical heat without running the AC.",
  },
  {
    icon: Zap,
    value: "Lower Bills",
    label: "Energy Savings",
    description:
      "Cooler walls mean less air conditioning. For Filipino families, that means real savings on monthly electricity — the second-largest household expense.",
  },
  {
    icon: ShieldCheck,
    value: "Pest-Free",
    label: "No Chemicals Needed",
    description:
      "The alkaline lime in every block naturally repels termites, cockroaches, and rodents — keeping homes clean without toxic chemical treatments.",
  },
  {
    icon: Wind,
    value: "Cleaner Air",
    label: "Healthier Living Spaces",
    description:
      "No synthetic binders or off-gassing chemicals. Lime naturally regulates indoor humidity and improves air quality — a healthier home from the walls in.",
  },
]

const comparisonData: ComparisonRow[] = [
  {
    property: "Thermal Insulation",
    ecoBlock: "~R-10 to R-14 (300 mm wall)",
    chb: "~R-1 (uninsulated)",
    winner: "eco",
  },
  {
    property: "Added Insulation",
    ecoBlock: "Built in — none needed",
    chb: "Required for any thermal benefit",
    winner: "eco",
  },
  {
    property: "Humidity Regulation",
    ecoBlock: "Lime naturally buffers indoor moisture",
    chb: "No moisture regulation",
    winner: "eco",
  },
  {
    property: "Pest Resistance",
    ecoBlock: "Alkaline lime repels termites & insects",
    chb: "Requires chemical treatment",
    winner: "eco",
  },
  {
    property: "Fire Rating",
    ecoBlock: "Non-combustible",
    chb: "Non-combustible",
    winner: "tie",
  },
  {
    property: "Carbon Footprint",
    ecoBlock: "Lower — lime reabsorbs CO₂ as it cures",
    chb: "Higher — cement is ~8% of global CO₂",
    winner: "eco",
  },
  {
    property: "Compressive Strength",
    ecoBlock: "Lower (best as infill in a structural frame)",
    chb: "Higher (load-bearing capable)",
    winner: "chb",
  },
  {
    property: "Raw Material",
    ecoBlock: "Rice husks + natural lime",
    chb: "Mined aggregate + Portland cement",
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
            Rice Husk + Lime
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Why Rice Husks?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            When rice husk fiber is combined with natural lime, the result is
            ricecrete — a material that keeps homes cooler, repels pests
            naturally, and creates healthier indoor spaces. For Filipino
            families, that means more comfortable living, lower energy bills,
            and cleaner air — all from one of the country's most abundant
            agricultural byproducts.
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
                <p className="text-3xl font-bold">{stat.value}</p>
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
            Ricecrete Wall vs Standard CHB Wall
          </h3>
          <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-muted-foreground">
            Comparing a 300 mm ricecrete wall to a standard 100–150 mm CHB
            wall — the most common residential construction in the
            Philippines.
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full text-left text-sm" aria-label="Ricecrete wall vs standard CHB wall comparison">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-3 px-4 font-semibold text-muted-foreground">
                    Property
                  </th>
                  <th className="py-3 px-4 font-semibold text-muted-foreground">
                    Ricecrete Wall
                  </th>
                  <th className="py-3 px-4 font-semibold text-muted-foreground">
                    CHB Wall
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
          <p className="mt-4 text-xs text-muted-foreground">
            R-values are estimates based on published research for rice
            husk–lime composites at similar densities. For comparison, a
            standard insulated American home uses R-13 to R-19 fiberglass
            batts. Most Philippine homes use bare CHB with no added
            insulation.
          </p>
        </div>
      </AnimatedSection>

      {/* Block 4 — "Why Not Hemp?" Callout */}
      <AnimatedSection delay={300}>
        <div className="mx-auto mt-16 max-w-3xl rounded-xl border bg-muted/50 p-6 md:p-8 text-center">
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
