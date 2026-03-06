import { Target, Sparkles } from "lucide-react"
import { Section } from "@/components/Section"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AnimatedSection } from "@/components/ui/animated-section"

// ─── Component ──────────────────────────────────────────────────────────────

export function About() {
  return (
    <Section id="about" variant="dark">
      {/* Block 1 — Header */}
      <AnimatedSection>
        <div className="text-center">
          <Badge className="mb-4 bg-section-dark-foreground/10 text-section-dark-foreground hover:bg-section-dark-foreground/20">
            Our Story
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            About BioBuilds
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-section-dark-foreground/70">
            We design and build natural homes using bamboo, ecocrete, and
            eco blocks — homes that are cooler, healthier, and better for
            the environment.
          </p>
        </div>
      </AnimatedSection>

      {/* Block 2 — Mission / Vision Cards */}
      <AnimatedSection delay={100}>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-primary/10">
                <Target className="size-6 text-primary" />
              </div>
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                To design and build comfortable, natural homes that keep
                families cooler — proving that sustainable construction can
                be affordable, accessible, and better for your health.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-primary/10">
                <Sparkles className="size-6 text-primary" />
              </div>
              <CardTitle>Our Vision</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                A world where every family lives in a home that's naturally
                cool, free from toxic materials, and built with the
                environment in mind.
              </p>
            </CardContent>
          </Card>
        </div>
      </AnimatedSection>

      {/* Block 3 — Company Story */}
      <AnimatedSection delay={300}>
        <div className="mx-auto mt-16 max-w-3xl text-center">
          <h3 className="text-2xl font-bold tracking-tight">Why We Exist</h3>
          <div className="mt-6 space-y-4 text-section-dark-foreground/70">
            <p>
              Most Filipino homes are built with concrete hollow blocks that
              trap heat, making interiors unbearably hot. Families spend
              thousands on air conditioning without realizing the walls
              themselves are the problem. We're changing that.
            </p>
            <p>
              BioBuilds uses bamboo framing, cast-in-place ecocrete, and
              rice-husk insulation to create homes that insulate ten times
              better than standard CHB — naturally cool, from walls to
              roof.
            </p>
          </div>
        </div>
      </AnimatedSection>

    </Section>
  )
}
