import { useCallback, useId, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import type { ProjectMedia } from "@/data/projects"

interface ProjectGalleryProps {
  title: string
  items: ProjectMedia[]
}

export function ProjectGallery({ title, items }: ProjectGalleryProps) {
  const labelId = useId()
  const [index, setIndex] = useState(0)
  const current = items[index]

  const go = useCallback(
    (delta: number) => {
      setIndex((value) => (value + delta + items.length) % items.length)
    },
    [items.length],
  )

  if (!current || items.length === 0) return null

  return (
    <div
      className="mt-8"
      role="region"
      tabIndex={0}
      aria-labelledby={labelId}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault()
          go(-1)
        }
        if (event.key === "ArrowRight") {
          event.preventDefault()
          go(1)
        }
      }}
    >
      <div className="flex items-end justify-between gap-4">
        <h3 id={labelId} className="text-lg font-semibold">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground">
          {index + 1} / {items.length}
        </p>
      </div>

      <figure className="mt-4 overflow-hidden rounded-xl border border-border bg-muted">
        <div className="relative aspect-[4/3] bg-neutral-900">
          {current.kind === "video" ? (
            <video
              key={current.src}
              className="h-full w-full object-contain"
              controls
              playsInline
              preload="metadata"
              poster={current.poster}
              aria-label={current.alt}
            >
              <source src={current.src} type="video/mp4" />
            </video>
          ) : (
            <img
              src={current.src}
              alt={current.alt}
              className="h-full w-full object-contain"
            />
          )}
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-background/85 p-2 shadow-md backdrop-blur-sm transition hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Previous photo"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/85 p-2 shadow-md backdrop-blur-sm transition hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Next photo"
              >
                <ChevronRight className="size-5" />
              </button>
            </>
          )}
        </div>
        <figcaption className="px-4 py-3 text-sm text-muted-foreground">
          {current.caption}
        </figcaption>
      </figure>

      <div
        className="mt-3 flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
        role="list"
        aria-label={`${title} thumbnails`}
      >
        {items.map((item, itemIndex) => {
          const thumbSrc = item.kind === "video" ? item.poster : item.src
          const selected = itemIndex === index
          return (
            <button
              key={`${item.kind}-${item.src}`}
              type="button"
              role="listitem"
              onClick={() => setIndex(itemIndex)}
              aria-label={item.alt}
              aria-current={selected ? "true" : undefined}
              className={cn(
                "relative h-16 w-20 shrink-0 overflow-hidden rounded-md border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:h-20 md:w-28",
                selected
                  ? "border-primary ring-2 ring-primary/40"
                  : "border-border opacity-80 hover:opacity-100",
              )}
            >
              <img
                src={thumbSrc}
                alt=""
                className="h-full w-full object-cover"
              />
              {item.kind === "video" && (
                <span className="absolute inset-x-0 bottom-0 bg-neutral-900/70 py-0.5 text-center text-[10px] font-medium text-white">
                  Video
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
