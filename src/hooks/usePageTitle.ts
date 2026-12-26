import { useEffect } from "react"

const BASE_TITLE = "BioBuilds"
const DEFAULT_TITLE = `${BASE_TITLE} — Sustainable Building Blocks from Philippine Rice Husks`
const DEFAULT_DESCRIPTION = "BioBuilds builds with rice-husk fiber and a natural lime binder in the Philippines: preformed fiber blocks, cast-in-place fiber walls, and bamboo roofs."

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
