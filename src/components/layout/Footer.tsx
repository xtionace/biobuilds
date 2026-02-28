import { Link } from "react-router-dom"
import { MapPin, Phone, Mail } from "lucide-react"
import { Logo } from "@/components/Logo"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Benefits", href: "/#benefits" },
  { label: "Product", href: "/#product" },
  { label: "Why Rice Husks", href: "/#why-rice" },
  { label: "Courses", href: "/learn" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const

const courseLinks = [
  { label: "All Courses", to: "/learn" },
  { label: "Building with Bamboo & Ecocrete", to: "/learn/building" },
  { label: "3D Design for Natural Building", to: "/learn/design" },
] as const


export function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-200">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Logo inverted showTagline />
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-300">
              Quick Links
            </h3>
            <nav aria-label="Quick links" className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-neutral-400 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Courses Column */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-300">
              Courses
            </h3>
            <nav aria-label="Courses" className="flex flex-col gap-2">
              {courseLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm text-neutral-400 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info Column */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-300">
              Contact
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-neutral-400">
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0" />
                <a
                  href="tel:+17015817578"
                  className="transition-colors hover:text-white"
                >
                  +1 (701) 581-7578
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0" />
                <a
                  href="mailto:sales@biobuildsystems.com"
                  className="transition-colors hover:text-white"
                >
                  sales@biobuildsystems.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0" />
                <span>San Carlos City, Negros Occidental</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-neutral-700 pt-8 text-center text-sm text-neutral-500">
          &copy; {new Date().getFullYear()} BioBuilds. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
