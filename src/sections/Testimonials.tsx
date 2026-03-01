import { Quote, Star } from "lucide-react"
import { Section } from "@/components/Section"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { AnimatedSection } from "@/components/ui/animated-section"

// ─── Data ───────────────────────────────────────────────────────────────────

const testimonials = [
  {
    quote:
      "BioBuilds eco blocks transformed how we approach sustainable construction. The thermal performance alone is worth the switch.",
    author: "Juan D.",
    role: "General Contractor",
    location: "Cebu City",
  },
  {
    quote:
      "We saved significantly on material and labor costs while building a home that stays cool in the tropical heat. Highly recommend.",
    author: "Maria S.",
    role: "Homeowner",
    location: "Negros Occidental",
  },
  {
    quote:
      "As an architect, I'm always looking for sustainable materials that don't compromise on quality. BioBuilds delivers on both fronts.",
    author: "Carlos R.",
    role: "Architect",
    location: "Manila",
  },
]

// ─── Component ──────────────────────────────────────────────────────────────

export function Testimonials() {
  return (
    <Section id="testimonials" variant="muted">
      <AnimatedSection>
        <div className="text-center">
          <Badge variant="secondary" className="mb-4">
            What People Say
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Trusted by Builders
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Hear from contractors, architects, and homeowners who've built with
            BioBuilds eco blocks.
          </p>
        </div>
      </AnimatedSection>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {testimonials.map((testimonial, i) => (
          <AnimatedSection key={testimonial.author} direction="up" delay={i * 150}>
            <Card className="h-full">
              <CardContent className="p-6">
                <Quote className="size-8 text-primary/20" />
                <p className="mt-4 text-muted-foreground">
                  "{testimonial.quote}"
                </p>
                <Separator className="my-4" />
                <div>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.location}
                  </p>
                </div>
                <div className="mt-3 flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      className="size-4 fill-primary text-primary"
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>
        ))}
      </div>

      {/* Trusted Partners Strip */}
      <AnimatedSection delay={500}>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="flex h-12 w-32 items-center justify-center rounded-lg border bg-background text-xs text-muted-foreground"
            >
              Partner Logo
            </div>
          ))}
        </div>
      </AnimatedSection>
    </Section>
  )
}
