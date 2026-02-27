import { usePageTitle } from "@/hooks/usePageTitle"
import { CourseHero } from "@/sections/CourseHero"
import { CourseOutcomes } from "@/sections/CourseOutcomes"
import { CourseCurriculum } from "@/sections/CourseCurriculum"
import { ToolsOverview } from "@/sections/ToolsOverview"
import { CourseFAQ } from "@/sections/CourseFAQ"
import { CourseGetStarted } from "@/sections/CourseGetStarted"

export function LearnPage() {
  usePageTitle("Digital Design Course")

  return (
    <>
      <CourseHero />
      <CourseOutcomes />
      <CourseCurriculum />
      <ToolsOverview />
      <CourseFAQ />
      <CourseGetStarted />
    </>
  )
}
