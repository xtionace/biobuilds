import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { Hero } from "@/sections/Hero"
import { Benefits } from "@/sections/Benefits"
import { Product } from "@/sections/Product"
import { PlaceholderSection } from "@/sections/Placeholder"

export function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Product />
        <PlaceholderSection id="why-rice" title="Why Rice Husks?" />
        <PlaceholderSection id="about" title="About BioBuilds" variant="dark" />
        <PlaceholderSection id="contact" title="Contact Us" />
      </main>
      <Footer />
    </>
  )
}

export default App
