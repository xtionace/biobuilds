import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { t } from "@/data/i18n"
import type { CourseLanguage } from "@/types/course"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getDifficulty(difficulty: string, lang: CourseLanguage): string {
  const map: Record<string, string> = {
    Beginner: t("beginner", lang),
    Intermediate: t("intermediate", lang),
    Advanced: t("advanced", lang),
    "All Levels": t("allLevels", lang),
  }
  return map[difficulty] ?? difficulty
}
