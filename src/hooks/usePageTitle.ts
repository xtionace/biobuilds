import { useEffect } from "react"

const BASE_TITLE = "BioBuilds"
const DEFAULT_TITLE = `${BASE_TITLE} — Sustainable Building Blocks from Philippine Rice Husks`
const DEFAULT_DESCRIPTION = "BioBuilds produces sustainable, affordable eco blocks from rice husks and lime. Fire resistant, termite proof, and carbon negative building materials for the Philippines."

export function usePageTitle(pageTitle?: string, description?: string) {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} — ${BASE_TITLE}` : DEFAULT_TITLE

    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute("content", description ?? DEFAULT_DESCRIPTION)
    }

    return () => {
      document.title = DEFAULT_TITLE
      const metaDesc = document.querySelector('meta[name="description"]')
      if (metaDesc) {
        metaDesc.setAttribute("content", DEFAULT_DESCRIPTION)
      }
    }
  }, [pageTitle, description])
}
