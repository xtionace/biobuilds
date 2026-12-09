import { Phone, Mail, MapPin } from "lucide-react"
import { Section } from "@/components/Section"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/ui/animated-section"
import { ContactForm } from "@/components/ContactForm"
import { CopyTextButton } from "@/components/CopyTextButton"

const SALES_EMAIL = "sales@biobuildsystems.com"

export function Contact() {
  return (
    <Section id="contact" variant="muted">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
        <AnimatedSection>
          <div>
            <Badge variant="secondary" className="mb-4">
              Get In Touch
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Let&apos;s Build Something Better
            </h2>
            <p className="mt-4 max-w-lg text-muted-foreground">
              Whether you&apos;re planning a build, sourcing natural materials,
              or exploring our training courses — we&apos;d love to hear from
              you.
            </p>
            <div className="mt-8">
              <Button asChild size="lg">
                <a href="#contact-form">Send Us a Message</a>
              </Button>
            </div>
          </div>
        </AnimatedSection>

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

              <div className="flex items-center gap-4 rounded-lg p-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Mail className="size-5 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">Email</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <p className="text-sm text-primary">{SALES_EMAIL}</p>
                    <CopyTextButton text={SALES_EMAIL} />
                  </div>
                </div>
              </div>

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

      <AnimatedSection delay={200}>
        <div className="mt-12">
          <ContactForm />
        </div>
      </AnimatedSection>
    </Section>
  )
}
