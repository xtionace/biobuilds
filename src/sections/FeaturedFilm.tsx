import { Section } from "@/components/Section"
import { Badge } from "@/components/ui/badge"
import { AnimatedSection } from "@/components/ui/animated-section"
import { YoutubeEmbed } from "@/components/YoutubeEmbed"
import { featuredVideo } from "@/data/featured-video"

interface FeaturedFilmProps {
  variant?: "default" | "muted"
}

export function FeaturedFilm({ variant = "muted" }: FeaturedFilmProps) {
  return (
    <Section id="film" variant={variant}>
      <AnimatedSection>
        <div className="text-center">
          <Badge variant="secondary" className="mb-4">
            From the build
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            {featuredVideo.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            A short film from BioBuild Systems in San Carlos City, showing
            bamboo, lime, and rice-husk walls on the work in progress.
          </p>
        </div>
      </AnimatedSection>
      <YoutubeEmbed className="mx-auto mt-8 max-w-4xl" />
    </Section>
  )
}
