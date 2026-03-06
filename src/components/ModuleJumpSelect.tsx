import { ChevronsUpDown } from "lucide-react"
import type { Module, CourseLanguage } from "@/types/course"
import { t } from "@/data/i18n"

interface ModuleJumpSelectProps {
  modules: Module[]
  currentModuleId: string
  lang: CourseLanguage
  /** If true, shows abbreviated labels like "M1:" instead of full "Module 1:" */
  compact?: boolean
  onChange: (moduleId: string) => void
  className?: string
}

export function ModuleJumpSelect({
  modules,
  currentModuleId,
  lang,
  compact = false,
  onChange,
  className,
}: ModuleJumpSelectProps) {
  return (
    <div className={className ?? "relative"}>
      <select
        value={currentModuleId}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none rounded-md border bg-background py-1.5 pl-3 pr-8 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        aria-label="Jump to module"
      >
        {modules.map((m) => {
          const mTitle =
            lang === "ceb" && m.title_ceb ? m.title_ceb : m.title
          const prefix = compact
            ? `M${m.moduleNumber}`
            : `${t("moduleLabel", lang)} ${m.moduleNumber}`
          return (
            <option key={m.id} value={m.id}>
              {prefix}: {mTitle}
            </option>
          )
        })}
      </select>
      <ChevronsUpDown className="pointer-events-none absolute right-2 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  )
}
