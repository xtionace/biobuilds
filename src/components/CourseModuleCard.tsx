import type { LucideIcon } from "lucide-react"
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface CourseModuleCardProps {
  title: string
  description: string
  topics: string[]
  duration: string
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "All Levels"
  icon: LucideIcon
  moduleNumber: number
  completionPercentage?: number
  onNavigate?: () => void
}

const difficultyColor: Record<string, string> = {
  Beginner: "bg-green-100 text-green-800",
  Intermediate: "bg-amber-100 text-amber-800",
  Advanced: "bg-red-100 text-red-800",
  "All Levels": "bg-blue-100 text-blue-800",
}

export function CourseModuleCard({
  title,
  description,
  topics,
  duration,
  difficulty,
  icon: Icon,
  moduleNumber,
  completionPercentage,
  onNavigate,
}: CourseModuleCardProps) {
  return (
    <Card
      className={cn(
        "flex h-full flex-col transition-colors",
        onNavigate && "cursor-pointer hover:border-primary/50",
      )}
      onClick={onNavigate}
      role={onNavigate ? "button" : undefined}
      tabIndex={onNavigate ? 0 : undefined}
      onKeyDown={
        onNavigate
          ? (e: React.KeyboardEvent) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                onNavigate()
              }
            }
          : undefined
      }
    >
      <CardHeader>
        <div className="mb-2 flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
            <Icon className="size-5 text-primary" />
          </div>
          <span className="text-sm font-medium text-muted-foreground">
            Module {moduleNumber}
          </span>
        </div>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="mt-auto">
        <ul className="mb-4 space-y-1">
          {topics.map((topic) => (
            <li
              key={topic}
              className="text-sm text-muted-foreground before:mr-2 before:content-['•']"
            >
              {topic}
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className={difficultyColor[difficulty]}>
            {difficulty}
          </Badge>
          <span className="text-xs text-muted-foreground">{duration}</span>
        </div>

        {completionPercentage !== undefined && completionPercentage > 0 && (
          <div className="mt-4">
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{completionPercentage}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
