import { Section } from "@/components/Section"
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Laptop, Paintbrush, PenTool } from "lucide-react"
import type { LucideIcon } from "lucide-react"

interface Tool {
  name: string
  tagline: string
  description: string
  features: string[]
  bestFor: string
  icon: LucideIcon
  href: string
}

const tools: Tool[] = [
  {
    name: "SketchUp Free",
    tagline: "Intuitive 3D Modeling",
    description:
      "The most beginner-friendly 3D modeling tool, perfect for quickly prototyping bamboo structures and building concepts. Browser-based — no installation required.",
    features: [
      "Intuitive push/pull interface",
      "Extensive 3D Warehouse library",
      "Quick bamboo framework prototyping",
      "Browser-based, works anywhere",
    ],
    bestFor: "Initial design concepts and bamboo frameworks",
    icon: Laptop,
    href: "https://www.sketchup.com/plans-and-pricing/sketchup-free",
  },
  {
    name: "Blender",
    tagline: "Professional Visualization",
    description:
      "Industry-standard 3D creation suite that's 100% free. Create stunning photorealistic renderings of your bamboo and ricecrete designs for presentations.",
    features: [
      "Photorealistic rendering engine",
      "Advanced material and texture systems",
      "Animation and walkthrough creation",
      "Professional-grade, completely free",
    ],
    bestFor: "Client presentations and marketing visuals",
    icon: Paintbrush,
    href: "https://www.blender.org/",
  },
  {
    name: "FreeCAD",
    tagline: "Parametric CAD Design",
    description:
      "Open-source parametric CAD modeler for generating accurate 2D technical drawings that builders and contractors need for construction.",
    features: [
      "Parametric modeling engine",
      "2D technical drawing generation",
      "Architecture and BIM workflows",
      "Export for builders and contractors",
    ],
    bestFor: "Construction documents and engineering drawings",
    icon: PenTool,
    href: "https://www.freecad.org/",
  },
]

export function ToolsOverview() {
  return (
    <Section id="tools">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          Free Tools You'll Master
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          All three tools are free to use — covering the complete design workflow
          from concept to construction documents.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {tools.map((tool) => (
          <Card key={tool.name} className="flex h-full flex-col">
            <CardHeader>
              <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10">
                <tool.icon className="size-5 text-primary" />
              </div>
              <CardTitle>{tool.name}</CardTitle>
              <CardDescription>{tool.tagline}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col">
              <p className="text-sm text-muted-foreground">
                {tool.description}
              </p>
              <ul className="mt-4 space-y-1">
                {tool.features.map((feature) => (
                  <li
                    key={feature}
                    className="text-sm text-muted-foreground before:mr-2 before:content-['✓']"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-4">
                <Badge variant="secondary" className="mb-3">
                  Best for: {tool.bestFor}
                </Badge>
                <div>
                  <Button variant="outline" size="sm" asChild>
                    <a
                      href={tool.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Learn More
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  )
}
