import { usePageTitle } from "@/hooks/usePageTitle"
import { Hero } from "@/sections/Hero"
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
      <Benefits />
      <CourseBanner />
      <Product />
      <WhyRice />
      <About />
      <Contact />
    </>
  )
}
