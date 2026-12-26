import { usePageTitle } from "@/hooks/usePageTitle"
import { Hero } from "@/sections/Hero"
import { ProjectsShowcase } from "@/sections/ProjectsShowcase"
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
      <ProjectsShowcase />
      <Benefits />
      <CourseBanner />
      <Product />
      <WhyRice />
      <About />
      <Contact />
    </>
  )
}
