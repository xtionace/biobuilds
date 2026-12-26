import type { LucideIcon } from "lucide-react"
import {
  Coins,
  Leaf,
  ThermometerSun,
  Flame,
  Droplets,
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
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/ui/animated-section"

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
      "Natural homes cost less to build and run — bamboo framing, ecocrete walls, and eco blocks reduce both material and long-term energy costs.",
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
      "Rice-husk fiber walls are thicker and more porous than a typical uninsulated hollow-block wall, which helps rooms stay more comfortable in tropical heat.",
  },
  {
    icon: Flame,
    title: "Fire Resistant",
    description:
      "The wall mix is rice-husk fiber with a lime binder, finished with breathable lime plaster and lime wash. Ask us about fire requirements for your site.",
  },
  {
    icon: Droplets,
    title: "Breathable Finish",
    description:
      "Specified finish is breathable lime plaster and lime wash, so the wall can still dry.",
  },
  {
    icon: Zap,
    title: "Site Assembly",
    description:
      "Preformed blocks are carried to the wall and laid in courses. Cast-in-place walls are tamped in formwork around the frame. Timing depends on the crew and the site.",
  },
  {
    icon: Feather,
    title: "Lightweight",
    description:
      "Rice-husk fiber blocks are lighter to carry than typical concrete blocks, which shows up in the Circle House photos of crew handling curved units.",
  },
  {
    icon: TreeDeciduous,
    title: "Rice-husk materials",
    description:
      "Walls use rice husks from local mills and a natural lime binder, in place of a cement-heavy block wall.",
  },
]

export function Benefits() {
  return (
    <Section id="benefits">
      <AnimatedSection>
        <div className="text-center">
          <Badge variant="secondary" className="mb-4">
            Key Benefits
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Why Build Naturally?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Natural building systems deliver real advantages — better
            comfort, lower costs, and a smaller environmental footprint
            than conventional construction.
          </p>
        </div>
      </AnimatedSection>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit, i) => (
          <AnimatedSection
            key={benefit.title}
            delay={i < 4 ? i * 100 : (i - 4) * 100 + 200}
          >
            <Card className="h-full border border-transparent transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg motion-reduce:hover:translate-y-0">
              <CardHeader>
                <div className="mb-3 flex size-14 items-center justify-center rounded-xl bg-primary/10">
                  <benefit.icon className="size-7 text-primary" aria-hidden="true" />
                </div>
                <CardTitle>{benefit.title}</CardTitle>
                <CardDescription>{benefit.description}</CardDescription>
              </CardHeader>
            </Card>
          </AnimatedSection>
        ))}
      </div>

      <AnimatedSection delay={400}>
        <div className="mt-12 text-center">
          <Button size="lg" asChild>
            <a href="#product">Explore Our Systems</a>
          </Button>
        </div>
      </AnimatedSection>
    </Section>
  )
}
