import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
  showTagline?: boolean
  inverted?: boolean
}

export function Logo({
  className,
  showTagline = false,
  inverted = false,
}: LogoProps) {
  return (
    <div className={cn("inline-flex flex-col", className)}>
      <span
        className={cn(
          "text-xl font-bold tracking-tight",
          inverted ? "text-white" : "text-foreground",
        )}
      >
        <span className="text-primary">bio</span>
        <span>builds</span>
      </span>
      {showTagline && (
        <span
          className={cn(
            "text-sm",
            inverted ? "text-neutral-400" : "text-muted-foreground",
          )}
        >
          Sustainable building blocks from Philippine rice husks.
        </span>
      )}
    </div>
  )
}
