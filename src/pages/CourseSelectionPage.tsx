import { usePageTitle } from "@/hooks/usePageTitle"
import { Section } from "@/components/Section"
import { CourseCard } from "@/components/CourseCard"
import { Badge } from "@/components/ui/badge"
import { courses } from "@/data/courses"

export function CourseSelectionPage() {
  usePageTitle("Courses", "Free self-paced courses on sustainable building with bamboo, ecocrete, and 3D design tools like SketchUp, Blender, and FreeCAD.")

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[40vh] items-center justify-center bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-700 text-white">
        <div
          className="absolute inset-0 z-[1] opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 0.8px, transparent 0.8px)",
            backgroundSize: "4px 4px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center md:px-8">
          <Badge
            variant="secondary"
            className="mb-6 bg-white/10 text-white hover:bg-white/20"
          >
            Free Courses · Self-Paced
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            Learn Sustainable Building
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-300">
            Two focused courses — one on building science, one on digital design
            — so you can learn what matters most to you.
          </p>
        </div>
      </section>

      {/* Course Cards */}
      <Section>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </Section>
    </>
  )
}
