import { Section } from "@/components/Section"
import {
  Wrench,
  TreePalm,
  HardHat,
  Camera,
  FileText,
  Sprout,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface Outcome {
  icon: LucideIcon
  title: string
  description: string
}

const outcomes: Outcome[] = [
  {
    icon: Wrench,
    title: "Master 3 Free Professional Tools",
    description:
      "SketchUp for intuitive modeling, Blender for photorealistic visualization, and FreeCAD for precise technical drawings.",
  },
  {
    icon: TreePalm,
    title: "Design Bamboo Structures Digitally",
    description:
      "Create accurate 3D models of bamboo frameworks, joints, and connections ready for real-world construction.",
  },
  {
    icon: HardHat,
    title: "Plan Cast-in-Place Ricecrete Projects",
    description:
      "Design formwork, calculate volumes, and create pour sequences for ricecrete walls and structures.",
  },
  {
    icon: Camera,
    title: "Render Photorealistic Visualizations",
    description:
      "Produce beautiful renderings to impress clients, stakeholders, and community members with your designs.",
  },
  {
    icon: FileText,
    title: "Generate Construction Documents",
    description:
      "Export technical drawings, dimensions, and material lists that builders and contractors can work from.",
  },
  {
    icon: Sprout,
    title: "Apply Sustainable Design Principles",
    description:
      "Understand material properties, structural considerations, and eco-friendly building practices for natural materials.",
  },
]

export function CourseOutcomes() {
  return (
    <Section id="outcomes" variant="muted">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          What You'll Learn
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          By the end of this course, you'll have the skills to digitally design
          and visualize sustainable building projects from start to finish.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        {outcomes.map((outcome) => (
          <div key={outcome.title} className="flex gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <outcome.icon className="size-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold">{outcome.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {outcome.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
