import { useState, type FormEvent } from "react"
import { AlertCircle, CheckCircle2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { CopyTextButton } from "@/components/CopyTextButton"
import { BASE_URL } from "@/lib/base-url"

const SALES_EMAIL = "sales@biobuildsystems.com"
const NAME_MAX = 100
const EMAIL_MAX = 254
const COMPANY_MAX = 120
const MESSAGE_MAX = 5000
const DELIVERY_ERROR =
  "That didn't go through. Please email us directly at sales@biobuildsystems.com."

type FieldErrors = {
  name?: string
  email?: string
  company?: string
  message?: string
}

function isPreviewBase(): boolean {
  // Production uses "/". GitHub Pages preview sets PAGES_BASE (e.g. "/biobuilds/").
  return BASE_URL !== "/"
}

export function ContactForm() {
  const preview = isPreviewBase()
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string>()
  const [sent, setSent] = useState(false)
  const [pending, setPending] = useState(false)
  const [startedAt, setStartedAt] = useState(() => Date.now())

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (preview) return

    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const company = String(data.get("company") ?? "").trim()
    const message = String(data.get("message") ?? "").trim()
    const website = String(data.get("website") ?? "").trim()

    const nextErrors: FieldErrors = {}
    if (!name || name.length > NAME_MAX) nextErrors.name = "Please add your name."
    if (!/^\S+@\S+\.\S+$/.test(email) || email.length > EMAIL_MAX) {
      nextErrors.email = "Please enter a valid email."
    }
    if (company.length > COMPANY_MAX) nextErrors.company = "Company name is too long."
    if (!message || message.length > MESSAGE_MAX) nextErrors.message = "Please add a message."

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setFormError("Please fix the highlighted fields.")
      setSent(false)
      return
    }

    setPending(true)
    setFormError(undefined)

    try {
      const endpoint = `${BASE_URL}api/contact.php`.replace(/([^:]\/)\/+/g, "$1")
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          message,
          website,
          startedAt,
        }),
      })
      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null

      if (!response.ok || !result?.ok) {
        setSent(false)
        setFormError(DELIVERY_ERROR)
        return
      }

      setSent(true)
      form.reset()
      setStartedAt(Date.now())
      setErrors({})
    } catch {
      setSent(false)
      setFormError(DELIVERY_ERROR)
    } finally {
      setPending(false)
    }
  }

  if (preview) {
    return (
      <div
        id="contact-form"
        className="scroll-mt-24 rounded-xl border bg-card p-6 md:p-8"
      >
        <p className="text-sm text-muted-foreground">
          Contact form disabled on preview
        </p>
      </div>
    )
  }

  if (sent) {
    return (
      <div
        id="contact-form"
        className="scroll-mt-24 rounded-xl border bg-card p-6 md:p-8"
        role="status"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
          <div>
            <p className="font-semibold">Message sent</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Thanks — we&apos;ll get back to you soon.
            </p>
            <Button
              type="button"
              variant="outline"
              className="mt-4"
              onClick={() => setSent(false)}
            >
              Send another
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      id="contact-form"
      className="scroll-mt-24 rounded-xl border bg-card p-6 md:p-8"
    >
      <h3 className="text-lg font-semibold tracking-tight">Send Us a Message</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Tell us about your project. We usually reply within one business day.
      </p>

      <form noValidate className="relative mt-6 space-y-5" onSubmit={onSubmit}>
        {formError ? (
          <div
            className="flex gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm"
            role="alert"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden />
            <div className="space-y-2">
              <p>{formError}</p>
              {formError === DELIVERY_ERROR ? (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium">{SALES_EMAIL}</span>
                  <CopyTextButton text={SALES_EMAIL} />
                </div>
              ) : null}
            </div>
          </div>
        ) : null}

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="contact-name">Name</Label>
            <Input
              id="contact-name"
              name="name"
              autoComplete="name"
              maxLength={NAME_MAX}
              placeholder="Your name"
              aria-invalid={Boolean(errors.name)}
              className="h-11"
              disabled={pending}
            />
            {errors.name ? (
              <p className="text-xs text-destructive">{errors.name}</p>
            ) : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="contact-email">Email</Label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={EMAIL_MAX}
              placeholder="you@email.com"
              aria-invalid={Boolean(errors.email)}
              className="h-11"
              disabled={pending}
            />
            {errors.email ? (
              <p className="text-xs text-destructive">{errors.email}</p>
            ) : null}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-company">Company (optional)</Label>
          <Input
            id="contact-company"
            name="company"
            autoComplete="organization"
            maxLength={COMPANY_MAX}
            placeholder="Company or team"
            aria-invalid={Boolean(errors.company)}
            className="h-11"
            disabled={pending}
          />
          {errors.company ? (
            <p className="text-xs text-destructive">{errors.company}</p>
          ) : null}
        </div>

        {/* Honeypot — hidden from people, filled by some bots. */}
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-message">Message</Label>
          <Textarea
            id="contact-message"
            name="message"
            rows={5}
            maxLength={MESSAGE_MAX}
            placeholder="A few sentences is plenty."
            aria-invalid={Boolean(errors.message)}
            disabled={pending}
          />
          {errors.message ? (
            <p className="text-xs text-destructive">{errors.message}</p>
          ) : null}
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            Or email {SALES_EMAIL}
          </p>
          <Button type="submit" size="lg" disabled={pending}>
            <Send className="size-4" />
            {pending ? "Sending…" : "Send message"}
          </Button>
        </div>
      </form>
    </div>
  )
}
