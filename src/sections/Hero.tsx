import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-700 text-white"
    >
      <div className="mx-auto max-w-4xl px-4 text-center md:px-8">
        <Badge
          variant="secondary"
          className="mb-6 bg-white/10 text-white hover:bg-white/20"
        >
          Sustainable · Affordable · Philippine-Made
        </Badge>

        <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
          Sustainable Building Blocks Made from Philippine Rice Husks
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-300 md:text-xl">
          BioBuilds produces eco-friendly ricecrete blocks — turning abundant
          agricultural waste into high-performance, affordable building materials
          for the Philippine construction industry.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Button size="lg" asChild>
            <a href="#contact">Contact Us</a>
          </Button>
          <Button
            variant="outline"
            size="lg"
            asChild
            className="border-white/30 text-white hover:bg-white/10 hover:text-white"
          >
            <a href="#benefits">Learn More</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
