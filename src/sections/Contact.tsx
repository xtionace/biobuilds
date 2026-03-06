import { Phone, Mail, MapPin, Send } from "lucide-react"
import { Section } from "@/components/Section"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/ui/animated-section"

// ─── Component ──────────────────────────────────────────────────────────────

export function Contact() {
  return (
    <Section id="contact" variant="muted">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        {/* Left — Headline + CTA */}
        <AnimatedSection>
          <div>
            <Badge variant="secondary" className="mb-4">
              Get In Touch
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Let's Build Something Better
            </h2>
            <p className="mt-4 max-w-lg text-muted-foreground">
              Whether you're planning a build, sourcing natural materials,
              or exploring our training courses — we'd love to hear from
              you.
            </p>
            <div className="mt-8">
              <Button asChild size="lg">
                <a href="mailto:sales@biobuildsystems.com">
                  <Send className="mr-2 size-4" />
                  Send Us a Message
                </a>
              </Button>
            </div>
          </div>
        </AnimatedSection>

        {/* Right — Contact details card */}
        <AnimatedSection delay={150}>
          <Card>
            <CardContent className="space-y-6 p-6 md:p-8">
              <a
                href="tel:+17015817578"
                className="flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Phone className="size-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Phone</p>
                  <p className="text-sm text-primary">+1 (701) 581-7578</p>
                </div>
              </a>

              <div className="border-t" />

              <a
                href="mailto:sales@biobuildsystems.com"
                className="flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Mail className="size-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Email</p>
                  <p className="text-sm text-primary">
                    sales@biobuildsystems.com
                  </p>
                </div>
              </a>

              <div className="border-t" />

              <div className="flex items-center gap-4 p-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <MapPin className="size-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Location</p>
                  <p className="text-sm text-muted-foreground">
                    San Carlos City, Negros Occidental, Philippines
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </AnimatedSection>
      </div>

      {/* Social Links — hidden until real URLs are provided
      <AnimatedSection delay={300}>
        <div className="mt-8 flex justify-center gap-4">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex size-10 items-center justify-center rounded-full border bg-card text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label="Facebook (opens in new tab)"
          >
            <Facebook className="size-5" />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex size-10 items-center justify-center rounded-full border bg-card text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label="Instagram (opens in new tab)"
          >
            <Instagram className="size-5" />
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex size-10 items-center justify-center rounded-full border bg-card text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label="YouTube (opens in new tab)"
          >
            <Youtube className="size-5" />
          </a>
        </div>
      </AnimatedSection>
      */}
    </Section>
  )
}
