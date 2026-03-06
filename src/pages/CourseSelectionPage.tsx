import { usePageTitle } from "@/hooks/usePageTitle"
import { Section } from "@/components/Section"
import { CourseCard } from "@/components/CourseCard"
import { Badge } from "@/components/ui/badge"
import { AnimatedSection } from "@/components/ui/animated-section"
import { courses } from "@/data/courses"
import { ChevronDown, DollarSign, Clock, MapPin } from "lucide-react"

export function CourseSelectionPage() {
  usePageTitle("Courses", "Free self-paced courses on sustainable building with bamboo, ecocrete, and 3D design tools like SketchUp, Blender, and FreeCAD.")

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[40vh] items-center justify-center bg-section-dark py-16 text-section-dark-foreground md:py-20">
        <div
          className="absolute inset-0 z-[1] opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle, currentColor 0.8px, transparent 0.8px)",
            backgroundSize: "4px 4px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center md:px-8">
          <Badge
            variant="secondary"
            className="mb-6 bg-section-dark-foreground/10 text-section-dark-foreground hover:bg-section-dark-foreground/20"
          >
            Free Courses · Self-Paced
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            Learn Sustainable Building
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-section-dark-foreground/70">
            Two focused courses — one on building science, one on digital design
            — so you can learn what matters most to you.
          </p>

          {/* Course stats */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-section-dark-foreground/50">
            <span>2 courses</span>
            <span className="text-section-dark-foreground/30">·</span>
            <span>12 modules</span>
            <span className="text-section-dark-foreground/30">·</span>
            <span>65+ lessons</span>
            <span className="text-section-dark-foreground/30">·</span>
            <span className="font-semibold text-primary">100% free</span>
          </div>

          {/* Scroll indicator */}
          <div className="mt-8 animate-bounce motion-reduce:animate-none">
            <ChevronDown className="mx-auto size-6 text-section-dark-foreground/50" />
          </div>
        </div>
      </section>

      {/* Course Cards */}
      <Section>
        <h2 className="sr-only">Available Courses</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {courses.map((course, i) => (
            <AnimatedSection key={course.id} delay={i * 150}>
              <CourseCard course={course} />
            </AnimatedSection>
          ))}
        </div>

        {/* Why learn with us? */}
        <AnimatedSection delay={300}>
          <div className="mt-16">
            <h2 className="mb-8 text-center text-2xl font-bold tracking-tight">Why Learn With Us?</h2>
          <div className="grid grid-cols-1 gap-6 text-center sm:grid-cols-3">
            <div className="flex flex-col items-center gap-2">
              <div className="flex size-12 items-center justify-center rounded-full bg-primary/10">
                <DollarSign className="size-6 text-primary" />
              </div>
              <h3 className="font-semibold">100% Free</h3>
              <p className="text-sm text-muted-foreground">
                No fees, no subscriptions, no paywalls.
              </p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="flex size-12 items-center justify-center rounded-full bg-primary/10">
                <Clock className="size-6 text-primary" />
              </div>
              <h3 className="font-semibold">Self-Paced</h3>
              <p className="text-sm text-muted-foreground">
                Learn on your own schedule, at your own speed.
              </p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="flex size-12 items-center justify-center rounded-full bg-primary/10">
                <MapPin className="size-6 text-primary" />
              </div>
              <h3 className="font-semibold">Philippine-Focused</h3>
              <p className="text-sm text-muted-foreground">
                Local materials, climate, and building practices.
              </p>
            </div>
          </div>
          </div>
        </AnimatedSection>
      </Section>
    </>
  )
}
