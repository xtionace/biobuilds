import type { LessonContent, CourseLanguage } from "@/types/course"

export function getText(block: LessonContent, field: "text" | "title" | "caption" | "alt", lang: CourseLanguage): string | undefined {
  if (lang === "ceb") {
    const cebField = `${field}_ceb` as keyof LessonContent
    const val = block[cebField]
    if (typeof val === "string" && val) return val
  }
  return block[field] as string | undefined
}

export function getItems(block: LessonContent, lang: CourseLanguage): string[] | undefined {
  if (lang === "ceb" && block.items_ceb?.length) return block.items_ceb
  return block.items
}

/** Generate a stable heading ID for TOC linking */
export function makeHeadingId(headingIndex: number, text: string): string {
  return `heading-${headingIndex}-${(text ?? "").toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`
}
