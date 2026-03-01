import { Target, Sparkles } from "lucide-react"
import { Section } from "@/components/Section"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/ui/animated-section"

// ─── Component ──────────────────────────────────────────────────────────────

export function About() {
  return (
    <Section id="about" variant="dark">
      {/* Block 1 — Header */}
      <AnimatedSection>
        <div className="text-center">
          <Badge className="mb-4 bg-white/10 text-white hover:bg-white/20">
            Our Story
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            About BioBuilds
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            We're turning agricultural waste into affordable, sustainable
            building materials — making green construction accessible, not
            premium.
          </p>
        </div>
      </AnimatedSection>

      {/* Block 2 — Mission / Vision Cards */}
      <AnimatedSection delay={100}>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card className="bg-card text-card-foreground border">
            <CardHeader>
              <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-primary/10">
                <Target className="size-6 text-primary" />
              </div>
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                To produce affordable, sustainable building blocks from rice
                husks — proving that agricultural waste can become
                high-performance construction material. We're making green
                building accessible, not premium.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card text-card-foreground border">
            <CardHeader>
              <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-primary/10">
                <Sparkles className="size-6 text-primary" />
              </div>
              <CardTitle>Our Vision</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                A construction industry where sustainable materials are the
                standard, not the exception. Starting from San Carlos City,
                Negros Occidental, we're building toward a future where every
                structure contributes to a healthier environment.
              </p>
            </CardContent>
          </Card>
        </div>
      </AnimatedSection>

      {/* Block 2b — Team / Location Photo Placeholders */}
      <AnimatedSection delay={200}>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-border/20 bg-muted/10">
            <span className="text-sm text-muted-foreground/60">
              Team photo
            </span>
          </div>
          <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-border/20 bg-muted/10">
            <span className="text-sm text-muted-foreground/60">
              Location / factory photo
            </span>
          </div>
        </div>
      </AnimatedSection>

      {/* Block 3 — Company Story */}
      <AnimatedSection delay={300}>
        <div className="mx-auto mt-16 max-w-3xl text-center">
          <h3 className="text-2xl font-bold tracking-tight">Why We Exist</h3>
          <div className="mt-6 space-y-4 text-muted-foreground">
            <p>
              BioBuilds was founded on a simple observation: rice mills
              generate enormous quantities of husks that go to waste. Combined
              with lime, these husks become a building material that's
              fire-resistant, termite-proof, thermally insulating, and
              carbon-negative.
            </p>
            <p>
              We're based in San Carlos City, Negros Occidental — in the heart
              of one of the country's major rice-producing regions. Close to
              the raw material, close to the builders who need it.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* Block 4 — CTA */}
      <AnimatedSection delay={400}>
        <div className="mt-12 text-center">
          <Button size="lg" asChild>
            <a href="#contact">Get In Touch</a>
          </Button>
        </div>
      </AnimatedSection>
    </Section>
  )
}
