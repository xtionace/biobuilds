import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CourseBanner() {
  return (
    <section className="bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-900 px-4 py-12 md:px-8 md:py-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center md:flex-row md:text-left">
        <div className="flex-1">
          <p className="mb-1 text-sm font-semibold uppercase tracking-wider text-primary">
            Free Courses
          </p>
          <h2 className="text-2xl font-bold text-white md:text-3xl">
            Learn to Design &amp; Build with Natural Materials
          </h2>
          <p className="mt-2 max-w-xl text-neutral-400">
            Two self-paced courses — hands-on construction with bamboo &amp;
            ecocrete, or 3D design using SketchUp, Blender, and FreeCAD.
          </p>
        </div>
        <Button size="lg" asChild className="shrink-0">
          <Link to="/learn">
            Browse Courses
            <ArrowRight className="ml-2 size-4" />
          </Link>
        </Button>
      </div>
    </section>
  )
}
