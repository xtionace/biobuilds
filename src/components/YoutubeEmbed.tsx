import { useState } from "react"
import { featuredVideo } from "@/data/featured-video"

interface YoutubeEmbedProps {
  className?: string
}

export function YoutubeEmbed({ className }: YoutubeEmbedProps) {
  const [embedSrc, setEmbedSrc] = useState<string>(featuredVideo.nocookieEmbedUrl)

  return (
    <figure className={className}>
      <div className="aspect-video overflow-hidden rounded-xl border border-border bg-neutral-900 shadow-sm">
        <iframe
          className="size-full"
          src={embedSrc}
          title={featuredVideo.title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          onError={() => {
            if (embedSrc !== featuredVideo.fallbackEmbedUrl) {
              setEmbedSrc(featuredVideo.fallbackEmbedUrl)
            }
          }}
        />
      </div>
      <figcaption className="mt-3 text-center text-sm text-muted-foreground">
        {featuredVideo.title}.{" "}
        <a
          href={featuredVideo.watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Watch on YouTube
        </a>
      </figcaption>
    </figure>
  )
}
