import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"

type CopyTextButtonProps = {
  text: string
  label?: string
  className?: string
  variant?: "outline" | "ghost" | "secondary"
  size?: "xs" | "sm" | "default"
}

export function CopyTextButton({
  text,
  label = "Copy",
  className,
  variant = "outline",
  size = "xs",
}: CopyTextButtonProps) {
  const [copied, setCopied] = useState(false)

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      onClick={onCopy}
      aria-label={copied ? "Copied" : `Copy ${text}`}
    >
      {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      {copied ? "Copied" : label}
    </Button>
  )
}
