import { useContext } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import { usePageTitle } from "@/hooks/usePageTitle"
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Clock, ChevronsUpDown } from "lucide-react"
import { getModuleInCourse, getCourseBySlug } from "@/data/courses"
import { useCourseProgress } from "@/hooks/useCourseProgress"
import { Section } from "@/components/Section"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { AnimatedSection } from "@/components/ui/animated-section"
import { LanguageProvider } from "@/components/LanguageProvider"
import { LanguageSwitcher } from "@/components/LanguageSwitcher"
import { LanguageContext } from "@/lib/language-context"
import { getDifficulty } from "@/lib/utils"
import { t } from "@/data/i18n"
import type { CourseLanguage } from "@/types/course"

function ModuleOverviewContent() {
  const { courseSlug, moduleId } = useParams<{
    courseSlug: string
    moduleId: string
  }>()
  const navigate = useNavigate()
  const { isLessonComplete, getModuleProgress } = useCourseProgress(
    courseSlug ?? "",
  )
  const isBuilding = courseSlug === "building"
  const langCtx = useContext(LanguageContext)
  const lang: CourseLanguage = langCtx?.language ?? "en"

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
          <h1 className="text-2xl font-bold">{t("moduleNotFound", lang)}</h1>
          <Button onClick={() => navigate("/learn")} className="mt-4">
            {t("backToCourses", lang)}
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

  const courseTitle = lang === "ceb" && course.title_ceb ? course.title_ceb : course.title
  const moduleTitle = lang === "ceb" && module.title_ceb ? module.title_ceb : module.title
  const moduleDesc = lang === "ceb" && module.description_ceb ? module.description_ceb : module.description

  return (
    <>
      {/* Breadcrumb */}
      <div className="border-b bg-muted/50 px-4 py-3 md:px-8">
        <div className="mx-auto flex max-w-4xl items-center gap-2 text-sm text-muted-foreground">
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
          <span className="font-medium text-foreground">
            {t("moduleLabel", lang)} {module.moduleNumber}
          </span>
          {isBuilding && <LanguageSwitcher className="ml-auto" />}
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
            {t("backTo", lang)} {courseTitle}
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
              {course.modules.map((m) => {
                const mTitle = lang === "ceb" && m.title_ceb ? m.title_ceb : m.title
                return (
                  <option key={m.id} value={m.id}>
                    {t("moduleLabel", lang)} {m.moduleNumber}: {mTitle}
                  </option>
                )
              })}
            </select>
            <ChevronsUpDown className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>

        {/* Module hero placeholder */}
        <div className="mb-8 flex aspect-[3/1] items-center justify-center rounded-xl bg-muted/60">
          <Icon className="size-16 text-muted-foreground/20" />
        </div>

        {/* Module Header */}
        <div className="mb-10 flex items-start gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
            <Icon className="size-6 text-primary" />
          </div>
          <div className="flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{t("moduleLabel", lang)} {module.moduleNumber}</Badge>
              <Badge variant="secondary">{getDifficulty(module.difficulty, lang)}</Badge>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">{moduleTitle}</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              {moduleDesc}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="size-4" />
                {module.duration}
              </span>
              <span>{module.lessons.length} {t("lessons", lang)}</span>
              {progress > 0 && <span>{progress}% {t("complete", lang)}</span>}
            </div>
          </div>
        </div>

        {/* Progress bar */}
        {progress > 0 && (
          <div className="mb-10">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {Math.round((progress / 100) * module.lessons.length)} {t("of", lang)} {module.lessons.length} {t("lessonsComplete", lang)}
              </span>
              <span className="font-medium">{progress}%</span>
            </div>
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
          <h2 className="mb-4 text-xl font-semibold">{t("lessonsLabel", lang)}</h2>
          <div className="space-y-3">
            {module.lessons.map((lesson, index) => {
              const isComplete = isLessonComplete(module.id, lesson.id)
              const lessonTitle = lang === "ceb" && lesson.title_ceb ? lesson.title_ceb : lesson.title
              const previewBlock = lesson.content.find((b) => b.type === "paragraph")
              const previewText = previewBlock
                ? (lang === "ceb" && previewBlock.text_ceb ? previewBlock.text_ceb : previewBlock.text)?.slice(0, 100)
                : null
              return (
                <AnimatedSection key={lesson.id} delay={index * 75}>
                  <Card
                    className="cursor-pointer transition-colors hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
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
                          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                        ) : (
                          <Circle className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
                        )}
                        <div className="flex-1">
                          <CardTitle className="text-base">
                            {index + 1}. {lessonTitle}
                          </CardTitle>
                          {previewText && (
                            <p className="mt-1 truncate text-xs text-muted-foreground">
                              {previewText}{previewText.length >= 100 ? "..." : ""}
                            </p>
                          )}
                          <CardDescription className="mt-1 flex items-center gap-1">
                            <Clock className="size-3" />
                            {lesson.duration}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                </AnimatedSection>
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
              <span className="hidden sm:inline">{t("moduleLabel", lang)} {prevModule.moduleNumber}:</span>{" "}
              {lang === "ceb" && prevModule.title_ceb ? prevModule.title_ceb : prevModule.title}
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
              <span className="hidden sm:inline">{t("moduleLabel", lang)} {nextModule.moduleNumber}:</span>{" "}
              {lang === "ceb" && nextModule.title_ceb ? nextModule.title_ceb : nextModule.title}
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

export function ModuleOverviewPage() {
  const { courseSlug } = useParams<{ courseSlug: string }>()

  if (courseSlug === "building") {
    return (
      <LanguageProvider courseSlug="building">
        <ModuleOverviewContent />
      </LanguageProvider>
    )
  }

  return <ModuleOverviewContent />
}
