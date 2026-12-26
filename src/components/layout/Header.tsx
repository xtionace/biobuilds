import { useState, useMemo } from "react"
import { useNavigate, useLocation, Link } from "react-router-dom"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/Logo"
import { ThemeToggle } from "@/components/ThemeToggle"
import { suppressScrollReset } from "@/lib/scroll-reset"
import { useActiveSection } from "@/hooks/useActiveSection"
import { cn } from "@/lib/utils"
import { withBase } from "@/lib/base-url"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const navLinks = [
  { label: "Home", href: "/", hash: "" },
  { label: "Projects", href: "/projects", hash: "" },
  { label: "Benefits", href: "/", hash: "benefits" },
  { label: "Product", href: "/", hash: "product" },
  { label: "Why Rice Husks", href: "/", hash: "why-rice" },
  { label: "About", href: "/", hash: "about" },
  { label: "Contact", href: "/", hash: "contact" },
] as const

function scrollToHash(hash: string) {
  if (!hash) {
    window.scrollTo({ top: 0, behavior: "smooth" })
    return
  }
  const el = document.getElementById(hash)
  if (el) {
    el.scrollIntoView({ behavior: "smooth" })
  }
}

/**
 * Wait for an element to appear in the DOM (up to ~2 s), then scroll to it.
 * Needed when navigating from another route — React hasn't rendered the
 * target section yet when the navigation callback fires.
 */
function waitForHashAndScroll(hash: string, attempts = 20) {
  if (!hash) {
    window.scrollTo({ top: 0, behavior: "smooth" })
    return
  }
  const el = document.getElementById(hash)
  if (el) {
    el.scrollIntoView({ behavior: "smooth" })
    return
  }
  if (attempts > 0) {
    setTimeout(() => waitForHashAndScroll(hash, attempts - 1), 100)
  }
}

export function Header() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const isHome = location.pathname === "/"
  const isCoursesActive = location.pathname.startsWith("/learn")

  // Scroll-spy: track which section is in view on the home page
  const sectionIds = useMemo(
    () => ["hero", "systems", "projects", "film", "media", "benefits", "product", "why-rice", "about", "contact"],
    [],
  )
  const activeSectionId = useActiveSection(sectionIds)

  // Map section IDs to nav hash values (hero -> "" for Home)
  const activeHash = activeSectionId === "hero" ? "" : activeSectionId

  function handleNavClick(
    e: React.MouseEvent,
    href: string,
    hash: string,
  ) {
    e.preventDefault()
    if (location.pathname === href) {
      scrollToHash(hash)
    } else {
      if (hash) suppressScrollReset()
      navigate(href)
      waitForHashAndScroll(hash)
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-lg">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-20 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:outline-none"
      >
        Skip to main content
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-8">
        {/* Logo */}
        <a
          href={withBase("/")}
          aria-label="BioBuilds — Go to homepage"
          onClick={(e) => {
            e.preventDefault()
            if (location.pathname === "/") {
              window.scrollTo({ top: 0, behavior: "smooth" })
            } else {
              navigate("/")
            }
          }}
        >
          <Logo />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => {
            const isRoute = link.href !== "/"
            const isActive = isRoute
              ? location.pathname === link.href
              : isHome && link.hash === activeHash
            if (isRoute) {
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  className={cn(
                    "group relative rounded-sm text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-primary transition-all duration-300 ease-in-out motion-reduce:transition-none",
                      isActive
                        ? "scale-x-100 opacity-100"
                        : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-40",
                    )}
                  />
                </Link>
              )
            }
            return (
              <a
                key={link.label}
                href={link.hash ? `${link.href}#${link.hash}` : link.href}
                onClick={(e) => handleNavClick(e, link.href, link.hash)}
                className={cn(
                  "group relative rounded-sm text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-primary transition-all duration-300 ease-in-out motion-reduce:transition-none",
                    isActive
                      ? "scale-x-100 opacity-100"
                      : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-40",
                  )}
                />
              </a>
            )
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button
            size="sm"
            variant={isCoursesActive ? "default" : "outline"}
            asChild
          >
            <Link
              to="/learn"
              aria-current={isCoursesActive ? "page" : undefined}
            >
              Courses
            </Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu className="size-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72">
            <SheetHeader>
              <SheetTitle className="text-left">
                <Link to="/" onClick={() => setOpen(false)}>
                  <Logo />
                </Link>
              </SheetTitle>
              <SheetDescription className="sr-only">
                Site navigation and theme settings
              </SheetDescription>
            </SheetHeader>
            <nav aria-label="Main navigation" className="mt-6 flex flex-col gap-1 px-4">
              {navLinks.map((link) => {
                const isRoute = link.href !== "/"
                const isActive = isRoute
                  ? location.pathname === link.href
                  : isHome && link.hash === activeHash
                return (
                  <SheetClose asChild key={link.label}>
                    {isRoute ? (
                      <Link
                        to={link.href}
                        className={cn(
                          "rounded-md px-3 py-2 text-base font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                          isActive
                            ? "bg-accent/50 text-foreground"
                            : "text-muted-foreground hover:bg-accent/30 hover:text-foreground",
                        )}
                        onClick={() => setOpen(false)}
                        aria-current={isActive ? "page" : undefined}
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.hash ? `${link.href}#${link.hash}` : link.href}
                        className={cn(
                          "rounded-md px-3 py-2 text-base font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                          isActive
                            ? "bg-accent/50 text-foreground"
                            : "text-muted-foreground hover:bg-accent/30 hover:text-foreground",
                        )}
                        onClick={(e) => {
                          handleNavClick(e, link.href, link.hash)
                          setOpen(false)
                        }}
                        aria-current={isActive ? "page" : undefined}
                      >
                        {link.label}
                      </a>
                    )}
                  </SheetClose>
                )
              })}
              <div className="my-3 border-t border-border/60" />
              <div className="flex items-center gap-2 px-3">
                <ThemeToggle />
                <span className="text-sm text-muted-foreground">Theme</span>
              </div>
              <SheetClose asChild>
                <Button asChild className="mt-3 w-full">
                  <Link to="/learn" onClick={() => setOpen(false)}>
                    Courses
                  </Link>
                </Button>
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
