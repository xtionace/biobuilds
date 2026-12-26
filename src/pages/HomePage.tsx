import { usePageTitle } from "@/hooks/usePageTitle"
import { Hero } from "@/sections/Hero"
import { SystemsStrip } from "@/sections/SystemsStrip"
import { ProjectsShowcase } from "@/sections/ProjectsShowcase"
import { FeaturedFilm } from "@/sections/FeaturedFilm"
import { MediaShowcase } from "@/sections/MediaShowcase"
import { Benefits } from "@/sections/Benefits"
import { CourseBanner } from "@/sections/CourseBanner"
import { Product } from "@/sections/Product"
import { WhyRice } from "@/sections/WhyRice"
import { About } from "@/sections/About"
import { Contact } from "@/sections/Contact"

export function HomePage() {
  usePageTitle()

  return (
    <>
      <Hero />
      <SystemsStrip />
      <ProjectsShowcase />
      <FeaturedFilm variant="muted" />
      <MediaShowcase />
      <Benefits />
      <CourseBanner />
      <Product />
      <WhyRice />
      <About />
      <Contact />
    </>
  )
}
