import { useEffect } from "react"
import { useLocation } from "react-router-dom"

/**
 * When set to true, the next pathname-change scroll-to-top is suppressed.
 * Used by hash-based nav links that scroll to a specific section after
 * cross-route navigation (e.g. /learn → /#about).
 */
let suppressNextScrollReset = false

export function suppressScrollReset() {
  suppressNextScrollReset = true
}

export function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (suppressNextScrollReset) {
      suppressNextScrollReset = false
      return
    }
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
