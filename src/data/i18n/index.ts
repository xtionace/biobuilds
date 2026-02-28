import type { CourseLanguage } from "@/types/course"
import type { UIStringKey } from "./en/ui-strings"
import { en } from "./en/ui-strings"
import { ceb } from "./ceb/ui-strings"

const strings: Record<CourseLanguage, Record<UIStringKey, string>> = { en, ceb }

export function t(key: UIStringKey, lang: CourseLanguage): string {
  return strings[lang]?.[key] ?? strings.en[key] ?? key
}

export type { UIStringKey }
