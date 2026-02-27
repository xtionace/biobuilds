import { Section } from "@/components/Section"
import { CourseCard } from "@/components/CourseCard"
import { courses } from "@/data/courses"

export function CourseCurriculum() {
  return (
    <Section id="curriculum">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Our Courses
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Two focused learning paths — one for hands-on construction, one for
          digital design — each with 6 modules of self-paced, free content.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </Section>
  )
}
