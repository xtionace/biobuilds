import { useState, useContext } from "react"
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
import type { Module, CourseLanguage } from "@/types/course"
import {
  getCourseBySlug,
  getModuleInCourse,
  getLessonInCourse,
  getNextLessonInCourse,
  getPrevLessonInCourse,
} from "@/data/courses"
import { useCourseProgress } from "@/hooks/useCourseProgress"
import { LessonRenderer } from "@/components/LessonRenderer"
import { ReadingProgress } from "@/components/ui/reading-progress"
import { TableOfContents } from "@/components/ui/table-of-contents"
import { AnimatedSection } from "@/components/ui/animated-section"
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
import { LanguageProvider } from "@/components/LanguageProvider"
import { LanguageSwitcher } from "@/components/LanguageSwitcher"
import { LanguageContext } from "@/lib/language-context"
import { t } from "@/data/i18n"

interface LessonListProps {
  module: Module
  currentLessonId: string
  isLessonComplete: (moduleId: string, lessonId: string) => boolean
  onNavigate: (lessonId: string) => void
  lang: CourseLanguage
}

function LessonList({
  module,
  currentLessonId,
  isLessonComplete,
  onNavigate,
  lang,
}: LessonListProps) {
  return (
    <div className="space-y-1">
      {module.lessons.map((l, index) => {
        const isCurrent = l.id === currentLessonId
        const isDone = isLessonComplete(module.id, l.id)
        const title = lang === "ceb" && l.title_ceb ? l.title_ceb : l.title
        return (
          <button
            key={l.id}
            onClick={() => onNavigate(l.id)}
            className={cn(
              "flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isCurrent
                ? "bg-primary/10 text-primary"
                : "text-foreground hover:bg-muted",
            )}
          >
            {isDone ? (
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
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
                {index + 1}. {title}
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

function LessonPageContent() {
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
  const isBuilding = courseSlug === "building"
  const langCtx = useContext(LanguageContext)
  const lang: CourseLanguage = langCtx?.language ?? "en"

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
        <h1 className="text-2xl font-bold">{t("lessonNotFound", lang)}</h1>
        <Button onClick={() => navigate("/learn")}>{t("backToCourses", lang)}</Button>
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

  const courseTitle = lang === "ceb" && course.title_ceb ? course.title_ceb : course.title
  const lessonTitle = lang === "ceb" && lesson.title_ceb ? lesson.title_ceb : lesson.title

  // Calculate word count for reading time estimate
  const wordCount = lesson.content.reduce((count, block) => {
    const text = block.text ?? ""
    const items = block.items ?? []
    return count + text.split(/\s+/).filter(Boolean).length + items.join(" ").split(/\s+/).filter(Boolean).length
  }, 0)
  const readingTime = Math.max(1, Math.ceil(wordCount / 200))

  // Look up prev/next lesson titles
  const prevLessonData = prevLesson
    ? getLessonInCourse(courseSlug, prevLesson.moduleId, prevLesson.lessonId)
    : null
  const nextLessonData = nextLesson
    ? getLessonInCourse(courseSlug, nextLesson.moduleId, nextLesson.lessonId)
    : null
  const prevLessonTitle = prevLessonData
    ? lang === "ceb" && prevLessonData.title_ceb ? prevLessonData.title_ceb : prevLessonData.title
    : ""
  const nextLessonTitle = nextLessonData
    ? lang === "ceb" && nextLessonData.title_ceb ? nextLessonData.title_ceb : nextLessonData.title
    : ""

  return (
    <>
      <ReadingProgress />

      {/* Breadcrumb */}
      <div className="border-b bg-muted/50 px-4 py-3 md:px-8">
        <div className="mx-auto flex max-w-6xl items-center gap-2 text-sm text-muted-foreground">
          <Link to="/learn" className="hover:text-foreground">
            {t("courses", lang)}
          </Link>
          <span>/</span>
          <Link
            to={`/learn/${courseSlug}`}
            className="hover:text-foreground"
          >
            {courseTitle}
          </Link>
          <span>/</span>
          <Link
            to={`/learn/${courseSlug}/module/${moduleId}`}
            className="hover:text-foreground"
          >
            {t("moduleLabel", lang)} {module.moduleNumber}
          </Link>
          <span>/</span>
          <span className="font-medium text-foreground">
            {t("lessonLabel", lang)} {currentIndex + 1}
          </span>
          {isBuilding && <LanguageSwitcher className="ml-auto" />}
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
                  {course.modules.map((m) => {
                    const mTitle = lang === "ceb" && m.title_ceb ? m.title_ceb : m.title
                    return (
                      <option key={m.id} value={m.id}>
                        M{m.moduleNumber}: {mTitle}
                      </option>
                    )
                  })}
                </select>
                <ChevronsUpDown className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              </div>
              <LessonList
                module={module}
                currentLessonId={lessonId}
                isLessonComplete={isLessonComplete}
                onNavigate={handleNavigateLesson}
                lang={lang}
              />

              {/* Table of Contents */}
              <div className="mt-6 border-t pt-4">
                <TableOfContents content={lesson.content} lang={lang} />
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <article className="min-w-0 flex-1">
            {/* Lesson header */}
            <div className="mb-8">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Badge variant="secondary">
                  {t("lessonLabel", lang)} {currentIndex + 1} {t("of", lang)} {module.lessons.length}
                </Badge>
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="size-4" />
                  {lesson.duration}
                </span>
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  ~{readingTime} min read
                </span>
                {isComplete && (
                  <Badge className="bg-primary/10 text-primary">
                    <Check className="mr-1 size-3" />
                    {t("completed", lang)}
                  </Badge>
                )}
              </div>
              <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                {lessonTitle}
              </h1>
            </div>

            {/* Lesson content */}
            <AnimatedSection>
              <LessonRenderer content={lesson.content} />
            </AnimatedSection>

            <Separator className="my-8" />

            {/* Mark complete */}
            <div className="mb-8 flex justify-end">
              <Button
                onClick={handleMarkComplete}
                disabled={isComplete}
                variant={isComplete ? "outline" : "default"}
              >
                {isComplete ? (
                  <>
                    <Check className="mr-2 size-4" />
                    {t("completed", lang)}
                  </>
                ) : (
                  t("markAsComplete", lang)
                )}
              </Button>
            </div>

            {/* Prev / Next navigation cards */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch sm:justify-between">
              {prevLesson ? (
                <button
                  onClick={() =>
                    navigate(
                      `/learn/${courseSlug}/module/${prevLesson.moduleId}/lesson/${prevLesson.lessonId}`,
                    )
                  }
                  className="flex flex-1 items-center gap-3 rounded-lg border p-4 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <ArrowLeft className="size-5 shrink-0 text-muted-foreground" />
                  <div className="min-w-0">
                    <div className="text-xs text-muted-foreground">{t("previous", lang)}</div>
                    <div className="truncate text-sm font-medium">{prevLessonTitle}</div>
                  </div>
                </button>
              ) : (
                <div />
              )}
              {nextLesson ? (
                <button
                  onClick={() =>
                    navigate(
                      `/learn/${courseSlug}/module/${nextLesson.moduleId}/lesson/${nextLesson.lessonId}`,
                    )
                  }
                  className="flex flex-1 items-center justify-end gap-3 rounded-lg border p-4 text-right transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs text-muted-foreground">{t("next", lang)}</div>
                    <div className="truncate text-sm font-medium">{nextLessonTitle}</div>
                  </div>
                  <ArrowRight className="size-5 shrink-0 text-muted-foreground" />
                </button>
              ) : (
                <div />
              )}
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
            {t("lessonsLabel", lang)}
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72">
          <SheetHeader>
            <SheetTitle>{t("moduleLabel", lang)} {module.moduleNumber} {t("lessonsLabel", lang)}</SheetTitle>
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
              {course.modules.map((m) => {
                const mTitle = lang === "ceb" && m.title_ceb ? m.title_ceb : m.title
                return (
                  <option key={m.id} value={m.id}>
                    M{m.moduleNumber}: {mTitle}
                  </option>
                )
              })}
            </select>
            <ChevronsUpDown className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          </div>
          <div className="mt-4">
            <LessonList
              module={module}
              currentLessonId={lessonId}
              isLessonComplete={isLessonComplete}
              onNavigate={handleNavigateLesson}
              lang={lang}
            />
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}

export function LessonPage() {
  const { courseSlug } = useParams<{ courseSlug: string }>()

  if (courseSlug === "building") {
    return (
      <LanguageProvider courseSlug="building">
        <LessonPageContent />
      </LanguageProvider>
    )
  }

  return <LessonPageContent />
}
