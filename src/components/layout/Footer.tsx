import { Link } from "react-router-dom"
import { MapPin, Phone, Mail } from "lucide-react"
import { Logo } from "@/components/Logo"
import { CopyTextButton } from "@/components/CopyTextButton"
import { withBase } from "@/lib/base-url"

const SALES_EMAIL = "sales@biobuildsystems.com"

const routeLinks = [
  { label: "Home", to: "/" },
] as const

const hashLinks = [
  { label: "Benefits", href: withBase("/#benefits") },
  { label: "Product", href: withBase("/#product") },
  { label: "Why Rice Husks", href: withBase("/#why-rice") },
  { label: "About", href: withBase("/#about") },
  { label: "Contact", href: withBase("/#contact") },
] as const

const courseLinks = [
  { label: "All Courses", to: "/learn" },
  { label: "Building with Bamboo & Ecocrete", to: "/learn/building" },
  { label: "3D Design for Natural Building", to: "/learn/design" },
] as const


export function Footer() {
  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Logo inverted showTagline />
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-footer-foreground">
              Quick Links
            </h3>
            <nav aria-label="Quick links" className="flex flex-col gap-1">
              {routeLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="rounded-sm py-2 text-sm text-footer-muted transition-colors hover:text-footer-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-footer"
                >
                  {link.label}
                </Link>
              ))}
              {hashLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-sm py-2 text-sm text-footer-muted transition-colors hover:text-footer-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-footer"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Courses Column */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-footer-foreground">
              Courses
            </h3>
            <nav aria-label="Courses" className="flex flex-col gap-1">
              {courseLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="rounded-sm py-2 text-sm text-footer-muted transition-colors hover:text-footer-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-footer"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info Column */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-footer-foreground">
              Contact
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-footer-muted">
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0" />
                <a
                  href="tel:+17015817578"
                  className="rounded-sm py-2 transition-colors hover:text-footer-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-footer"
                >
                  +1 (701) 581-7578
                </a>
              </li>
              <li className="flex flex-wrap items-center gap-2">
                <Mail className="size-4 shrink-0" />
                <a
                  href={withBase("/#contact")}
                  className="rounded-sm py-2 transition-colors hover:text-footer-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-footer"
                >
                  {SALES_EMAIL}
                </a>
                <CopyTextButton
                  text={SALES_EMAIL}
                  variant="ghost"
                  className="h-7 text-footer-muted hover:text-footer-foreground"
                />
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0" />
                <span>San Carlos City, Negros Occidental, Philippines</span>
              </li>
            </ul>
            {/* Social links — hidden until real URLs are provided
            <div className="mt-4 flex items-center gap-3">
              <a href="https://facebook.com" aria-label="Facebook (opens in new tab)" target="_blank" rel="noopener noreferrer" className="rounded-sm text-footer-muted transition-colors hover:text-footer-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-footer">
                <Facebook className="size-5" />
              </a>
              <a href="https://instagram.com" aria-label="Instagram (opens in new tab)" target="_blank" rel="noopener noreferrer" className="rounded-sm text-footer-muted transition-colors hover:text-footer-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-footer">
                <Instagram className="size-5" />
              </a>
              <a href="https://youtube.com" aria-label="YouTube (opens in new tab)" target="_blank" rel="noopener noreferrer" className="rounded-sm text-footer-muted transition-colors hover:text-footer-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-footer">
                <Youtube className="size-5" />
              </a>
            </div>
            */}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-footer-border pt-8 text-center text-sm text-footer-muted">
          &copy; {new Date().getFullYear()} BioBuilds. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
