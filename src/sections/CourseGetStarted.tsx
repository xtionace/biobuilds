import { Section } from "@/components/Section"
import { Button } from "@/components/ui/button"

export function CourseGetStarted() {
  return (
    <Section id="get-started" variant="dark">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
          Ready to Start Learning?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-300">
          This course is currently in development. Get notified when it launches
          and be among the first to learn digital design for sustainable
          building.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button size="lg" asChild>
            <a href="mailto:sales@biobuildsystems.com">Contact Us for Updates</a>
          </Button>
          <Button
            variant="outline"
            size="lg"
            asChild
            className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
          >
            <a href="/#product">Learn About Our Eco Blocks</a>
          </Button>
        </div>
      </div>
    </Section>
  )
}
