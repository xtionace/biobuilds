import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
  showTagline?: boolean
  inverted?: boolean
}

/** Geometric frame motif — two overlapping rounded rectangles */
function LogoMark({ inverted }: { inverted: boolean }) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 22 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Back rectangle — charcoal / white */}
      <rect
        x="0"
        y="0"
        width="15"
        height="15"
        rx="3"
        fill={inverted ? "#ffffff" : "#3C3C3C"}
        opacity={inverted ? 0.25 : 0.18}
      />
      {/* Front rectangle — gold accent */}
      <rect
        x="7"
        y="7"
        width="15"
        height="15"
        rx="3"
        fill="#9E7A38"
        opacity={0.85}
      />
    </svg>
  )
}

export function Logo({
  className,
  showTagline = false,
  inverted = false,
}: LogoProps) {
  return (
    <div className={cn("inline-flex flex-col gap-0.5", className)}>
      <div className="inline-flex items-center gap-1.5">
        <LogoMark inverted={inverted} />
        <span
          className={cn(
            "text-xl font-bold tracking-tight",
            inverted ? "text-white" : "text-foreground",
          )}
        >
          <span className="text-primary">bio</span>
          <span>builds</span>
        </span>
      </div>
      {showTagline && (
        <span
          className={cn(
            "text-[11px] uppercase tracking-[0.15em]",
            inverted ? "text-footer-muted" : "text-muted-foreground",
          )}
        >
          Natural home building systems
        </span>
      )}
    </div>
  )
}
