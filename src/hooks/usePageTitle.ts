import { useEffect } from "react"

const BASE_TITLE = "BioBuilds"
const DEFAULT_TITLE = `${BASE_TITLE} — Sustainable Building Blocks from Philippine Rice Husks`

export function usePageTitle(pageTitle?: string) {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} — ${BASE_TITLE}` : DEFAULT_TITLE
    return () => {
      document.title = DEFAULT_TITLE
    }
  }, [pageTitle])
}
