import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { modules } from "@/data/course"
import { useCourseProgress } from "@/hooks/useCourseProgress"

export function CourseHero() {
  const navigate = useNavigate()
  const { progress, isLessonComplete } = useCourseProgress()

  const hasStarted = progress.completedLessons.length > 0

  const getNextIncompleteLesson = () => {
    for (const module of modules) {
      for (const lesson of module.lessons) {
        if (!isLessonComplete(module.id, lesson.id)) {
          return { moduleId: module.id, lessonId: lesson.id }
        }
      }
    }
    return null
  }

  const nextLesson = hasStarted ? getNextIncompleteLesson() : null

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
          Free Course · Self-Paced · No Prerequisites
        </Badge>

        <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
          Digital Design for Sustainable Building
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-300 md:text-xl">
          Learn to digitally design bamboo structures and cast-in-place
          ricecrete forms using free 3D tools — SketchUp, Blender, and FreeCAD.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          {nextLesson ? (
            <Button
              size="lg"
              onClick={() =>
                navigate(
                  `/learn/module/${nextLesson.moduleId}/lesson/${nextLesson.lessonId}`,
                )
              }
            >
              Continue Learning
            </Button>
          ) : (
            <Button
              size="lg"
              onClick={() =>
                navigate("/learn/module/module-1/lesson/lesson-1")
              }
            >
              Start Course
            </Button>
          )}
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
