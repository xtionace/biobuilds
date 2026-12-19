import { useContext, type ReactNode } from "react"
import { Info, AlertTriangle, Video, BookOpen, Lightbulb, Bookmark, FileText } from "lucide-react"
import { cn } from "@/lib/utils"
import type { LessonContent, CourseLanguage } from "@/types/course"
import { LanguageContext } from "@/lib/language-context"
import { withBase } from "@/lib/base-url"
import { t } from "@/data/i18n"
import { getText, getItems, makeHeadingId } from "@/lib/lesson-utils"

function useLanguage(): CourseLanguage {
  const ctx = useContext(LanguageContext)
  return ctx?.language ?? "en"
}

/** Matches Contact / button-link styling for inline mailto / tel links. */
const contactLinkClassName =
  "rounded-sm text-primary underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"

const CONTACT_LINK_PATTERN =
  /(sales@biobuildsystems\.com)|\(701\)\s*581-7578/g

/** Turn known email/phone plain text into tappable links; visible text unchanged. */
function linkifyContacts(text: string | undefined): ReactNode {
  if (!text) return text

  const parts: ReactNode[] = []
  let lastIndex = 0
  let key = 0

  for (const match of text.matchAll(CONTACT_LINK_PATTERN)) {
    const index = match.index ?? 0
    if (index > lastIndex) {
      parts.push(text.slice(lastIndex, index))
    }

    const matched = match[0]
    if (match[1]) {
      parts.push(
        <a
          key={key++}
          href="mailto:sales@biobuildsystems.com"
          className={contactLinkClassName}
        >
          {matched}
        </a>
      )
    } else {
      parts.push(
        <a key={key++} href="tel:+17015817578" className={contactLinkClassName}>
          {matched}
        </a>
      )
    }

    lastIndex = index + matched.length
  }

  if (lastIndex === 0) return text
  if (lastIndex < text.length) parts.push(text.slice(lastIndex))
  return parts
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
        <ContentBlock key={index} block={block} blockIndex={index} stepNumber={stepNumbers[index]} headingIndex={headingIndices[index]} />
      ))}
    </div>
  )
}

function ContentBlock({ block, blockIndex, stepNumber, headingIndex }: { block: LessonContent; blockIndex: number; stepNumber: number; headingIndex: number }) {
  const lang = useLanguage()

  switch (block.type) {
    case "paragraph":
      return (
        <p className="mb-5 text-base leading-7 text-foreground">{linkifyContacts(getText(block, "text", lang))}</p>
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
              {linkifyContacts(item)}
            </li>
          ))}
        </ul>
      )

    case "tip":
      return (
        <div className="my-6 flex gap-3 rounded-lg border border-info-border bg-info-bg p-4">
          <Info className="mt-0.5 size-5 shrink-0 text-info-icon" />
          <p className="text-sm leading-6 text-info-text">{linkifyContacts(getText(block, "text", lang))}</p>
        </div>
      )

    case "warning": {
      const warningAlt = getText(block, "alt", lang)
      return (
        <div className="my-6 rounded-lg border border-warning-border bg-warning-bg p-4">
          <div className="flex gap-3">
            <AlertTriangle className="mt-0.5 size-5 shrink-0 text-warning-icon" />
            <p className="text-sm leading-6 text-warning-text">{linkifyContacts(getText(block, "text", lang))}</p>
          </div>
          {block.src && (
            <img
              src={withBase(block.src)}
              alt={warningAlt ?? "Warning illustration"}
              loading="lazy"
              decoding="async"
              className="mx-auto mt-4 max-w-sm rounded-lg border border-warning-border object-contain"
            />
          )}
        </div>
      )
    }

    case "step":
      return (
        <div className="flex gap-4">
          <div className="flex flex-col items-center">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
              {stepNumber}
            </div>
            <div className="w-0.5 flex-1 bg-border" />
          </div>
          <div className="pb-6">
            <p className="text-sm leading-7">{linkifyContacts(getText(block, "text", lang))}</p>
            {block.src && (
              <img src={withBase(block.src)} alt={getText(block, "alt", lang) ?? "Step illustration"} loading="lazy" decoding="async" className="mt-3 w-full rounded-lg border" />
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
                src={`https://www.youtube-nocookie.com/embed/${block.videoId}?rel=0&modestbranding=1${block.startTime ? `&start=${block.startTime}` : ""}`}
                title={title ?? `Lesson video ${blockIndex + 1}`}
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
      const sizeClass = block.size === "sm" ? "max-w-xs" : block.size === "md" ? "max-w-lg" : "w-full"

      if (block.layout === "float-right" || block.layout === "float-left") {
        const floatClass = block.layout === "float-right"
          ? "sm:float-right sm:clear-right sm:ml-6 sm:mb-4"
          : "sm:float-left sm:clear-left sm:mr-6 sm:mb-4"
        return (
          <figure className={cn("my-4 w-full sm:w-auto", sizeClass, floatClass)}>
            <img
              src={withBase(block.src)}
              alt={alt ?? "Lesson illustration"}
              loading="lazy"
              decoding="async"
              className="w-full rounded-xl border object-contain"
            />
            {caption && (
              <figcaption className="mt-2 text-center text-xs text-muted-foreground italic">
                {caption}
              </figcaption>
            )}
          </figure>
        )
      }

      return (
        <figure className="my-8">
          <img
            src={withBase(block.src)}
            alt={alt ?? "Lesson illustration"}
            loading="lazy"
            decoding="async"
            className={cn(block.size !== "full" && sizeClass, block.size !== "full" && "mx-auto", "rounded-xl border object-contain", block.size === "full" && "w-full")}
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
        info: { border: "border-info-border", bg: "bg-info-bg", icon: Info, iconColor: "text-info-icon", titleColor: "text-info-fg", textColor: "text-info-text" },
        "key-concept": { border: "border-warning-border", bg: "bg-warning-bg", icon: Lightbulb, iconColor: "text-warning-icon", titleColor: "text-warning-fg", textColor: "text-warning-text" },
        remember: { border: "border-success-border", bg: "bg-success-bg", icon: Bookmark, iconColor: "text-success-icon", titleColor: "text-success-fg", textColor: "text-success-text" },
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
          {calloutText && <p className={cn("text-sm leading-6", s.textColor)}>{linkifyContacts(calloutText)}</p>}
          {block.items && (
            <ul className="mt-2 ml-6 list-disc space-y-1">
              {getItems(block, lang)?.map((item, i) => (
                <li key={i} className={cn("text-sm leading-6", s.textColor)}>{linkifyContacts(item)}</li>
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
                  <p className="text-sm leading-7">{linkifyContacts(stepText)}</p>
                  {step.image && (
                    <img src={withBase(step.image)} alt={`Step ${i + 1} illustration`} loading="lazy" decoding="async" className="mt-3 max-w-sm rounded-lg border" />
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
        <div className="my-6 rounded-lg border border-overview-border bg-overview-bg p-5">
          <div className="mb-3 flex items-center gap-2">
            <BookOpen className="size-5 text-overview-icon" />
            <h2 className="text-base font-bold text-overview-fg">
              {t("whatYoullLearn", lang)}
            </h2>
          </div>
          <ul className="ml-6 list-disc space-y-1.5">
            {getItems(block, lang)?.map((item, i) => (
              <li
                key={i}
                className="text-sm leading-6 text-overview-text"
              >
                {linkifyContacts(item)}
              </li>
            ))}
          </ul>
        </div>
      )

    default:
      return null
  }
}
