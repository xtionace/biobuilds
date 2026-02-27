import { useParams, useNavigate, Link } from "react-router-dom"
import { usePageTitle } from "@/hooks/usePageTitle"
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Clock, ChevronsUpDown } from "lucide-react"
import { getModuleInCourse, getCourseBySlug } from "@/data/courses"
import { useCourseProgress } from "@/hooks/useCourseProgress"
import { Section } from "@/components/Section"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

export function ModuleOverviewPage() {
  const { courseSlug, moduleId } = useParams<{
    courseSlug: string
    moduleId: string
  }>()
  const navigate = useNavigate()
  const { isLessonComplete, getModuleProgress } = useCourseProgress(
    courseSlug ?? "",
  )

  const course = courseSlug ? getCourseBySlug(courseSlug) : undefined
  const module =
    courseSlug && moduleId
      ? getModuleInCourse(courseSlug, moduleId)
      : undefined
  usePageTitle(
    module ? `Module ${module.moduleNumber}: ${module.title}` : undefined,
    module?.description,
  )

  if (!course || !module) {
    return (
      <Section>
        <div className="py-16 text-center">
          <h1 className="text-2xl font-bold">Module not found</h1>
          <Button onClick={() => navigate("/learn")} className="mt-4">
            Back to Courses
          </Button>
        </div>
      </Section>
    )
  }

  const progress = getModuleProgress(module.id, module.lessons.length)
  const Icon = module.icon
  const moduleIndex = course.modules.findIndex((m) => m.id === module.id)
  const prevModule = moduleIndex > 0 ? course.modules[moduleIndex - 1] : null
  const nextModule =
    moduleIndex < course.modules.length - 1
      ? course.modules[moduleIndex + 1]
      : null

  return (
    <>
      {/* Breadcrumb */}
      <div className="border-b bg-muted/50 px-4 py-3 md:px-8">
        <div className="mx-auto flex max-w-4xl items-center gap-2 text-sm text-muted-foreground">
          <Link to="/learn" className="hover:text-foreground">
            Courses
          </Link>
          <span>/</span>
          <Link
            to={`/learn/${courseSlug}`}
            className="hover:text-foreground"
          >
            {course.title}
          </Link>
          <span>/</span>
          <span className="font-medium text-foreground">
            Module {module.moduleNumber}
          </span>
        </div>
      </div>

      <Section>
        {/* Navigation row */}
        <div className="mb-6 flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(`/learn/${courseSlug}`)}
          >
            <ArrowLeft className="mr-2 size-4" />
            Back to {course.title}
          </Button>

          {/* Module quick-jump */}
          <div className="relative">
            <select
              value={module.id}
              onChange={(e) =>
                navigate(`/learn/${courseSlug}/module/${e.target.value}`)
              }
              className="appearance-none rounded-md border bg-background py-1.5 pl-3 pr-8 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="Jump to module"
            >
              {course.modules.map((m) => (
                <option key={m.id} value={m.id}>
                  Module {m.moduleNumber}: {m.title}
                </option>
              ))}
            </select>
            <ChevronsUpDown className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>

        {/* Module Header */}
        <div className="mb-10 flex items-start gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
            <Icon className="size-6 text-primary" />
          </div>
          <div className="flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Module {module.moduleNumber}</Badge>
              <Badge variant="secondary">{module.difficulty}</Badge>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">{module.title}</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              {module.description}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="size-4" />
                {module.duration}
              </span>
              <span>{module.lessons.length} lessons</span>
              {progress > 0 && <span>{progress}% complete</span>}
            </div>
          </div>
        </div>

        {/* Progress bar */}
        {progress > 0 && (
          <div className="mb-10">
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Lesson List */}
        <div>
          <h2 className="mb-4 text-xl font-semibold">Lessons</h2>
          <div className="space-y-3">
            {module.lessons.map((lesson, index) => {
              const isComplete = isLessonComplete(module.id, lesson.id)
              return (
                <Card
                  key={lesson.id}
                  className="cursor-pointer transition-colors hover:border-primary/50"
                  onClick={() =>
                    navigate(
                      `/learn/${courseSlug}/module/${module.id}/lesson/${lesson.id}`,
                    )
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault()
                      navigate(
                        `/learn/${courseSlug}/module/${module.id}/lesson/${lesson.id}`,
                      )
                    }
                  }}
                >
                  <CardHeader className="py-4">
                    <div className="flex items-start gap-4">
                      {isComplete ? (
                        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-green-600" />
                      ) : (
                        <Circle className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
                      )}
                      <div className="flex-1">
                        <CardTitle className="text-base">
                          {index + 1}. {lesson.title}
                        </CardTitle>
                        <CardDescription className="mt-1 flex items-center gap-1">
                          <Clock className="size-3" />
                          {lesson.duration}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Prev / Next module navigation */}
        <div className="mt-10 flex items-center justify-between border-t pt-6">
          {prevModule ? (
            <Button
              variant="outline"
              onClick={() =>
                navigate(`/learn/${courseSlug}/module/${prevModule.id}`)
              }
            >
              <ArrowLeft className="mr-2 size-4" />
              <span className="hidden sm:inline">Module {prevModule.moduleNumber}:</span>{" "}
              {prevModule.title}
            </Button>
          ) : (
            <div />
          )}
          {nextModule ? (
            <Button
              variant="outline"
              onClick={() =>
                navigate(`/learn/${courseSlug}/module/${nextModule.id}`)
              }
            >
              <span className="hidden sm:inline">Module {nextModule.moduleNumber}:</span>{" "}
              {nextModule.title}
              <ArrowRight className="ml-2 size-4" />
            </Button>
          ) : (
            <div />
          )}
        </div>
      </Section>
    </>
  )
}
