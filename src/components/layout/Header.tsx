import { useState } from "react"
import { useNavigate, useLocation, Link } from "react-router-dom"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/Logo"
import { ThemeToggle } from "@/components/ThemeToggle"
import { cn } from "@/lib/utils"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const navLinks = [
  { label: "Home", href: "/", hash: "" },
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

export function Header() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const isHome = location.pathname === "/"
  const isCoursesActive = location.pathname.startsWith("/learn")

  function handleNavClick(
    e: React.MouseEvent,
    href: string,
    hash: string,
  ) {
    e.preventDefault()
    if (location.pathname === href) {
      scrollToHash(hash)
    } else {
      navigate(href)
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          scrollToHash(hash)
        })
      })
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-lg">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-20 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:outline-none"
      >
        Skip to main content
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-8">
        {/* Logo */}
        <a
          href="/"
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
            const isActive = isHome && link.hash === ""
            return (
              <a
                key={link.label}
                href={link.hash ? `${link.href}#${link.hash}` : link.href}
                onClick={(e) => handleNavClick(e, link.href, link.hash)}
                className={cn(
                  "relative rounded-sm text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-primary" />
                )}
              </a>
            )
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Button
            size="sm"
            variant="default"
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
            </SheetHeader>
            <nav aria-label="Main navigation" className="mt-6 flex flex-col gap-4">
              {navLinks.map((link) => {
                const isActive = isHome && link.hash === ""
                return (
                  <SheetClose asChild key={link.label}>
                    <a
                      href={link.hash ? `${link.href}#${link.hash}` : link.href}
                      className={cn(
                        "rounded-sm text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                        isActive
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                      onClick={(e) => {
                        handleNavClick(e, link.href, link.hash)
                        setOpen(false)
                      }}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {link.label}
                    </a>
                  </SheetClose>
                )
              })}
              <div className="mt-4 flex items-center gap-2">
                <ThemeToggle />
                <span className="text-sm text-muted-foreground">Theme</span>
              </div>
              <SheetClose asChild>
                <Button asChild className="mt-4 w-full">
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
