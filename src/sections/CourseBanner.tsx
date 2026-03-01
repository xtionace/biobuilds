import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/ui/animated-section"

export function CourseBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-section-dark via-section-dark to-section-dark px-4 py-12 md:px-8 md:py-16">
      {/* Gradient mesh blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 size-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/4 size-96 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <AnimatedSection>
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-6 text-center md:flex-row md:text-left">
          <div className="flex-1">
            <p className="mb-1 text-sm font-semibold uppercase tracking-wider text-primary">
              Free Courses
            </p>
            <h2 className="text-2xl font-bold text-section-dark-foreground md:text-3xl">
              Learn to Design &amp; Build with Natural Materials
            </h2>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Two self-paced courses — hands-on construction with bamboo &amp;
              ecocrete, or 3D design using SketchUp, Blender, and FreeCAD.
            </p>
          </div>

          {/* Illustration placeholder */}
          <div className="hidden shrink-0 items-center justify-center rounded-2xl border border-border/20 bg-muted/10 md:flex md:size-48">
            <span className="text-sm text-muted-foreground/40">Course illustration</span>
          </div>

          <Button size="lg" asChild className="shrink-0">
            <Link to="/learn">
              Browse Courses
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </AnimatedSection>
    </section>
  )
}
