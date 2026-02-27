import { useState } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import { usePageTitle } from "@/hooks/usePageTitle"
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  ChevronsUpDown,
  List,
} from "lucide-react"
import type { Module } from "@/types/course"
import {
  getCourseBySlug,
  getModuleInCourse,
  getLessonInCourse,
  getNextLessonInCourse,
  getPrevLessonInCourse,
} from "@/data/courses"
import { useCourseProgress } from "@/hooks/useCourseProgress"
import { LessonRenderer } from "@/components/LessonRenderer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

interface LessonListProps {
  module: Module
  currentLessonId: string
  isLessonComplete: (moduleId: string, lessonId: string) => boolean
  onNavigate: (lessonId: string) => void
}

function LessonList({
  module,
  currentLessonId,
  isLessonComplete,
  onNavigate,
}: LessonListProps) {
  return (
    <div className="space-y-1">
      {module.lessons.map((l, index) => {
        const isCurrent = l.id === currentLessonId
        const isDone = isLessonComplete(module.id, l.id)
        return (
          <button
            key={l.id}
            onClick={() => onNavigate(l.id)}
            className={cn(
              "flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
              isCurrent
                ? "bg-primary/10 text-primary"
                : "text-foreground hover:bg-muted",
            )}
          >
            {isDone ? (
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-600" />
            ) : (
              <Circle
                className={cn(
                  "mt-0.5 size-4 shrink-0",
                  isCurrent ? "text-primary" : "text-muted-foreground",
                )}
              />
            )}
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium leading-snug">
                {index + 1}. {l.title}
              </div>
              <div className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="size-3" />
                {l.duration}
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )
}

export function LessonPage() {
  const { courseSlug, moduleId, lessonId } = useParams<{
    courseSlug: string
    moduleId: string
    lessonId: string
  }>()
  const navigate = useNavigate()
  const { isLessonComplete, markLessonComplete } = useCourseProgress(
    courseSlug ?? "",
  )
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const course = courseSlug ? getCourseBySlug(courseSlug) : undefined
  const module =
    courseSlug && moduleId
      ? getModuleInCourse(courseSlug, moduleId)
      : undefined
  const lesson =
    courseSlug && moduleId && lessonId
      ? getLessonInCourse(courseSlug, moduleId, lessonId)
      : undefined
  usePageTitle(lesson?.title, lesson && module ? `Lesson: ${lesson.title} — Module ${module.moduleNumber}: ${module.title}` : undefined)
  const nextLesson =
    courseSlug && moduleId && lessonId
      ? getNextLessonInCourse(courseSlug, moduleId, lessonId)
      : null
  const prevLesson =
    courseSlug && moduleId && lessonId
      ? getPrevLessonInCourse(courseSlug, moduleId, lessonId)
      : null

  if (!course || !module || !lesson || !courseSlug || !moduleId || !lessonId) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 p-8">
        <h1 className="text-2xl font-bold">Lesson not found</h1>
        <Button onClick={() => navigate("/learn")}>Back to Courses</Button>
      </div>
    )
  }

  const isComplete = isLessonComplete(moduleId, lessonId)
  const currentIndex = module.lessons.findIndex((l) => l.id === lessonId)

  const handleMarkComplete = () => {
    markLessonComplete(moduleId, lessonId)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleNavigateLesson = (targetLessonId: string) => {
    navigate(`/learn/${courseSlug}/module/${moduleId}/lesson/${targetLessonId}`)
    setSidebarOpen(false)
  }

  return (
    <>
      {/* Breadcrumb */}
      <div className="border-b bg-muted/50 px-4 py-3 md:px-8">
        <div className="mx-auto flex max-w-6xl items-center gap-2 text-sm text-muted-foreground">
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
          <Link
            to={`/learn/${courseSlug}/module/${moduleId}`}
            className="hover:text-foreground"
          >
            Module {module.moduleNumber}
          </Link>
          <span>/</span>
          <span className="font-medium text-foreground">
            Lesson {currentIndex + 1}
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-8 md:px-8">
        <div className="flex gap-10">
          {/* Desktop Sidebar */}
          <aside className="hidden w-60 shrink-0 lg:block">
            <div className="sticky top-24">
              {/* Module quick-jump */}
              <div className="relative mb-4">
                <select
                  value={moduleId}
                  onChange={(e) => {
                    const targetMod = course.modules.find(
                      (m) => m.id === e.target.value,
                    )
                    if (targetMod && targetMod.lessons.length > 0) {
                      navigate(
                        `/learn/${courseSlug}/module/${targetMod.id}/lesson/${targetMod.lessons[0].id}`,
                      )
                    }
                  }}
                  className="w-full appearance-none rounded-md border bg-background py-1.5 pl-3 pr-8 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary"
                  aria-label="Jump to module"
                >
                  {course.modules.map((m) => (
                    <option key={m.id} value={m.id}>
                      M{m.moduleNumber}: {m.title}
                    </option>
                  ))}
                </select>
                <ChevronsUpDown className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              </div>
              <LessonList
                module={module}
                currentLessonId={lessonId}
                isLessonComplete={isLessonComplete}
                onNavigate={handleNavigateLesson}
              />
            </div>
          </aside>

          {/* Main Content */}
          <article className="min-w-0 flex-1">
            {/* Lesson header */}
            <div className="mb-8">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Badge variant="secondary">
                  Lesson {currentIndex + 1} of {module.lessons.length}
                </Badge>
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="size-4" />
                  {lesson.duration}
                </span>
                {isComplete && (
                  <Badge className="bg-green-100 text-green-800">
                    <Check className="mr-1 size-3" />
                    Completed
                  </Badge>
                )}
              </div>
              <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                {lesson.title}
              </h1>
            </div>

            {/* Lesson content */}
            <LessonRenderer content={lesson.content} />

            <Separator className="my-8" />

            {/* Actions */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-2">
                {prevLesson && (
                  <Button
                    variant="outline"
                    onClick={() =>
                      navigate(
                        `/learn/${courseSlug}/module/${prevLesson.moduleId}/lesson/${prevLesson.lessonId}`,
                      )
                    }
                  >
                    <ArrowLeft className="mr-2 size-4" />
                    Previous
                  </Button>
                )}
                {nextLesson && (
                  <Button
                    variant="outline"
                    onClick={() =>
                      navigate(
                        `/learn/${courseSlug}/module/${nextLesson.moduleId}/lesson/${nextLesson.lessonId}`,
                      )
                    }
                  >
                    Next
                    <ArrowRight className="ml-2 size-4" />
                  </Button>
                )}
              </div>

              <Button
                onClick={handleMarkComplete}
                disabled={isComplete}
                variant={isComplete ? "outline" : "default"}
              >
                {isComplete ? (
                  <>
                    <Check className="mr-2 size-4" />
                    Completed
                  </>
                ) : (
                  "Mark as Complete"
                )}
              </Button>
            </div>
          </article>
        </div>
      </div>

      {/* Mobile lesson list button */}
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetTrigger asChild>
          <Button
            size="sm"
            variant="outline"
            className="fixed bottom-6 right-4 z-40 shadow-lg lg:hidden"
          >
            <List className="mr-2 size-4" />
            Lessons
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72">
          <SheetHeader>
            <SheetTitle>Module {module.moduleNumber} Lessons</SheetTitle>
          </SheetHeader>
          {/* Mobile module quick-jump */}
          <div className="relative mt-4">
            <select
              value={moduleId}
              onChange={(e) => {
                const targetMod = course.modules.find(
                  (m) => m.id === e.target.value,
                )
                if (targetMod && targetMod.lessons.length > 0) {
                  navigate(
                    `/learn/${courseSlug}/module/${targetMod.id}/lesson/${targetMod.lessons[0].id}`,
                  )
                  setSidebarOpen(false)
                }
              }}
              className="w-full appearance-none rounded-md border bg-background py-1.5 pl-3 pr-8 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="Jump to module"
            >
              {course.modules.map((m) => (
                <option key={m.id} value={m.id}>
                  M{m.moduleNumber}: {m.title}
                </option>
              ))}
            </select>
            <ChevronsUpDown className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          </div>
          <div className="mt-4">
            <LessonList
              module={module}
              currentLessonId={lessonId}
              isLessonComplete={isLessonComplete}
              onNavigate={handleNavigateLesson}
            />
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
