import { Link } from "react-router-dom"
import { Section } from "@/components/Section"
import { Button } from "@/components/ui/button"
import { usePageTitle } from "@/hooks/usePageTitle"

export function NotFoundPage() {
  usePageTitle("Page Not Found", "The page you're looking for doesn't exist.")

  return (
    <Section>
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
        <p className="text-6xl font-bold text-muted-foreground">404</p>
        <h1 className="text-3xl font-bold tracking-tight">Page Not Found</h1>
        <p className="max-w-md text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Button asChild size="lg">
          <Link to="/">Back to Home</Link>
        </Button>
      </div>
    </Section>
  )
}
