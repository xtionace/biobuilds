import type { LucideIcon } from "lucide-react"
import {
  Coins,
  Leaf,
  ThermometerSun,
  Flame,
  BugOff,
  Zap,
  Feather,
  TreeDeciduous,
} from "lucide-react"
import { Section } from "@/components/Section"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Benefit {
  icon: LucideIcon
  title: string
  description: string
}

const benefits: Benefit[] = [
  {
    icon: Coins,
    title: "Affordable",
    description:
      "Lower material and labor costs compared to traditional concrete hollow blocks, making sustainable building accessible.",
  },
  {
    icon: Leaf,
    title: "Sustainable",
    description:
      "Made from rice husks — abundant agricultural waste — reducing landfill and open burning across the Philippines.",
  },
  {
    icon: ThermometerSun,
    title: "Thermal Insulation",
    description:
      "Superior thermal performance keeps interiors cooler in tropical heat, cutting energy costs for cooling.",
  },
  {
    icon: Flame,
    title: "Fire Resistant",
    description:
      "Lime-based composition provides natural fire resistance, meeting Philippine building safety standards.",
  },
  {
    icon: BugOff,
    title: "Termite Resistant",
    description:
      "Alkaline materials naturally repel termites — no chemical treatment needed for long-lasting protection.",
  },
  {
    icon: Zap,
    title: "Fast Assembly",
    description:
      "Larger block dimensions and lighter weight reduce construction time by up to 30% versus traditional CHB.",
  },
  {
    icon: Feather,
    title: "Lightweight",
    description:
      "Significantly lighter than concrete blocks, reducing transportation costs and making on-site handling easier.",
  },
  {
    icon: TreeDeciduous,
    title: "Carbon Negative",
    description:
      "Sequesters CO₂ during the curing process — every block built is carbon removed from the atmosphere.",
  },
]

export function Benefits() {
  return (
    <Section id="benefits">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Why Choose Eco Blocks?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Ricecrete building blocks deliver real advantages for Philippine
          builders — better performance, lower cost, and a smaller environmental
          footprint.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit) => (
          <Card key={benefit.title}>
            <CardHeader>
              <benefit.icon className="mb-2 size-8 text-primary" />
              <CardTitle>{benefit.title}</CardTitle>
              <CardDescription>{benefit.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Button size="lg" asChild>
          <a href="#product">See Our Product</a>
        </Button>
      </div>
    </Section>
  )
}
