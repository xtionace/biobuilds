import type { LucideIcon } from "lucide-react"
import { useRef, useCallback } from "react"
import {
  Wheat,
  Droplets,
  Boxes,
  ChevronLeft,
  ChevronRight,
  Puzzle,
  Timer,
  Ban,
  Ruler,
} from "lucide-react"
import { Section } from "@/components/Section"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/ui/animated-section"

import {
  clip08Poster,
  clip09Poster,
  fireTest2Poster,
  photo01,
  photo04,
  photo17,
  photoHeic1111,
} from "@/assets"

// ─── Types ──────────────────────────────────────────────────────────────────

interface ManufacturingStep {
  step: number
  icon: LucideIcon
  title: string
  description: string
}

interface DryFitAdvantage {
  icon: LucideIcon
  title: string
  description: string
}

// ─── Data ───────────────────────────────────────────────────────────────────

const manufacturingSteps: ManufacturingStep[] = [
  {
    step: 1,
    icon: Wheat,
    title: "Rice Husks",
    description:
      "Abundant agricultural waste from local rice mills — 4 million tons available annually.",
  },
  {
    step: 2,
    icon: Droplets,
    title: "Natural Lime Binder",
    description:
      "Mixed with natural lime and water to create a strong, carbon-absorbing composite.",
  },
  {
    step: 3,
    icon: Boxes,
    title: "Eco Blocks",
    description:
      "Pressed and cured into precision building blocks ready for construction.",
  },
]

const dryFitAdvantages: DryFitAdvantage[] = [
  {
    icon: Puzzle,
    title: "Interlocking Shape",
    description:
      "Precision-molded blocks slot together without mortar — the geometry of each block creates a stable, self-aligning wall system.",
  },
  {
    icon: Timer,
    title: "Faster Construction",
    description:
      "No mixing, no curing time between courses. Workers stack blocks directly, cutting wall assembly time significantly.",
  },
  {
    icon: Ban,
    title: "No Mortar On Site",
    description:
      "Eliminates the need for cement, sand, and water mixing on site — reducing material costs, waste, and cleanup.",
  },
  {
    icon: Ruler,
    title: "Consistent Results",
    description:
      "Factory-pressed blocks ensure uniform dimensions. Dry-fit walls are straight and level without relying on mason skill.",
  },
]

// ─── Component ──────────────────────────────────────────────────────────────

export function Product() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const images = [
    { src: photo01, alt: "BioBuilds eco block construction" },
    { src: photo04, alt: "Fire resistance test with butane torch" },
    { src: photo17, alt: "BioBuilds finished structure" },
    { src: fireTest2Poster, alt: "Fire test demonstration" },
    { src: clip08Poster, alt: "Block manufacturing process" },
    { src: clip09Poster, alt: "Eco block production" },
    { src: photoHeic1111, alt: "Ricecrete block detail" },
  ]

  const scroll = useCallback((direction: "left" | "right") => {
    if (!scrollRef.current) return
    const scrollAmount = scrollRef.current.clientWidth * 0.7
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    })
  }, [])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault()
        scroll("left")
      } else if (e.key === "ArrowRight") {
        e.preventDefault()
        scroll("right")
      }
    },
    [scroll],
  )

  return (
    <Section id="product" variant="muted">
      {/* Block 1 — Section Header */}
      <div className="text-center">
        <Badge variant="secondary" className="mb-4">
          Our Technology
        </Badge>
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Our Building Systems
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          A complete natural building approach — from bamboo structural
          framing and cast-in-place ecocrete walls to interlocking eco
          blocks and Bingo Roof insulation. Every component designed to
          work together.
        </p>
      </div>

      {/* Block 2 — Product Image Carousel */}
      <div className="mt-12 -mx-4 md:-mx-8 lg:-mx-16">
        {/* Image scroll area + arrows (arrows centered on images only) */}
        <div className="relative">
          <div
            ref={scrollRef}
            tabIndex={0}
            role="region"
            aria-label="Product photo gallery"
            onKeyDown={handleKeyDown}
            className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory px-4 pb-4 scrollbar-hide focus:outline-none focus-visible:ring-2 focus-visible:ring-ring md:px-8 lg:px-16"
          >
            {images.map((img) => (
              <div
                key={img.alt}
                className="w-72 flex-shrink-0 snap-center md:w-80 lg:w-96"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-xl object-cover shadow-md"
                />
              </div>
            ))}
          </div>
          {/* Arrow buttons */}
          <button
            type="button"
            onClick={() => scroll("left")}
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-3 shadow-md backdrop-blur-sm transition hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label="Previous image"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-3 shadow-md backdrop-blur-sm transition hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label="Next image"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>

      {/* Block 3 — How It's Made */}
      <AnimatedSection>
        <div className="mt-16">
          <h3 className="text-center text-2xl font-bold tracking-tight">
            How They're Made
          </h3>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {manufacturingSteps.map((step) => (
              <div key={step.title} className="text-center">
                <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary/10">
                  <step.icon className="size-8 text-primary" />
                </div>
                <div className="mt-2 text-sm font-semibold text-primary">
                  Step {step.step}
                </div>
                <h4 className="mt-1 text-lg font-semibold">{step.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Block 4 — Dry-Fit Construction */}
      <AnimatedSection>
        <div className="mt-16">
          <h3 className="text-center text-2xl font-bold tracking-tight">
            Dry-Fit Construction
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
            Eco blocks are shaped to interlock without mortar. Just stack, align,
            and build — no mixing, no mess, no wasted time on site.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {dryFitAdvantages.map((advantage) => (
              <Card key={advantage.title}>
                <CardContent className="flex gap-4 pt-6">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <advantage.icon className="size-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{advantage.title}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {advantage.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Block 6 — CTA */}

      <div className="mt-12 text-center">
        <Button size="lg" asChild>
          <a href="#contact">Start Your Project</a>
        </Button>
      </div>
    </Section>
  )
}
