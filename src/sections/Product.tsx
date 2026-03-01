import type { LucideIcon } from "lucide-react"
import { useRef, useCallback, useState, useEffect } from "react"
import {
  Shield,
  Flame,
  Thermometer,
  TreeDeciduous,
  Wheat,
  Droplets,
  Boxes,
  Home,
  Building2,
  Layers,
  School,
  Warehouse,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { Section } from "@/components/Section"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/ui/animated-section"
import { cn } from "@/lib/utils"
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

interface ProductSpec {
  icon: LucideIcon
  label: string
  value: string
  note?: string
}

interface UseCase {
  icon: LucideIcon
  label: string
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

const productSpecs: ProductSpec[] = [
  {
    icon: Shield,
    label: "Compressive Strength",
    value: "3.5–5.0 MPa",
    note: "Suitable for non-load-bearing walls",
  },
  {
    icon: Flame,
    label: "Fire Rating",
    value: "Non-combustible",
    note: "Inherent lime-based fire resistance",
  },
  {
    icon: TreeDeciduous,
    label: "Carbon Impact",
    value: "Net-negative CO₂",
    note: "Sequesters carbon during curing",
  },
]

const useCases: UseCase[] = [
  { icon: Home, label: "Residential Homes" },
  { icon: Building2, label: "Commercial Buildings" },
  { icon: Layers, label: "Partition Walls" },
  { icon: Thermometer, label: "Insulation Walls" },
  { icon: School, label: "Schools & Public Buildings" },
  { icon: Warehouse, label: "Warehouse & Industrial" },
]

// ─── Component ──────────────────────────────────────────────────────────────

export function Product() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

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

  const scrollToIndex = useCallback((index: number) => {
    if (!scrollRef.current) return
    const children = scrollRef.current.children
    if (children[index]) {
      ;(children[index] as HTMLElement).scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      })
    }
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

  // Track active image via scroll position
  useEffect(() => {
    const container = scrollRef.current
    if (!container) return

    let rafId: number
    const handleScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        const children = container.children
        const containerRect = container.getBoundingClientRect()
        const containerCenter = containerRect.left + containerRect.width / 2
        let closestIndex = 0
        let closestDistance = Infinity

        for (let i = 0; i < children.length; i++) {
          const child = children[i] as HTMLElement
          const childRect = child.getBoundingClientRect()
          const childCenter = childRect.left + childRect.width / 2
          const distance = Math.abs(childCenter - containerCenter)
          if (distance < closestDistance) {
            closestDistance = distance
            closestIndex = i
          }
        }

        setActiveIndex(closestIndex)
      })
    }

    container.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      container.removeEventListener("scroll", handleScroll)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <Section id="product" variant="muted">
      {/* Block 1 — Section Header */}
      <div className="text-center">
        <Badge variant="secondary" className="mb-4">
          Ricecrete Technology
        </Badge>
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          The Eco Block
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          High-performance building blocks made from rice husks and lime — a
          sustainable, affordable alternative to traditional concrete hollow
          blocks.
        </p>
      </div>

      {/* Block 5 — Product Image Carousel */}
      <div className="relative mt-12 -mx-4 md:-mx-8 lg:-mx-16">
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
          className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2 shadow-md backdrop-blur-sm transition hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          aria-label="Previous image"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => scroll("right")}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2 shadow-md backdrop-blur-sm transition hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          aria-label="Next image"
        >
          <ChevronRight className="size-5" />
        </button>
        {/* Pagination dots */}
        <div className="mt-4 flex justify-center gap-2">
          {images.map((img, i) => (
            <button
              key={img.alt}
              type="button"
              onClick={() => scrollToIndex(i)}
              className={cn(
                "size-2.5 rounded-full transition-colors",
                i === activeIndex
                  ? "bg-primary"
                  : "bg-muted-foreground/30 hover:bg-muted-foreground/50",
              )}
              aria-label={`Go to image ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Block 2 — How It's Made */}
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

      {/* Block 3 — Product Specifications */}
      <AnimatedSection>
        <div className="mt-16">
          <h3 className="text-center text-2xl font-bold tracking-tight">
            Product Specifications
          </h3>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {productSpecs.map((spec) => (
              <Card key={spec.label}>
                <CardHeader>
                  <spec.icon className="mb-2 size-8 text-primary" />
                  <CardTitle>{spec.label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xl font-bold">{spec.value}</p>
                  {spec.note && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {spec.note}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Block 4 — Use Cases */}
      <AnimatedSection>
        <div className="mt-16">
          <h3 className="text-center text-2xl font-bold tracking-tight">
            Where To Use Eco Blocks
          </h3>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {useCases.map((useCase) => (
              <div
                key={useCase.label}
                className="flex flex-col items-center gap-2 rounded-xl border bg-card p-4 text-center shadow-sm"
              >
                <useCase.icon className="size-8 text-primary" />
                <span className="text-sm font-medium">{useCase.label}</span>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Block 6 — CTA */}
      <div className="mt-12 text-center">
        <Button size="lg" asChild>
          <a href="#contact">Contact for Pricing</a>
        </Button>
      </div>
    </Section>
  )
}
