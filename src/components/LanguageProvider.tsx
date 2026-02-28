import { useCallback, useMemo, useState } from "react"
import { LanguageContext } from "@/lib/language-context"
import type { CourseLanguage } from "@/types/course"

function langKey(courseSlug: string) {
  return `biobuilds-lang-${courseSlug}`
}

function chosenKey(courseSlug: string) {
  return `biobuilds-lang-${courseSlug}-chosen`
}

function readLang(courseSlug: string): CourseLanguage {
  try {
    const stored = localStorage.getItem(langKey(courseSlug))
    return stored === "ceb" ? "ceb" : "en"
  } catch {
    return "en"
  }
}

function readChosen(courseSlug: string): boolean {
  try {
    return localStorage.getItem(chosenKey(courseSlug)) === "1"
  } catch {
    return false
  }
}

interface LanguageProviderProps {
  courseSlug: string
  children: React.ReactNode
}

export function LanguageProvider({ courseSlug, children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<CourseLanguage>(() => readLang(courseSlug))
  const [hasChosen, setHasChosen] = useState(() => readChosen(courseSlug))

  // Sync state when courseSlug changes
  const [prevSlug, setPrevSlug] = useState(courseSlug)
  if (prevSlug !== courseSlug) {
    setPrevSlug(courseSlug)
    setLanguageState(readLang(courseSlug))
    setHasChosen(readChosen(courseSlug))
  }

  const setLanguage = useCallback(
    (lang: CourseLanguage) => {
      try {
        localStorage.setItem(langKey(courseSlug), lang)
        localStorage.setItem(chosenKey(courseSlug), "1")
      } catch {
        // localStorage unavailable — still update in-memory state
      }
      setLanguageState(lang)
      setHasChosen(true)
    },
    [courseSlug],
  )

  const value = useMemo(
    () => ({ language, setLanguage, hasChosen }),
    [language, setLanguage, hasChosen],
  )

  return <LanguageContext value={value}>{children}</LanguageContext>
}
