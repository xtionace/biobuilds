import { useContext } from "react"
import { Info, AlertTriangle, Video, BookOpen } from "lucide-react"
import { cn } from "@/lib/utils"
import type { LessonContent, CourseLanguage } from "@/types/course"
import { LanguageContext } from "@/lib/language-context"
import { t } from "@/data/i18n"

function useLanguage(): CourseLanguage {
  const ctx = useContext(LanguageContext)
  return ctx?.language ?? "en"
}

function getText(block: LessonContent, field: "text" | "title" | "caption" | "alt", lang: CourseLanguage): string | undefined {
  if (lang === "ceb") {
    const cebField = `${field}_ceb` as keyof LessonContent
    const val = block[cebField]
    if (typeof val === "string" && val) return val
  }
  return block[field] as string | undefined
}

function getItems(block: LessonContent, lang: CourseLanguage): string[] | undefined {
  if (lang === "ceb" && block.items_ceb?.length) return block.items_ceb
  return block.items
}

interface LessonRendererProps {
  content: LessonContent[]
}

export function LessonRenderer({ content }: LessonRendererProps) {
  return (
    <div className="space-y-0">
      {content.map((block, index) => (
        <ContentBlock key={index} block={block} />
      ))}
    </div>
  )
}

function ContentBlock({ block }: { block: LessonContent }) {
  const lang = useLanguage()

  switch (block.type) {
    case "paragraph":
      return (
        <p className="mb-5 text-base leading-7 text-foreground">{getText(block, "text", lang)}</p>
      )

    case "heading": {
      const level = block.level ?? 2
      const text = getText(block, "text", lang)
      if (level === 2) {
        return (
          <h2 className="mb-3 mt-8 text-xl font-bold tracking-tight first:mt-0">
            {text}
          </h2>
        )
      }
      if (level === 3) {
        return (
          <h3 className="mb-2 mt-6 text-lg font-semibold">{text}</h3>
        )
      }
      return (
        <h4 className="mb-2 mt-4 text-base font-semibold">{text}</h4>
      )
    }

    case "list":
      return (
        <ul className="mb-5 ml-6 list-disc space-y-2">
          {getItems(block, lang)?.map((item, i) => (
            <li key={i} className="text-base leading-7">
              {item}
            </li>
          ))}
        </ul>
      )

    case "tip":
      return (
        <div className="my-6 flex gap-3 rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-800 dark:bg-blue-950">
          <Info className="mt-0.5 size-5 shrink-0 text-blue-600 dark:text-blue-400" />
          <p className="text-sm leading-6 text-blue-900 dark:text-blue-100">{getText(block, "text", lang)}</p>
        </div>
      )

    case "warning":
      return (
        <div className="my-6 flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <p className="text-sm leading-6 text-amber-900 dark:text-amber-100">{getText(block, "text", lang)}</p>
        </div>
      )

    case "step":
      return (
        <div
          className={cn(
            "mb-3 flex gap-4 rounded-lg border bg-muted/40 p-4",
          )}
        >
          <p className="text-sm leading-7">{getText(block, "text", lang)}</p>
        </div>
      )

    case "youtube": {
      const isPlaceholder = !block.videoId || block.videoId.startsWith("TODO_")
      const title = getText(block, "title", lang)
      const caption = getText(block, "caption", lang)
      return (
        <figure className="my-8">
          {isPlaceholder ? (
            <div className="flex aspect-video items-center justify-center rounded-xl border-2 border-dashed border-muted-foreground/30 bg-muted/40">
              <div className="text-center text-muted-foreground">
                <Video className="mx-auto mb-2 size-8 opacity-40" />
                <p className="text-sm font-medium">{title ?? t("videoComingSoon", lang)}</p>
                <p className="mt-1 text-xs opacity-60">{t("videoNextUpdate", lang)}</p>
              </div>
            </div>
          ) : (
            <div className="aspect-video overflow-hidden rounded-xl">
              <iframe
                className="size-full"
                src={`https://www.youtube-nocookie.com/embed/${block.videoId}?rel=0&modestbranding=1`}
                title={title ?? "Video"}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
          {caption && (
            <figcaption className="mt-2 text-center text-sm text-muted-foreground italic">
              {caption}
            </figcaption>
          )}
        </figure>
      )
    }

    case "image": {
      const alt = getText(block, "alt", lang)
      const caption = getText(block, "caption", lang)
      return (
        <figure className="my-8">
          <img
            src={block.src}
            alt={alt ?? "Lesson illustration"}
            loading="lazy"
            decoding="async"
            className="w-full rounded-xl border object-cover"
          />
          {caption && (
            <figcaption className="mt-2 text-center text-sm text-muted-foreground italic">
              {caption}
            </figcaption>
          )}
        </figure>
      )
    }

    case "overview":
      return (
        <div className="my-6 rounded-lg border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-800 dark:bg-emerald-950">
          <div className="mb-3 flex items-center gap-2">
            <BookOpen className="size-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-base font-bold text-emerald-900 dark:text-emerald-100">
              {t("whatYoullLearn", lang)}
            </h3>
          </div>
          <ul className="ml-6 list-disc space-y-1.5">
            {getItems(block, lang)?.map((item, i) => (
              <li
                key={i}
                className="text-sm leading-6 text-emerald-800 dark:text-emerald-200"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      )

    default:
      return null
  }
}
