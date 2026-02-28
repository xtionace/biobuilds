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

      {/* Block 2 — Contact Info Cards */}
      <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3">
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
      </div>
    </Section>
  )
}
