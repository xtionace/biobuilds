import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function CourseHero() {
  const navigate = useNavigate()

  return (
    <section
      id="course-hero"
      className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-700 text-white"
    >
      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 z-[1] opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle, white 0.8px, transparent 0.8px)",
          backgroundSize: "4px 4px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center md:px-8">
        <Badge
          variant="secondary"
          className="mb-6 bg-white/10 text-white hover:bg-white/20"
        >
          Free Courses · Self-Paced · No Prerequisites
        </Badge>

        <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
          Learn to Design &amp; Build with Natural Materials
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-300 md:text-xl">
          Two free courses — learn hands-on construction with bamboo &amp;
          ecocrete, or master 3D design for natural building using SketchUp,
          Blender, and FreeCAD.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button
            size="lg"
            onClick={() => navigate("/learn")}
          >
            Browse Courses
          </Button>
          <Button
            variant="outline"
            size="lg"
            asChild
            className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
          >
            <a href="#curriculum">View Curriculum</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
