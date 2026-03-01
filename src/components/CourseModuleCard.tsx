import type { LucideIcon } from "lucide-react"
import { ChevronRight } from "lucide-react"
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

function ProgressRing({ percentage }: { percentage: number }) {
  const size = 48
  const strokeWidth = 4
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (percentage / 100) * circumference

  return (
    <div
      className="relative flex size-12 items-center justify-center"
      role="progressbar"
      aria-valuenow={percentage}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-muted"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="text-primary transition-all duration-500"
        />
      </svg>
      <span className="absolute text-xs font-semibold">{percentage}%</span>
    </div>
  )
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
        "flex h-full flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md motion-reduce:hover:translate-y-0",
        onNavigate && "cursor-pointer hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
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
      {/* Gradient header area */}
      <div className="h-16 bg-gradient-to-br from-primary/5 to-primary/10" />

      <CardHeader>
        <div className="mb-2 flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
            <Icon className="size-5 text-primary" />
          </div>
          <span className="text-sm font-medium text-muted-foreground">
            Module {moduleNumber}
          </span>
          {onNavigate && (
            <ChevronRight className="ml-auto size-4 text-muted-foreground" />
          )}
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
          <Badge variant="secondary" className="bg-primary/10 text-primary">
            {difficulty}
          </Badge>
          <span className="text-xs text-muted-foreground">{duration}</span>
        </div>

        {completionPercentage !== undefined && completionPercentage > 0 && (
          <div className="mt-4 flex justify-center">
            <ProgressRing percentage={completionPercentage} />
          </div>
        )}
      </CardContent>
    </Card>
  )
}
