import { Globe } from "lucide-react"
import { useCourseLanguage } from "@/hooks/useCourseLanguage"
import type { CourseLanguage } from "@/types/course"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

export function LanguageDialog() {
  const { hasChosen, setLanguage } = useCourseLanguage()

  const handleSelect = (lang: CourseLanguage) => {
    setLanguage(lang)
  }

  return (
    <Dialog open={!hasChosen}>
      <DialogContent
        className="sm:max-w-md [&>button:last-child]:hidden"
        onPointerDownOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
      >
        <DialogHeader className="text-center">
          <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-primary/10">
            <Globe className="size-6 text-primary" />
          </div>
          <DialogTitle className="text-xl">
            Choose your language
            <span className="mt-1 block text-base font-normal text-muted-foreground">
              Pilia ang imong pinulongan
            </span>
          </DialogTitle>
          <DialogDescription>
            Select your preferred language for this course. You can change this anytime.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 grid gap-3">
          <Button
            variant="outline"
            size="lg"
            className="h-auto justify-start gap-4 px-4 py-4"
            onClick={() => handleSelect("en")}
          >
            <span className="text-2xl" role="img" aria-label="English">🇺🇸</span>
            <div className="text-left">
              <div className="font-semibold">English</div>
              <div className="text-sm text-muted-foreground">
                Read this course in English
              </div>
            </div>
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="h-auto justify-start gap-4 px-4 py-4"
            onClick={() => handleSelect("ceb")}
          >
            <span className="text-2xl" role="img" aria-label="Cebuano">🇵🇭</span>
            <div className="text-left">
              <div className="font-semibold">Cebuano (Bisaya)</div>
              <div className="text-sm text-muted-foreground">
                Basaha kini nga kurso sa Cebuano
              </div>
            </div>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
