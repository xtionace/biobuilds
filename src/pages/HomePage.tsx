import { usePageTitle } from "@/hooks/usePageTitle"
import { Hero } from "@/sections/Hero"
import { Benefits } from "@/sections/Benefits"
import { MediaShowcase } from "@/sections/MediaShowcase"
import { CourseBanner } from "@/sections/CourseBanner"
import { Product } from "@/sections/Product"
import { WhyRice } from "@/sections/WhyRice"
import { Testimonials } from "@/sections/Testimonials"
import { About } from "@/sections/About"
import { Contact } from "@/sections/Contact"

export function HomePage() {
  usePageTitle()

  return (
    <>
      <Hero />
      <Benefits />
      <MediaShowcase />
      <CourseBanner />
      <Product />
      <WhyRice />
      <Testimonials />
      <About />
      <Contact />
    </>
  )
}
