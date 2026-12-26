import { Link } from "react-router-dom"
import { MapPin } from "lucide-react"
import { usePageTitle } from "@/hooks/usePageTitle"
import { Section } from "@/components/Section"
import { ProjectGallery } from "@/components/ProjectGallery"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimatedSection } from "@/components/ui/animated-section"
import { FeaturedFilm } from "@/sections/FeaturedFilm"
import { circleHouse, dirtyKitchen, projects } from "@/data/projects"

export function ProjectsPage() {
  usePageTitle(
    "Projects",
    "Real BioBuilds projects in San Carlos City, Philippines: Circle House with preformed FiberCrete blocks, and Dirty Kitchen with cast-in-place FiberCrete walls.",
  )

  return (
    <>
      <section className="relative flex min-h-[36vh] items-center justify-center bg-section-dark py-16 text-section-dark-foreground md:py-20">
        <div
          className="absolute inset-0 z-[1] opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle, currentColor 0.8px, transparent 0.8px)",
            backgroundSize: "4px 4px",
          }}
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center md:px-8">
          <Badge className="mb-6 bg-section-dark-foreground/10 text-section-dark-foreground hover:bg-section-dark-foreground/20">
            Built in San Carlos City
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            Projects
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-section-dark-foreground/70">
            Two real builds in San Carlos City, Negros Occidental: Circle House,
            laid up from preformed rice-husk fiber blocks, and Dirty Kitchen,
            with cast-in-place FiberCrete walls around a bamboo frame.
          </p>
        </div>
      </section>

      <FeaturedFilm variant="default" />

      <Section>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <a
              key={project.slug}
              href={`#${project.slug}`}
              className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <img
                src={project.cover.src}
                alt={project.cover.alt}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-5">
                <Badge variant="secondary">{project.technology}</Badge>
                <h2 className="mt-3 text-2xl font-bold tracking-tight">
                  {project.name}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {project.summary}
                </p>
              </div>
            </a>
          ))}
        </div>
      </Section>

      <Section variant="muted" id="technologies">
        <AnimatedSection>
          <div className="text-center">
            <Badge variant="secondary" className="mb-4">
              Two ways to build the wall
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Preformed blocks and cast-in-place walls
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Both walls use rice-husk fiber and a natural lime binder. They
              differ in where the wall is made, and both are built to work with
              a bamboo frame and a breathable lime finish.
            </p>
          </div>
        </AnimatedSection>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Preformed FiberCrete blocks</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>
                Blocks are molded and cured before they reach the wall. On
                Circle House, curved hollow units were carried to the circular
                wall and laid in courses.
              </p>
              <p>
                This approach fits a planned shape — here, a round building —
                because each block is formed to the curve before it is set.
                Crews can see the wall rise course by course.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Cast-in-place FiberCrete</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>
                The same kind of rice-husk and lime mix is placed on site.
                Reusable formwork holds the wall while the mix is hand-tamped
                around the bamboo frame, so the wall is monolithic rather than
                stacked.
              </p>
              <p>
                Dirty Kitchen uses this method. The frame and roof can go up
                first, then the walls are formed in place inside the formwork.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Bamboo framing</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <p>
                Both projects sit with bamboo. On the Dirty Kitchen site, bamboo
                posts stand on concrete footings and bamboo poles form the roof.
                Circle House photos show bamboo poles around the round wall
                while the blocks are laid and plastered. The bamboo is the
                frame; the FiberCrete is the wall.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Breathable lime finishes</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <p>
                FiberCrete walls are finished with breathable lime plaster and
                lime wash. Circle House is shown after that plaster coat. The
                finish stays lime-based so the wall can still dry.
              </p>
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section id={circleHouse.slug}>
        <ProjectFeature project={circleHouse} />
      </Section>

      <Section id={dirtyKitchen.slug} variant="muted">
        <ProjectFeature project={dirtyKitchen} />
      </Section>

      <Section>
        <div className="rounded-xl border border-border bg-card px-6 py-10 text-center md:px-12">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
            Planning a similar build?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Tell us about the site, the wall type you have in mind, and whether
            you want preformed blocks or cast-in-place walls.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <Link to="/#contact">Start a conversation</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/">Back to home</Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  )
}

function ProjectFeature({
  project,
}: {
  project: typeof circleHouse
}) {
  return (
    <article>
      <div className="max-w-3xl">
        <Badge variant="secondary">{project.technology}</Badge>
        <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
          {project.name}
        </h2>
        <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="size-4 shrink-0" />
          {project.location}
        </p>
        <p className="mt-4 text-muted-foreground">{project.summary}</p>
        <ul className="mt-4 space-y-3 text-muted-foreground">
          {project.details.map((detail) => (
            <li key={detail} className="pl-0">
              {detail}
            </li>
          ))}
        </ul>
      </div>
      <ProjectGallery title={`${project.name} gallery`} items={project.gallery} />
    </article>
  )
}
