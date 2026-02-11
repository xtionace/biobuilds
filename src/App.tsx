import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { Hero } from "@/sections/Hero"
import { Benefits } from "@/sections/Benefits"
import { Product } from "@/sections/Product"
import { WhyRice } from "@/sections/WhyRice"
import { About } from "@/sections/About"
import { Contact } from "@/sections/Contact"

export function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Product />
        <WhyRice />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
