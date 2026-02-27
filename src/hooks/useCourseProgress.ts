import { useState, useEffect } from "react"
import type { CourseProgress } from "@/types/course"

const STORAGE_KEY = "biobuilds-course-progress"

export function useCourseProgress() {
  const [progress, setProgress] = useState<CourseProgress>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? (JSON.parse(stored) as CourseProgress) : { completedLessons: [] }
    } catch {
      return { completedLessons: [] }
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  }, [progress])

  const markLessonComplete = (moduleId: string, lessonId: string) => {
    const key = `${moduleId}/${lessonId}`
    setProgress((prev) =>
      prev.completedLessons.includes(key)
        ? prev
        : { ...prev, completedLessons: [...prev.completedLessons, key] },
    )
  }

  const isLessonComplete = (moduleId: string, lessonId: string): boolean =>
    progress.completedLessons.includes(`${moduleId}/${lessonId}`)

  const getModuleProgress = (moduleId: string, totalLessons: number): number => {
    if (totalLessons === 0) return 0
    const completed = progress.completedLessons.filter((k) =>
      k.startsWith(`${moduleId}/`),
    ).length
    return Math.round((completed / totalLessons) * 100)
  }

  return { progress, markLessonComplete, isLessonComplete, getModuleProgress }
}
