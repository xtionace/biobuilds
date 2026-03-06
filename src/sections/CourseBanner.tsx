import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/ui/animated-section"

export function CourseBanner() {
  return (
    <section
      aria-labelledby="course-banner-heading"
      className="relative overflow-hidden bg-section-dark px-4 py-12 md:px-8 md:py-16"
    >
      {/* Gradient mesh blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 size-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/4 size-72 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <AnimatedSection>
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-8 text-center md:flex-row md:items-center md:text-left">
          <div className="flex-1">
            <p className="mb-1 text-sm font-semibold uppercase tracking-wider text-primary">
              Free Courses
            </p>
            <h2
              id="course-banner-heading"
              className="text-2xl font-bold text-section-dark-foreground md:text-3xl"
            >
              Learn to Design & Build with Natural Materials
            </h2>
            <p className="mt-2 max-w-xl text-section-dark-foreground/70">
              Two self-paced courses — hands-on construction with bamboo &
              ecocrete, or 3D design using SketchUp, Blender, and FreeCAD.
            </p>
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
