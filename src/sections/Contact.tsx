import { Mail, MapPin } from "lucide-react"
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
              Project estimate
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Get a Project Estimate
            </h2>
            <p className="mt-4 max-w-lg text-muted-foreground">
              Tell us about the site, whether you want preformed fiber blocks
              or cast-in-place fiber walls, and the roof you have in mind.
              We&apos;ll follow up from San Carlos City.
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
