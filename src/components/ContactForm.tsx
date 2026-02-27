import { useState } from "react"
import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

// ─── Data ───────────────────────────────────────────────────────────────────

const ACCESS_KEY = "YOUR_ACCESS_KEY_HERE" // TODO: Replace with real Web3Forms access key
const isKeyConfigured = ACCESS_KEY !== "YOUR_ACCESS_KEY_HERE"

const PROJECT_TYPES = [
  "Residential",
  "Commercial",
  "Institutional",
  "Industrial",
  "Other",
] as const

type FormStatus = "idle" | "submitting" | "success" | "error"

// ─── Component ──────────────────────────────────────────────────────────────

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle")
  const [errorMessage, setErrorMessage] = useState("")
  const [projectType, setProjectType] = useState("")

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus("submitting")
    setErrorMessage("")

    const formData = new FormData(e.currentTarget)
    formData.set("replyto", formData.get("email") as string)

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      })
      const data = await res.json()

      if (data.success) {
        setStatus("success")
      } else {
        setStatus("error")
        setErrorMessage(
          data.message || "Something went wrong. Please try again.",
        )
      }
    } catch {
      setStatus("error")
      setErrorMessage(
        "Network error. Please check your connection and try again.",
      )
    }
  }

  const resetForm = () => {
    setStatus("idle")
    setErrorMessage("")
    setProjectType("")
  }

  if (status === "success") {
    return (
      <div
        className="flex flex-col items-center justify-center rounded-lg border bg-card p-8 text-center"
        role="status"
      >
        <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle className="size-8 text-primary" />
        </div>
        <h3 className="text-xl font-semibold">Thank you!</h3>
        <p className="mt-2 text-muted-foreground">
          We'll be in touch shortly.
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="mt-4 text-sm text-primary underline-offset-4 hover:underline"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-lg border bg-card p-6">
      {!isKeyConfigured && (
        <div className="rounded-md border border-amber-200 bg-amber-50 p-4 text-center dark:border-amber-800 dark:bg-amber-950">
          <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
            Contact form coming soon. Please email us directly at{" "}
            <a
              href="mailto:sales@biobuildsystems.com"
              className="underline underline-offset-4 hover:text-amber-700 dark:hover:text-amber-300"
            >
              sales@biobuildsystems.com
            </a>
          </p>
        </div>
      )}

      {/* Hidden Web3Forms fields */}
      <input type="hidden" name="access_key" value={ACCESS_KEY} />
      <input type="hidden" name="subject" value="New Inquiry from BioBuilds Website" />
      <input type="hidden" name="from_name" value="BioBuilds Website" />
      {/* Honeypot spam protection */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        style={{ display: "none" }}
        tabIndex={-1}
        autoComplete="off"
      />

      {/* Name */}
      <div className="space-y-2">
        <Label htmlFor="name">
          Name <span className="text-destructive">*</span>
        </Label>
        <Input
          id="name"
          name="name"
          type="text"
          placeholder="Your full name"
          required
          disabled={status === "submitting" || !isKeyConfigured}
        />
      </div>

      {/* Email */}
      <div className="space-y-2">
        <Label htmlFor="email">
          Email <span className="text-destructive">*</span>
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          required
          disabled={status === "submitting" || !isKeyConfigured}
        />
      </div>

      {/* Phone (optional) */}
      <div className="space-y-2">
        <Label htmlFor="phone">Phone</Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          placeholder="+63 XXX XXX XXXX"
          disabled={status === "submitting" || !isKeyConfigured}
        />
      </div>

      {/* Project Type */}
      <div className="space-y-2">
        <Label htmlFor="project_type">Project Type</Label>
        {/* Hidden input to include select value in FormData */}
        <input type="hidden" name="project_type" value={projectType} />
        <Select
          value={projectType}
          onValueChange={setProjectType}
          disabled={status === "submitting" || !isKeyConfigured}
        >
          <SelectTrigger id="project_type" className="w-full">
            <SelectValue placeholder="Select a project type" />
          </SelectTrigger>
          <SelectContent>
            {PROJECT_TYPES.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Message */}
      <div className="space-y-2">
        <Label htmlFor="message">
          Message <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Tell us about your project..."
          rows={4}
          required
          disabled={status === "submitting" || !isKeyConfigured}
        />
      </div>

      {/* Error message */}
      <div aria-live="polite">
        {status === "error" && (
          <p className="text-sm text-destructive" role="alert">{errorMessage}</p>
        )}
      </div>

      {/* Submit */}
      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={status === "submitting" || !isKeyConfigured}
      >
        {status === "submitting" ? "Sending..." : "Send Message"}
      </Button>
    </form>
  )
}
