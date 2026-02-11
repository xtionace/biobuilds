import { Section } from "@/components/Section"
import { VideoCard } from "@/components/ui/video-card"
import {
  fireTestPoster,
  clip11Poster,
  clip08Poster,
  clip10Poster,
  videos,
} from "@/assets"

const showcaseClips = [
  {
    src: videos.fireTestDemo,
    poster: fireTestPoster,
    caption: "Fire Resistance Test",
  },
  {
    src: videos.clip11,
    poster: clip11Poster,
    caption: "Construction Progress",
  },
  {
    src: videos.clip08,
    poster: clip08Poster,
    caption: "Product Demo",
  },
  {
    src: videos.clip10,
    poster: clip10Poster,
    caption: "Building Process",
  },
] as const

export function MediaShowcase() {
  return (
    <Section id="media">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          See It In Action
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Watch how BioBuilds eco blocks perform in real-world conditions — from
          fire resistance testing to on-site construction.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {showcaseClips.map((clip) => (
          <VideoCard
            key={clip.src}
            src={clip.src}
            poster={clip.poster}
            caption={clip.caption}
            aspectRatio="portrait"
            className="h-full"
          />
        ))}
      </div>
    </Section>
  )
}
