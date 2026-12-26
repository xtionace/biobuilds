import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import { consumeScrollResetSuppression } from "@/lib/scroll-reset"

export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (consumeScrollResetSuppression()) {
      return
    }
    if (hash) {
      const id = hash.replace("#", "")
      const scrollToHash = (attempts: number) => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: "smooth" })
          return
        }
        if (attempts > 0) {
          window.setTimeout(() => scrollToHash(attempts - 1), 50)
        }
      }
      scrollToHash(20)
      return
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
