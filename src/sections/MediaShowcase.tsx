import { Section } from "@/components/Section"
import { VideoCard } from "@/components/ui/video-card"
import { Badge } from "@/components/ui/badge"
import {
  fireTestPoster,
  clip11Poster,
  clip08Poster,
  clip10Poster,
  videos,
} from "@/assets"

const showcaseClips = [
  {
    src: videos.clip08,
    poster: clip08Poster,
    caption: "A rice-husk fiber block being handled in a workshop press frame.",
    aspectRatio: "video" as const,
  },
  {
    src: videos.clip10,
    poster: clip10Poster,
    caption: "Hills, palms, and grass under a cloudy sky.",
    aspectRatio: "video" as const,
  },
  {
    src: videos.fireTestDemo,
    poster: fireTestPoster,
    caption: "A torch held against the face of a rice-husk fiber block.",
    aspectRatio: "portrait" as const,
  },
  {
    src: videos.clip11,
    poster: clip11Poster,
    caption:
      "A cast wall face showing formwork board texture, with rice-husk fiber visible in a joint.",
    aspectRatio: "portrait" as const,
  },
]

export function MediaShowcase() {
  return (
    <Section id="media">
      <div className="text-center">
        <Badge variant="secondary" className="mb-4">
          Video gallery
        </Badge>
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Clips from the workshop and site
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Short clips of block handling, a torch on a rice-husk block, a formed
          wall face, and the hills around the work.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {showcaseClips.map((clip) => (
          <VideoCard
            key={clip.src}
            src={clip.src}
            poster={clip.poster}
            caption={clip.caption}
            aspectRatio={clip.aspectRatio}
            className="h-full"
          />
        ))}
      </div>
    </Section>
  )
}
