import { Link } from "react-router-dom"
import { ArrowRight, BookOpen, Clock } from "lucide-react"
import type { Course } from "@/types/course"
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface CourseCardProps {
  course: Course
}

export function CourseCard({ course }: CourseCardProps) {
  const Icon = course.icon
  const totalLessons = course.modules.reduce(
    (sum, m) => sum + m.lessons.length,
    0,
  )

  return (
    <Card className="group relative flex h-full flex-col overflow-hidden border-t-4 border-t-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:hover:translate-y-0">
      <CardHeader>
        <div className="mb-3 flex size-12 items-center justify-center rounded-xl bg-primary/10">
          <Icon className="size-6 text-primary" />
        </div>
        <CardTitle className="text-xl">{course.title}</CardTitle>
        <CardDescription className="text-base">
          {course.subtitle}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        <p className="text-sm text-muted-foreground">{course.description}</p>

        {/* Stats */}
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <BookOpen className="size-4" />
            {course.modules.length} modules
          </span>
          <span className="flex items-center gap-1">
            <Clock className="size-4" />
            ~{course.estimatedHours} hours
          </span>
          <span>{totalLessons} lessons</span>
        </div>

        {/* Level */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="bg-primary/10 text-primary">
            {course.level}
          </Badge>
          <Badge variant="outline">Free</Badge>
        </div>

        {/* Prerequisites */}
        {course.prerequisites.length > 0 && (
          <div className="mt-3">
            <p className="text-xs font-medium text-muted-foreground">
              Recommended:
            </p>
            <ul className="mt-1 space-y-0.5">
              {course.prerequisites.map((prereq) => (
                <li key={prereq} className="text-xs text-muted-foreground">
                  {prereq}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* CTA */}
        <div className="mt-auto pt-6">
          <Link
            to={`/learn/${course.slug}`}
            className="relative z-10 inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            View Course
            <ArrowRight className="ml-2 size-4" />
          </Link>
          {/* Stretched link overlay — makes entire card clickable */}
          <Link
            to={`/learn/${course.slug}`}
            className="absolute inset-0 z-0"
            tabIndex={-1}
            aria-hidden="true"
          />
        </div>
      </CardContent>
    </Card>
  )
}
