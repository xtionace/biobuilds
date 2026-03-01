import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import type { LessonContent, CourseLanguage } from "@/types/course"
import { makeHeadingId } from "@/lib/lesson-utils"

interface TocItem {
  id: string
  text: string
  level: number
}

interface TableOfContentsProps {
  content: LessonContent[]
  lang: CourseLanguage
}

export function TableOfContents({ content, lang }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("")

  // Extract headings from content
  const headings: TocItem[] = (() => {
    let headingIdx = 0
    return content
      .filter((block) => block.type === "heading" && (block.level === 2 || block.level === 3))
      .map((block) => {
        const text = lang === "ceb" && block.text_ceb ? block.text_ceb : block.text ?? ""
        const id = makeHeadingId(headingIdx, text)
        headingIdx++
        return { id, text, level: block.level ?? 2 }
      })
  })()

  // Observe headings for active state
  useEffect(() => {
    if (headings.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: "-80px 0px -70% 0px", threshold: 0 },
    )

    for (const heading of headings) {
      const el = document.getElementById(heading.id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [headings])

  if (headings.length < 2) return null

  return (
    <nav aria-label="Table of contents" className="text-sm">
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        On this page
      </h3>
      <ul className="space-y-1.5">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className={cn(
                "block rounded-md px-2 py-1 text-sm transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                heading.level === 3 && "pl-4",
                activeId === heading.id
                  ? "font-medium text-primary"
                  : "text-muted-foreground",
              )}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(heading.id)?.scrollIntoView({ behavior: "smooth" })
              }}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
