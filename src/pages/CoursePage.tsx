import { useContext } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import { usePageTitle } from "@/hooks/usePageTitle"
import { getCourseBySlug } from "@/data/courses"
import { useCourseProgress } from "@/hooks/useCourseProgress"
import { Section } from "@/components/Section"
import { CourseModuleCard } from "@/components/CourseModuleCard"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, BookOpen, Clock } from "lucide-react"
import { LanguageProvider } from "@/components/LanguageProvider"
import { LanguageDialog } from "@/components/LanguageDialog"
import { LanguageSwitcher } from "@/components/LanguageSwitcher"
import { LanguageContext } from "@/lib/language-context"
import { t } from "@/data/i18n"
import type { CourseLanguage } from "@/types/course"

function getDifficulty(difficulty: string, lang: CourseLanguage): string {
  const map: Record<string, string> = {
    Beginner: t("beginner", lang),
    Intermediate: t("intermediate", lang),
    Advanced: t("advanced", lang),
    "All Levels": t("allLevels", lang),
  }
  return map[difficulty] ?? difficulty
}

function CoursePageContent() {
  const { courseSlug } = useParams<{ courseSlug: string }>()
  const navigate = useNavigate()
  const course = courseSlug ? getCourseBySlug(courseSlug) : undefined
  const { getModuleProgress } = useCourseProgress(courseSlug ?? "")
  const isBuilding = courseSlug === "building"

  // Use context directly (safe — always called, returns null outside provider)
  const langCtx = useContext(LanguageContext)
  const lang: CourseLanguage = langCtx?.language ?? "en"

  usePageTitle(course?.title, course?.description)

  if (!course) {
    return (
      <Section>
        <div className="py-16 text-center">
          <h1 className="text-2xl font-bold">{t("courseNotFound", lang)}</h1>
          <Button onClick={() => navigate("/learn")} className="mt-4">
            {t("browseCourses", lang)}
          </Button>
        </div>
      </Section>
    )
  }

  const Icon = course.icon
  const totalLessons = course.modules.reduce(
    (sum, m) => sum + m.lessons.length,
    0,
  )

  const courseTitle = lang === "ceb" && course.title_ceb ? course.title_ceb : course.title
  const courseDescription = lang === "ceb" && course.description_ceb ? course.description_ceb : course.description

  return (
    <>
      {isBuilding && <LanguageDialog />}

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-700 px-4 py-16 text-white md:px-8 md:py-20">
        <div
          className="absolute inset-0 z-[1] opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 0.8px, transparent 0.8px)",
            backgroundSize: "4px 4px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-4xl">
          {/* Breadcrumb */}
          <div className="mb-6 flex items-center gap-2 text-sm text-neutral-400">
            <Link to="/learn" className="hover:text-white">
              {t("courses", lang)}
            </Link>
            <span>/</span>
            <span className="text-white">{courseTitle}</span>
            {isBuilding && (
              <LanguageSwitcher className="ml-auto [&_button]:text-neutral-300 [&_button]:border-neutral-600 [&_div]:border-neutral-600 [&_.size-4]:text-neutral-400" />
            )}
          </div>

          <div className="flex items-start gap-4">
            <div className="hidden size-14 items-center justify-center rounded-xl bg-white/10 sm:flex">
              <Icon className="size-7 text-white" />
            </div>
            <div>
              <Badge
                variant="secondary"
                className="mb-3 bg-white/10 text-white hover:bg-white/20"
              >
                {t("freeCourse", lang)} · {getDifficulty(course.level, lang)} · {t("selfPaced", lang)}
              </Badge>
              <h1 className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
                {courseTitle}
              </h1>
              <p className="mt-3 max-w-2xl text-lg text-neutral-300">
                {courseDescription}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-neutral-400">
                <span className="flex items-center gap-1">
                  <BookOpen className="size-4" />
                  {course.modules.length} {t("modules", lang)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="size-4" />
                  ~{course.estimatedHours} {t("hours", lang)}
                </span>
                <span>{totalLessons} {t("lessons", lang)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Module list */}
      <Section>
        <div className="mb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/learn")}
          >
            <ArrowLeft className="mr-2 size-4" />
            {t("allCourses", lang)}
          </Button>
        </div>

        <h2 className="mb-6 text-2xl font-bold tracking-tight">
          {t("courseCurriculum", lang)}
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {course.modules.map((mod) => (
            <CourseModuleCard
              key={mod.id}
              moduleNumber={mod.moduleNumber}
              title={lang === "ceb" && mod.title_ceb ? mod.title_ceb : mod.title}
              description={lang === "ceb" && mod.description_ceb ? mod.description_ceb : mod.description}
              topics={lang === "ceb" && mod.topics_ceb ? mod.topics_ceb : mod.topics}
              duration={mod.duration}
              difficulty={mod.difficulty}
              icon={mod.icon}
              completionPercentage={getModuleProgress(
                mod.id,
                mod.lessons.length,
              )}
              onNavigate={() =>
                navigate(`/learn/${course.slug}/module/${mod.id}`)
              }
            />
          ))}
        </div>

        {/* Cross-promotion */}
        <div className="mt-12 rounded-lg border bg-muted/50 p-6 text-center">
          <p className="text-sm text-muted-foreground">
            {t("lookingFor", lang)}{" "}
            {course.slug === "building"
              ? t("digitalDesignSkills", lang)
              : t("buildingScienceFundamentals", lang)}
            ?
          </p>
          <Button variant="outline" size="sm" asChild className="mt-2">
            <Link
              to={`/learn/${course.slug === "building" ? "design" : "building"}`}
            >
              {t("browse", lang)}{" "}
              {course.slug === "building"
                ? "3D Design for Natural Building"
                : "Building with Bamboo & Ecocrete"}
            </Link>
          </Button>
        </div>
      </Section>
    </>
  )
}

export function CoursePage() {
  const { courseSlug } = useParams<{ courseSlug: string }>()

  if (courseSlug === "building") {
    return (
      <LanguageProvider courseSlug="building">
        <CoursePageContent />
      </LanguageProvider>
    )
  }

  return <CoursePageContent />
}
