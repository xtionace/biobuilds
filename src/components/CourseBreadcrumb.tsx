import { Link } from "react-router-dom"
import { LanguageSwitcher } from "@/components/LanguageSwitcher"

export interface BreadcrumbSegment {
  label: string
  to?: string
}

interface CourseBreadcrumbProps {
  segments: BreadcrumbSegment[]
  /** Show the EN/CEB language switcher on the right */
  showLanguageSwitcher?: boolean
  maxWidth?: string
}

const breadcrumbLinkClass =
  "hover:text-foreground focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:rounded-sm"

export function CourseBreadcrumb({
  segments,
  showLanguageSwitcher = false,
  maxWidth = "max-w-4xl",
}: CourseBreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="border-b bg-muted/50 px-4 py-3 md:px-8">
      <ol className={`mx-auto flex ${maxWidth} items-center gap-2 text-sm text-muted-foreground`}>
        {segments.map((seg, i) => {
          const isLast = i === segments.length - 1
          return (
            <li key={i} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {seg.to && !isLast ? (
                <Link to={seg.to} className={breadcrumbLinkClass}>
                  {seg.label}
                </Link>
              ) : (
                <span className={isLast ? "font-medium text-foreground" : ""} aria-current={isLast ? "page" : undefined}>
                  {seg.label}
                </span>
              )}
            </li>
          )
        })}
        {showLanguageSwitcher && (
          <li className="ml-auto">
            <LanguageSwitcher />
          </li>
        )}
      </ol>
    </nav>
  )
}
