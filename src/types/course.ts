import type { LucideIcon } from "lucide-react"

export interface Course {
  id: string
  slug: string
  title: string
  subtitle: string
  description: string
  icon: LucideIcon
  modules: Module[]
  estimatedHours: number
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels"
  prerequisites: string[]
}

export interface LessonContent {
  type: "paragraph" | "heading" | "list" | "tip" | "warning" | "step" | "youtube" | "image" | "overview"
  // text-based
  text?: string
  items?: string[]
  level?: 2 | 3 | 4
  // youtube block — use "TODO_<description>" as videoId for placeholder state
  videoId?: string
  title?: string
  caption?: string
  // image block
  src?: string
  alt?: string
}

export interface Lesson {
  id: string
  title: string
  duration: string
  content: LessonContent[]
}

export interface Module {
  id: string
  moduleNumber: number
  title: string
  description: string
  icon: LucideIcon
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "All Levels"
  duration: string
  topics: string[]
  lessons: Lesson[]
}

export interface CourseProgress {
  completedLessons: string[]
}
