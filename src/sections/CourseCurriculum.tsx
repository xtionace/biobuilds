import { useNavigate } from "react-router-dom"
import { Section } from "@/components/Section"
import { CourseModuleCard } from "@/components/CourseModuleCard"
import { modules } from "@/data/course"
import { useCourseProgress } from "@/hooks/useCourseProgress"

export function CourseCurriculum() {
  const navigate = useNavigate()
  const { getModuleProgress } = useCourseProgress()

  return (
    <Section id="curriculum">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Course Curriculum
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          6 modules covering the complete workflow — from concept modeling to
          construction documents — using free, professional-grade tools.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {modules.map((module) => (
          <CourseModuleCard
            key={module.id}
            moduleNumber={module.moduleNumber}
            title={module.title}
            description={module.description}
            topics={module.topics}
            duration={module.duration}
            difficulty={module.difficulty}
            icon={module.icon}
            completionPercentage={getModuleProgress(
              module.id,
              module.lessons.length,
            )}
            onNavigate={() => navigate(`/learn/module/${module.id}`)}
          />
        ))}
      </div>
    </Section>
  )
}
