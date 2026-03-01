import { Phone, Mail, MapPin, Send, Facebook, Instagram } from "lucide-react"
import { Section } from "@/components/Section"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { AnimatedSection } from "@/components/ui/animated-section"

// ─── Component ──────────────────────────────────────────────────────────────

export function Contact() {
  return (
    <Section id="contact" variant="muted">
      {/* Block 1 — Header */}
      <AnimatedSection>
        <div className="text-center">
          <Badge variant="secondary" className="mb-4">
            Get In Touch
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Contact Us
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Ready to explore eco blocks for your next project? We'd love to
            hear from you.
          </p>
        </div>
      </AnimatedSection>

      {/* Block 2 — Form + Info Split Layout */}
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-5">
        {/* Left — Contact Form */}
        <AnimatedSection direction="left" className="lg:col-span-3">
          <Card>
            <CardContent className="p-6">
              <form
                action="https://formsubmit.co/sales@biobuildsystems.com"
                method="POST"
              >
                {/* Honeypot spam protection */}
                <input type="text" name="_honey" className="hidden" />
                {/* Redirect after submit */}
                <input
                  type="hidden"
                  name="_next"
                  value="https://biobuildsystems.com/#contact"
                />

                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      name="name"
                      required
                      aria-required="true"
                      placeholder="Your name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      aria-required="true"
                      placeholder="you@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      aria-required="true"
                      rows={5}
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full sm:w-auto">
                    <Send className="mr-2 size-4" />
                    Send Message
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </AnimatedSection>

        {/* Right — Contact Info */}
        <AnimatedSection direction="right" className="lg:col-span-2">
          <div className="space-y-4">
            <Card className="text-center">
              <CardHeader className="items-center pb-2 pt-4">
                <div className="mb-2 flex size-10 items-center justify-center rounded-full bg-primary/10">
                  <Phone className="size-5 text-primary" />
                </div>
                <CardTitle className="text-base">Phone</CardTitle>
              </CardHeader>
              <CardContent className="pb-4">
                <a
                  href="tel:+17015817578"
                  className="text-sm text-primary hover:underline"
                >
                  +1 (701) 581-7578
                </a>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader className="items-center pb-2 pt-4">
                <div className="mb-2 flex size-10 items-center justify-center rounded-full bg-primary/10">
                  <Mail className="size-5 text-primary" />
                </div>
                <CardTitle className="text-base">Email</CardTitle>
              </CardHeader>
              <CardContent className="pb-4">
                <a
                  href="mailto:sales@biobuildsystems.com"
                  className="text-sm text-primary hover:underline"
                >
                  sales@biobuildsystems.com
                </a>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader className="items-center pb-2 pt-4">
                <div className="mb-2 flex size-10 items-center justify-center rounded-full bg-primary/10">
                  <MapPin className="size-5 text-primary" />
                </div>
                <CardTitle className="text-base">Location</CardTitle>
              </CardHeader>
              <CardContent className="pb-4">
                <p className="text-sm text-muted-foreground">
                  San Carlos City, Negros Occidental, Philippines
                </p>
              </CardContent>
            </Card>

            {/* Social Links */}
            <div className="flex justify-center gap-4 pt-2">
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
            </div>

            {/* Map Placeholder */}
            <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-dashed border-muted-foreground/30 bg-muted/60">
              <div className="flex flex-col items-center gap-2 text-muted-foreground/60">
                <MapPin className="size-8" />
                <span className="text-sm">Google Maps embed</span>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </Section>
  )
}
