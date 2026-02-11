import { Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react"

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Benefits", href: "#benefits" },
  { label: "Product", href: "#product" },
  { label: "Why Rice Husks", href: "#why-rice" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const

const socialLinks = [
  { label: "Facebook", href: "#", icon: Facebook },
  { label: "Instagram", href: "#", icon: Instagram },
] as const

export function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-200">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand Column */}
          <div>
            <p className="text-xl font-bold tracking-tight">
              <span className="text-primary">Bio</span>Builds
            </p>
            <p className="mt-3 text-sm text-neutral-400">
              Sustainable building blocks from Philippine rice husks.
            </p>
            <div className="mt-4 flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="text-neutral-400 transition-colors hover:text-white"
                >
                  <social.icon className="size-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-300">
              Quick Links
            </h3>
            <nav className="flex flex-col gap-2">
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

          {/* Contact Info Column */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-300">
              Contact
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-neutral-400">
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0" />
                <span>+63 (XXX) XXX-XXXX</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0" />
                <a
                  href="mailto:info@biobuilds.ph"
                  className="transition-colors hover:text-white"
                >
                  info@biobuilds.ph
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0" />
                <span>Philippines</span>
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
