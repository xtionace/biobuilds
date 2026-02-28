import { useContext } from "react"
import { LanguageContext } from "@/lib/language-context"

export function useCourseLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error("useCourseLanguage must be used within LanguageProvider")
  return ctx
}
