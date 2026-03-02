import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"

/**
 * Intersection Observer-based scroll spy.
 * Returns the `id` of the section currently most visible in the viewport.
 * Falls back to "" (top of page / hero) when no section is intersecting.
 *
 * Re-initialises after route changes so that newly-rendered sections are
 * picked up (e.g. navigating from /learn back to /).
 */
export function useActiveSection(sectionIds: string[]) {
  const [activeId, setActiveId] = useState("")
  const { pathname } = useLocation()

  useEffect(() => {
    // Map to track each section's current intersection ratio
    const ratios = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.intersectionRatio)
        }

        // Find the section with the highest visible ratio
        let bestId = ""
        let bestRatio = 0
        for (const [id, ratio] of ratios) {
          if (ratio > bestRatio) {
            bestRatio = ratio
            bestId = id
          }
        }
        setActiveId(bestId)
      },
      {
        // Sample at multiple thresholds for smooth transitions
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
        // Offset for the sticky header (64px = h-16)
        rootMargin: "-64px 0px 0px 0px",
      },
    )

    // Delay slightly so React has time to render sections after a route change
    const timerId = setTimeout(() => {
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el) {
          observer.observe(el)
        }
      }
    }, 150)

    return () => {
      clearTimeout(timerId)
      observer.disconnect()
    }
  }, [sectionIds, pathname])

  return activeId
}
