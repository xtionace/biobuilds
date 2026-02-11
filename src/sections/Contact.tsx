import { Phone, Mail, MapPin } from "lucide-react"
import { Section } from "@/components/Section"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// ─── Component ──────────────────────────────────────────────────────────────

export function Contact() {
  return (
    <Section id="contact" variant="muted">
      {/* Block 1 — Header */}
      <div className="text-center">
        <Badge variant="secondary" className="mb-4">
          Get In Touch
        </Badge>
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Contact Us
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Ready to explore eco blocks for your next project? We'd love to hear
          from you.
        </p>
      </div>

      {/* Block 2 — Contact Info Grid */}
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
        <Card className="text-center">
          <CardHeader className="items-center">
            <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-primary/10">
              <Phone className="size-6 text-primary" />
            </div>
            <CardTitle>Phone</CardTitle>
          </CardHeader>
          <CardContent>
            <a
              href="tel:+12065957831"
              className="text-primary hover:underline"
            >
              +1 (206) 595-7831
            </a>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader className="items-center">
            <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-primary/10">
              <Mail className="size-6 text-primary" />
            </div>
            <CardTitle>Email</CardTitle>
          </CardHeader>
          <CardContent>
            <a
              href="mailto:sales@biobuildsystems.com"
              className="text-primary hover:underline"
            >
              sales@biobuildsystems.com
            </a>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader className="items-center">
            <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-primary/10">
              <MapPin className="size-6 text-primary" />
            </div>
            <CardTitle>Location</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              San Carlos City, Negros Occidental, Philippines
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Block 3 — Closing Statement */}
      <p className="mx-auto mt-12 max-w-2xl text-center text-muted-foreground">
        We're based in San Carlos City and serve builders across the region.
        Reach out for pricing, technical specs, or to discuss your project.
      </p>
    </Section>
  )
}
