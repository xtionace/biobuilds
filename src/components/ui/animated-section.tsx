import { cn } from "@/lib/utils"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"

type AnimationDirection = "up" | "left" | "right" | "fade"

interface AnimatedSectionProps {
  direction?: AnimationDirection
  delay?: number
  duration?: number
  className?: string
  children: React.ReactNode
}

const hiddenTransforms: Record<AnimationDirection, string> = {
  up: "translate-y-8",
  left: "translate-x-8",
  right: "-translate-x-8",
  fade: "",
}

export function AnimatedSection({
  direction = "up",
  delay = 0,
  duration = 600,
  className,
  children,
}: AnimatedSectionProps) {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all ease-out motion-reduce:transition-none",
        isVisible
          ? "opacity-100 translate-x-0 translate-y-0"
          : cn("opacity-0", hiddenTransforms[direction]),
        className,
      )}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}
