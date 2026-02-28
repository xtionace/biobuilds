import { Globe } from "lucide-react"
import { useCourseLanguage } from "@/hooks/useCourseLanguage"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function LanguageSwitcher({ className }: { className?: string }) {
  const { language, setLanguage } = useCourseLanguage()

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <Globe className="size-4 text-muted-foreground" />
      <div className="flex rounded-md border text-sm">
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            "h-7 rounded-r-none px-2 text-xs font-medium",
            language === "en"
              ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
          onClick={() => setLanguage("en")}
        >
          EN
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            "h-7 rounded-l-none px-2 text-xs font-medium",
            language === "ceb"
              ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
          onClick={() => setLanguage("ceb")}
        >
          CEB
        </Button>
      </div>
    </div>
  )
}
