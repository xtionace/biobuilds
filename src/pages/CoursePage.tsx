import { useContext } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import { usePageTitle } from "@/hooks/usePageTitle"
import { useCourseProgress } from "@/hooks/useCourseProgress"
import { Section } from "@/components/Section"
import { CourseModuleCard } from "@/components/CourseModuleCard"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, BookOpen, Check, Clock } from "lucide-react"
import { LanguageProvider } from "@/components/LanguageProvider"
import { LanguageDialog } from "@/components/LanguageDialog"
import { LanguageSwitcher } from "@/components/LanguageSwitcher"
import { LanguageContext } from "@/lib/language-context"
import { AnimatedSection } from "@/components/ui/animated-section"
import { Card } from "@/components/ui/card"
import { getCourseBySlug, courses } from "@/data/courses"
import { getDifficulty } from "@/lib/utils"
import { t } from "@/data/i18n"
import type { CourseLanguage } from "@/types/course"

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
      <section className="relative bg-gradient-to-br from-[oklch(0.20_0.015_75)] via-[oklch(0.24_0.012_75)] to-[oklch(0.28_0.010_75)] px-4 py-16 text-white md:px-8 md:py-20">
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
          <div className="mb-6 flex items-center gap-2 text-sm text-[oklch(0.60_0.01_75)]">
            <Link to="/learn" className="hover:text-white">
              {t("courses", lang)}
            </Link>
            <span>/</span>
            <span className="text-white">{courseTitle}</span>
            {isBuilding && (
              <LanguageSwitcher className="ml-auto [&_button]:text-[oklch(0.75_0.008_75)] [&_button]:border-[oklch(0.45_0.01_75)] [&_div]:border-[oklch(0.45_0.01_75)] [&_.size-4]:text-[oklch(0.60_0.01_75)]" />
            )}
          </div>

          <div className="flex items-start gap-4">
            <div className="hidden size-14 items-center justify-center rounded-xl bg-foreground/10 sm:flex">
              <Icon className="size-7 text-white" />
            </div>
            <div>
              <Badge
                variant="secondary"
                className="mb-3 bg-foreground/10 text-white hover:bg-foreground/20"
              >
                {t("freeCourse", lang)} · {getDifficulty(course.level, lang)} · {t("selfPaced", lang)}
              </Badge>
              <h1 className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
                {courseTitle}
              </h1>
              <p className="mt-3 max-w-2xl text-lg text-[oklch(0.75_0.008_75)]">
                {courseDescription}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-[oklch(0.60_0.01_75)]">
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

        {/* What you'll learn */}
        <AnimatedSection>
          <div className="mb-12 rounded-xl border bg-card p-6">
            <h2 className="mb-4 text-xl font-bold">{t("whatYoullLearn", lang)}</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {course.modules.slice(0, 4).map((mod) => {
                const modDesc = lang === "ceb" && mod.description_ceb ? mod.description_ceb : mod.description
                return (
                  <div key={mod.id} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span className="text-sm text-muted-foreground">{modDesc}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </AnimatedSection>

        <h2 className="mb-6 text-2xl font-bold tracking-tight">
          {t("courseCurriculum", lang)}
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {course.modules.map((mod, i) => (
            <AnimatedSection key={mod.id} delay={i * 100}>
              <CourseModuleCard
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
                href={`/learn/${course.slug}/module/${mod.id}`}
              />
            </AnimatedSection>
          ))}
        </div>

        {/* Cross-promotion */}
        {(() => {
          const otherSlug = course.slug === "building" ? "design" : "building"
          const otherCourse = courses.find((c) => c.slug === otherSlug)
          if (!otherCourse) return null
          const OtherIcon = otherCourse.icon
          return (
            <AnimatedSection delay={200}>
              <Card className="mt-12 overflow-hidden">
                <div className="flex flex-col items-center gap-4 p-6 sm:flex-row">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <OtherIcon className="size-6 text-primary" />
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <p className="font-semibold">
                      {t("lookingFor", lang)}{" "}
                      {course.slug === "building"
                        ? t("digitalDesignSkills", lang)
                        : t("buildingScienceFundamentals", lang)}
                      ?
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {otherCourse.subtitle}
                    </p>
                  </div>
                  <Button variant="outline" asChild className="shrink-0">
                    <Link to={`/learn/${otherSlug}`}>
                      {t("browse", lang)} {otherCourse.title}
                      <ArrowRight className="ml-2 size-4" />
                    </Link>
                  </Button>
                </div>
              </Card>
            </AnimatedSection>
          )
        })()}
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
