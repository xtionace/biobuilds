import type { LucideIcon } from "lucide-react"

export type CourseLanguage = "en" | "ceb"

export interface Course {
  id: string
  slug: string
  title: string
  title_ceb?: string
  subtitle: string
  subtitle_ceb?: string
  description: string
  description_ceb?: string
  icon: LucideIcon
  modules: Module[]
  estimatedHours: number
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels"
  prerequisites: string[]
}

export interface LessonContent {
  type: "paragraph" | "heading" | "list" | "tip" | "warning" | "step" | "youtube" | "image" | "overview" | "callout" | "numbered-steps"
  // text-based
  text?: string
  text_ceb?: string
  items?: string[]
  items_ceb?: string[]
  level?: 2 | 3 | 4
  // youtube block — use "TODO_<description>" as videoId for placeholder state
  videoId?: string
  startTime?: number
  title?: string
  title_ceb?: string
  caption?: string
  caption_ceb?: string
  // image block
  src?: string
  alt?: string
  alt_ceb?: string
  size?: "sm" | "md" | "full"
  layout?: "float-right" | "float-left"
  // callout block
  variant?: "info" | "key-concept" | "remember" | "example"
  // numbered-steps block — a group of sequential steps rendered as a visual timeline
  steps?: Array<{ text: string; text_ceb?: string; image?: string }>
}

export interface Lesson {
  id: string
  title: string
  title_ceb?: string
  duration: string
  content: LessonContent[]
}

export interface Module {
  id: string
  moduleNumber: number
  title: string
  title_ceb?: string
  description: string
  description_ceb?: string
  icon: LucideIcon
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "All Levels"
  duration: string
  topics: string[]
  topics_ceb?: string[]
  lessons: Lesson[]
}

export interface CourseProgress {
  completedLessons: string[]
}
