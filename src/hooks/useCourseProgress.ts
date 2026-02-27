import { useState, useEffect, useCallback } from "react"
import type { CourseProgress } from "@/types/course"

const OLD_STORAGE_KEY = "biobuilds-course-progress"
const MIGRATED_FLAG = "biobuilds-progress-migrated"

function storageKey(courseSlug: string) {
  return `biobuilds-progress-${courseSlug}`
}

/**
 * Migrate legacy progress (from the single-course era) into both new
 * course-scoped keys. Old module/lesson IDs are un-prefixed so we map them
 * to both `b-` and `d-` variants.
 */
function migrateOnce() {
  if (localStorage.getItem(MIGRATED_FLAG)) return
  try {
    const raw = localStorage.getItem(OLD_STORAGE_KEY)
    if (!raw) {
      localStorage.setItem(MIGRATED_FLAG, "1")
      return
    }
    const old = JSON.parse(raw) as CourseProgress

    const buildingKeys: string[] = []
    const designKeys: string[] = []

    for (const key of old.completedLessons) {
      // Old format: "module-X/lesson-Y"
      buildingKeys.push(key.replace("module-", "b-module-").replace("lesson-", "b-lesson-"))
      designKeys.push(key.replace("module-", "d-module-").replace("lesson-", "d-lesson-"))
    }

    const persist = (slug: string, lessons: string[]) => {
      const sk = storageKey(slug)
      const existing = localStorage.getItem(sk)
      if (!existing) {
        localStorage.setItem(sk, JSON.stringify({ completedLessons: lessons }))
      }
    }

    persist("building", buildingKeys)
    persist("design", designKeys)
    localStorage.setItem(MIGRATED_FLAG, "1")
  } catch {
    localStorage.setItem(MIGRATED_FLAG, "1")
  }
}

export function useCourseProgress(courseSlug: string) {
  // Run migration once on first mount
  useEffect(() => {
    migrateOnce()
  }, [])

  const key = storageKey(courseSlug)

  // Read from localStorage — re-runs when key (courseSlug) changes
  // useSyncExternalStore would be ideal here, but this is simpler
  const readProgress = useCallback((): CourseProgress => {
    migrateOnce()
    try {
      const stored = localStorage.getItem(key)
      return stored
        ? (JSON.parse(stored) as CourseProgress)
        : { completedLessons: [] }
    } catch {
      return { completedLessons: [] }
    }
  }, [key])

  const [progress, setProgress] = useState<CourseProgress>(readProgress)

  // Sync state when courseSlug changes — use a ref to avoid the lint warning
  // about calling setState inside an effect. Instead, derive from key.
  const [prevKey, setPrevKey] = useState(key)
  if (prevKey !== key) {
    setPrevKey(key)
    setProgress(readProgress())
  }

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(progress))
  }, [key, progress])

  const markLessonComplete = useCallback(
    (moduleId: string, lessonId: string) => {
      const k = `${moduleId}/${lessonId}`
      setProgress((prev) =>
        prev.completedLessons.includes(k)
          ? prev
          : { ...prev, completedLessons: [...prev.completedLessons, k] },
      )
    },
    [],
  )

  const isLessonComplete = useCallback(
    (moduleId: string, lessonId: string): boolean =>
      progress.completedLessons.includes(`${moduleId}/${lessonId}`),
    [progress],
  )

  const getModuleProgress = useCallback(
    (moduleId: string, totalLessons: number): number => {
      if (totalLessons === 0) return 0
      const completed = progress.completedLessons.filter((k) =>
        k.startsWith(`${moduleId}/`),
      ).length
      return Math.round((completed / totalLessons) * 100)
    },
    [progress],
  )

  return { progress, markLessonComplete, isLessonComplete, getModuleProgress }
}
