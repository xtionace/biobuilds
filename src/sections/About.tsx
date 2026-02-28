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

// ─── Component ──────────────────────────────────────────────────────────────

export function About() {
  return (
    <Section id="about" variant="dark">
      {/* Block 1 — Header */}
      <div className="text-center">
        <Badge className="mb-4 bg-white/10 text-white hover:bg-white/20">
          Our Story
        </Badge>
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          About BioBuilds
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-neutral-300">
          We're turning agricultural waste into affordable, sustainable building
          materials — making green construction accessible, not premium.
        </p>
      </div>

      {/* Block 2 — Mission / Vision Cards */}
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card className="border-neutral-700 bg-neutral-800 text-neutral-100">
          <CardHeader>
            <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-primary/10">
              <Target className="size-6 text-primary" />
            </div>
            <CardTitle className="text-neutral-100">Our Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-neutral-300">
              To produce affordable, sustainable building blocks from rice
              husks — proving that agricultural waste can become
              high-performance construction material. We're making green
              building accessible, not premium.
            </p>
          </CardContent>
        </Card>

        <Card className="border-neutral-700 bg-neutral-800 text-neutral-100">
          <CardHeader>
            <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-primary/10">
              <Sparkles className="size-6 text-primary" />
            </div>
            <CardTitle className="text-neutral-100">Our Vision</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-neutral-300">
              A construction industry where sustainable materials are the
              standard, not the exception. Starting from San Carlos City,
              Negros Occidental, we're building toward a future where every
              structure contributes to a healthier environment.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Block 3 — Company Story */}
      <div className="mx-auto mt-16 max-w-3xl text-center">
        <h3 className="text-2xl font-bold tracking-tight">Why We Exist</h3>
        <div className="mt-6 space-y-4 text-neutral-300">
          <p>
            BioBuilds was founded on a simple observation: rice mills generate
            enormous quantities of husks that go to waste. Combined with lime,
            these husks become a building material that's fire-resistant,
            termite-proof, thermally insulating, and carbon-negative.
          </p>
          <p>
            We're based in San Carlos City, Negros Occidental — in the heart
            of one of the country's major rice-producing regions. Close to the
            raw material, close to the builders who need it.
          </p>
        </div>
      </div>

      {/* Block 4 — CTA */}
      <div className="mt-12 text-center">
        <Button size="lg" asChild>
          <a href="mailto:sales@biobuildsystems.com">Get In Touch</a>
        </Button>
      </div>
    </Section>
  )
}
