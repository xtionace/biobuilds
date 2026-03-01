import { useContext } from "react"
import { Info, AlertTriangle, Video, BookOpen, Lightbulb, Bookmark, FileText } from "lucide-react"
import { cn } from "@/lib/utils"
import type { LessonContent, CourseLanguage } from "@/types/course"
import { LanguageContext } from "@/lib/language-context"
import { t } from "@/data/i18n"
import { getText, getItems, makeHeadingId } from "@/lib/lesson-utils"

function useLanguage(): CourseLanguage {
  const ctx = useContext(LanguageContext)
  return ctx?.language ?? "en"
}

interface LessonRendererProps {
  content: LessonContent[]
}

export function LessonRenderer({ content }: LessonRendererProps) {
  // Pre-compute step numbers (reset after any non-step block)
  let stepCount = 0
  const stepNumbers = content.map((block) => {
    if (block.type === "step") {
      stepCount++
      return stepCount
    }
    stepCount = 0
    return 0
  })

  // Pre-compute heading indices for TOC ID matching
  let headingIdx = 0
  const headingIndices = content.map((block) => {
    if (block.type === "heading" && (block.level === 2 || block.level === 3)) {
      return headingIdx++
    }
    return -1
  })

  return (
    <div className="space-y-0">
      {content.map((block, index) => (
        <ContentBlock key={index} block={block} stepNumber={stepNumbers[index]} headingIndex={headingIndices[index]} />
      ))}
    </div>
  )
}

function ContentBlock({ block, stepNumber, headingIndex }: { block: LessonContent; stepNumber: number; headingIndex: number }) {
  const lang = useLanguage()

  switch (block.type) {
    case "paragraph":
      return (
        <p className="mb-5 text-base leading-7 text-foreground">{getText(block, "text", lang)}</p>
      )

    case "heading": {
      const level = block.level ?? 2
      const text = getText(block, "text", lang)
      const id = (level === 2 || level === 3) && headingIndex >= 0
        ? makeHeadingId(headingIndex, text ?? "")
        : undefined
      if (level === 2) {
        return (
          <h2 id={id} className="mb-3 mt-8 scroll-mt-20 text-xl font-bold tracking-tight first:mt-0">
            {text}
          </h2>
        )
      }
      if (level === 3) {
        return (
          <h3 id={id} className="mb-2 mt-6 scroll-mt-20 text-lg font-semibold">{text}</h3>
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
        <div className="mb-4 flex gap-4 rounded-lg border-l-4 border-primary p-4 bg-muted/30">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
            {stepNumber}
          </div>
          <div className="flex-1">
            <p className="text-sm leading-7">{getText(block, "text", lang)}</p>
            {block.src && (
              <img src={block.src} alt={getText(block, "alt", lang) ?? "Step illustration"} loading="lazy" decoding="async" className="mt-3 w-full rounded-lg border" />
            )}
          </div>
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

    case "callout": {
      const variant = block.variant ?? "info"
      const variantStyles = {
        info: { border: "border-blue-200 dark:border-blue-800", bg: "bg-blue-50 dark:bg-blue-950", icon: Info, iconColor: "text-blue-600 dark:text-blue-400", titleColor: "text-blue-900 dark:text-blue-100", textColor: "text-blue-800 dark:text-blue-200" },
        "key-concept": { border: "border-amber-200 dark:border-amber-800", bg: "bg-amber-50 dark:bg-amber-950", icon: Lightbulb, iconColor: "text-amber-600 dark:text-amber-400", titleColor: "text-amber-900 dark:text-amber-100", textColor: "text-amber-800 dark:text-amber-200" },
        remember: { border: "border-green-200 dark:border-green-800", bg: "bg-green-50 dark:bg-green-950", icon: Bookmark, iconColor: "text-green-600 dark:text-green-400", titleColor: "text-green-900 dark:text-green-100", textColor: "text-green-800 dark:text-green-200" },
        example: { border: "border-muted-foreground/20", bg: "bg-muted/50", icon: FileText, iconColor: "text-muted-foreground", titleColor: "text-foreground", textColor: "text-muted-foreground" },
      }
      const s = variantStyles[variant]
      const CalloutIcon = s.icon
      const calloutTitle = getText(block, "title", lang)
      const calloutText = getText(block, "text", lang)
      return (
        <div className={cn("my-6 rounded-lg border p-5", s.border, s.bg)}>
          <div className="mb-2 flex items-center gap-2">
            <CalloutIcon className={cn("size-5", s.iconColor)} />
            {calloutTitle && <h4 className={cn("text-sm font-bold", s.titleColor)}>{calloutTitle}</h4>}
          </div>
          {calloutText && <p className={cn("text-sm leading-6", s.textColor)}>{calloutText}</p>}
          {block.items && (
            <ul className="mt-2 ml-6 list-disc space-y-1">
              {getItems(block, lang)?.map((item, i) => (
                <li key={i} className={cn("text-sm leading-6", s.textColor)}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      )
    }

    case "numbered-steps": {
      const stepsData = block.steps ?? []
      return (
        <div className="my-8 space-y-0">
          {stepsData.map((step, i) => {
            const stepText = lang === "ceb" && step.text_ceb ? step.text_ceb : step.text
            return (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    {i + 1}
                  </div>
                  {i < stepsData.length - 1 && <div className="w-0.5 flex-1 bg-border" />}
                </div>
                <div className="pb-8 last:pb-0">
                  <p className="text-sm leading-7">{stepText}</p>
                  {step.image && (
                    <img src={step.image} alt={`Step ${i + 1} illustration`} loading="lazy" decoding="async" className="mt-3 max-w-sm rounded-lg border" />
                  )}
                </div>
              </div>
            )
          })}
        </div>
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
