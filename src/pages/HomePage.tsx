import { Hero } from "@/sections/Hero"
import { Benefits } from "@/sections/Benefits"
import { Product } from "@/sections/Product"
import { WhyRice } from "@/sections/WhyRice"
import { About } from "@/sections/About"
import { Contact } from "@/sections/Contact"

export function HomePage() {
  return (
    <>
      <Hero />
      <Benefits />
      <Product />
      <WhyRice />
      <About />
      <Contact />
    </>
  )
}
