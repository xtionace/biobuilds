import { createContext } from "react"
import type { CourseLanguage } from "@/types/course"

export interface LanguageContextValue {
  language: CourseLanguage
  setLanguage: (lang: CourseLanguage) => void
  hasChosen: boolean
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
