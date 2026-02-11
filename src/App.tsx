import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { Hero } from "@/sections/Hero"
import { PlaceholderSection } from "@/sections/Placeholder"

export function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <PlaceholderSection id="benefits" title="Benefits" />
        <PlaceholderSection id="product" title="The Product" />
        <PlaceholderSection id="why-rice" title="Why Rice Husks?" />
        <PlaceholderSection id="about" title="About BioBuilds" />
        <PlaceholderSection id="contact" title="Contact Us" />
      </main>
      <Footer />
    </>
  )
}

export default App
