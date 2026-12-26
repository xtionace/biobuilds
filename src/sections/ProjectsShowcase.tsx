import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { Section } from "@/components/Section"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/ui/animated-section"
import { projects } from "@/data/projects"

export function ProjectsShowcase() {
  return (
    <Section id="projects">
      <AnimatedSection>
        <div className="text-center">
          <Badge variant="secondary" className="mb-4">
            Real builds
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Projects in San Carlos City
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Circle House uses preformed FiberCrete blocks. Dirty Kitchen uses
            cast-in-place FiberCrete walls around a bamboo frame. Both are
            finished with breathable lime plaster and lime wash.
          </p>
        </div>
      </AnimatedSection>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"
          >
            <Link
              to={`/projects#${project.slug}`}
              className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <img
                src={project.cover.src}
                alt={project.cover.alt}
                className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </Link>
            <div className="p-5">
              <Badge variant="secondary">{project.technology}</Badge>
              <h3 className="mt-3 text-xl font-semibold">
                <Link
                  to={`/projects#${project.slug}`}
                  className="rounded-sm hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {project.name}
                </Link>
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {project.summary}
              </p>
              <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                {project.facts.map((fact) => (
                  <li key={fact} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {project.highlights.map((photo) => (
                  <Link
                    key={photo.src}
                    to={`/projects#${project.slug}`}
                    className="overflow-hidden rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </Link>
                ))}
              </div>
              <Button variant="outline" className="mt-5 w-full sm:w-auto" asChild>
                <Link to={`/projects#${project.slug}`}>
                  View {project.name}
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Button size="lg" asChild>
          <Link to="/projects">
            See all projects
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
    </Section>
  )
}
