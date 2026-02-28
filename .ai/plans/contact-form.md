# Feature: Contact Form (Web3Forms)

The following plan should be complete, but its important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils types and models. Import from the right files etc.

## Feature Description

Replace the static contact info cards in the Contact section with a working contact form that submits inquiries directly to `sales@biobuildsystems.com`. Uses [Web3Forms](https://web3forms.com/) as a free, no-backend form API service — the best fit for this static React/Vite site on DreamHost shared hosting.

The form sits alongside the existing contact info (phone, email, location) in a two-column layout: form on the left, contact info on the right — matching the professional, trust-building pattern used by HempBlockUSA (the site's primary design inspiration per the PRD).

## User Story

As a **builder, contractor, or architect visiting the BioBuilds site**
I want to **submit an inquiry directly through a contact form**
So that **I can easily request pricing, technical specs, or discuss a project without leaving the site to open my email client**

## Problem Statement

The current Contact section shows phone, email, and location as static text/links. Visitors must manually open their email client or phone app to reach out — adding friction to the inquiry process. A form lowers the barrier to contact and captures leads with structured data (name, email, phone, project type, message).

## Solution Statement

Add a Web3Forms-powered contact form to the existing Contact section. The form collects Name, Email, Phone (optional), Project Type (dropdown), and Message. On submission, an email is sent to `sales@biobuildsystems.com` via Web3Forms' API. The form provides real-time feedback (submitting → success → error states) and includes honeypot spam protection.

No new dependencies are required — the form uses native `fetch()` + `FormData`. shadcn/ui form primitives (Input, Textarea, Label, Select) will be added via the CLI.

## Feature Metadata

**Feature Type**: New Capability
**Estimated Complexity**: Medium
**Primary Systems Affected**: `src/sections/Contact.tsx`, shadcn/ui components
**Dependencies**: Web3Forms account (free), shadcn/ui Input, Textarea, Label, Select components

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

- `src/sections/Contact.tsx` (entire file) — Current static contact section to be refactored. Uses `Section` variant="muted", `Card`/`CardHeader`/`CardContent`, `Badge`, Lucide icons (Phone, Mail, MapPin). This is the primary file to edit.
- `src/components/Section.tsx` (entire file) — Reusable section wrapper with variants: default/muted/dark. Contact uses variant="muted".
- `src/components/ui/button.tsx` (entire file) — Button component with variants (default=gold primary, outline, ghost, etc.) and sizes. Use default variant for submit, outline for secondary.
- `src/components/ui/card.tsx` (entire file) — Card primitives used for contact info cards. Keep these for the info column.
- `src/components/Logo.tsx` (entire file) — Reference for component pattern: named export, interface for props, `cn()` utility usage.
- `src/index.css` (entire file) — CSS variables: `--primary` is warm gold, `--muted` for backgrounds, `--ring` for focus states. All form focus rings will use these automatically via shadcn.
- `src/lib/utils.ts` — `cn()` helper (clsx + tailwind-merge). Use for conditional class merging.
- `components.json` — shadcn/ui config: style="new-york-v4", TSX, aliases set. Used by `pnpm dlx shadcn@latest add` commands.

### New Files to Create

- `src/components/ui/input.tsx` — shadcn/ui Input primitive (via CLI)
- `src/components/ui/textarea.tsx` — shadcn/ui Textarea primitive (via CLI)
- `src/components/ui/label.tsx` — shadcn/ui Label primitive (via CLI)
- `src/components/ui/select.tsx` — shadcn/ui Select primitive (via CLI)
- `src/components/ContactForm.tsx` — Contact form component with Web3Forms integration

### Files to Modify

- `src/sections/Contact.tsx` — Refactor layout to two-column: form + contact info

### Relevant Documentation — READ BEFORE IMPLEMENTING

- [Web3Forms Simple React Contact Form](https://docs.web3forms.com/how-to-guides/js-frameworks/react-js/simple-react-contact-form)
  - Section: Full code example
  - Why: Shows the exact `fetch()` + `FormData` pattern to use
- [Web3Forms Getting Started](https://docs.web3forms.com/getting-started/installation)
  - Section: Access key setup, honeypot, custom subject, reply-to
  - Why: Required hidden fields and configuration
- [Web3Forms Spam Protection](https://docs.web3forms.com/how-to-guides/spam-protection)
  - Section: Honeypot field setup
  - Why: Free-tier spam protection pattern
- [shadcn/ui Input](https://ui.shadcn.com/docs/components/input)
  - Why: Form input component to install
- [shadcn/ui Textarea](https://ui.shadcn.com/docs/components/textarea)
  - Why: Message field component to install
- [shadcn/ui Label](https://ui.shadcn.com/docs/components/label)
  - Why: Accessible form labels to install
- [shadcn/ui Select](https://ui.shadcn.com/docs/components/select)
  - Why: Project type dropdown to install

### Patterns to Follow

**Component Pattern (from Logo.tsx, Benefits.tsx, etc.):**
- Named exports only (`export function ContactForm()`)
- Props interface at top of file
- Data arrays as `const` outside component
- `cn()` for class merging
- Lucide icons imported by name

**Section Layout Pattern (from Contact.tsx, About.tsx):**
- Uses `<Section id="contact" variant="muted">` wrapper
- Badge at top for section label
- Centered header with h2 + description paragraph
- Content grid below using `grid grid-cols-1 md:grid-cols-*`

**Form State Pattern (from Web3Forms React docs):**
```tsx
const [result, setResult] = useState<"idle" | "submitting" | "success" | "error">("idle")
// Use FormData + fetch to POST to Web3Forms API
```

**Naming Conventions:**
- Component files: PascalCase (`ContactForm.tsx`)
- Props interfaces: `interface ContactFormProps { ... }`
- CSS: Tailwind utilities only, no custom CSS
- Events: `onSubmit`, `onChange`

**Error Handling:**
- Try/catch around fetch
- Display user-friendly error messages
- Log errors to console

---

## IMPLEMENTATION PLAN

### Phase 1: Foundation — Install shadcn/ui Form Primitives

Install the 4 shadcn/ui components needed for form fields. These are standard shadcn primitives that auto-configure with the project's existing theme tokens.

**Tasks:**
- Install Input, Textarea, Label, Select via shadcn CLI
- Verify files appear in `src/components/ui/`

### Phase 2: Core Implementation — ContactForm Component

Build the standalone `ContactForm` component that handles form state, validation, submission to Web3Forms, and success/error feedback.

**Tasks:**
- Create `src/components/ContactForm.tsx`
- Implement form with fields: Name, Email, Phone (optional), Project Type (select), Message
- Add Web3Forms hidden fields (access_key, subject, from_name, replyto, honeypot)
- Implement submission via `fetch()` + `FormData`
- Add form states: idle → submitting → success / error
- Style with Tailwind + shadcn primitives matching the site's warm gold/neutral palette

### Phase 3: Integration — Refactor Contact Section

Refactor `src/sections/Contact.tsx` to a two-column layout: form on the left, contact info cards stacked vertically on the right.

**Tasks:**
- Import and render `<ContactForm />` in the left column
- Move existing contact info cards to a stacked right column
- Keep the section header (Badge + h2 + description)
- Remove the closing paragraph (replaced by form CTA)
- Ensure responsive: single column on mobile (form first, then info), two columns on `md:` and above

### Phase 4: Testing & Validation

Verify the form works end-to-end, handles edge cases, and passes accessibility checks.

**Tasks:**
- Build succeeds (`pnpm build`)
- Lint passes (`pnpm lint`)
- Manual test: submit form, verify email arrives at sales@biobuildsystems.com
- Test form states: success message, error handling, disabled button during submit
- Test honeypot: verify hidden field prevents bot submissions
- Test responsive: mobile, tablet, desktop
- Test accessibility: labels, focus order, keyboard submission, screen reader

---

## STEP-BY-STEP TASKS

IMPORTANT: Execute every task in order, top to bottom. Each task is atomic and independently testable.

### 1. ADD shadcn/ui Input component

- **IMPLEMENT**: Run `pnpm dlx shadcn@latest add input`
- **VALIDATE**: `Test-Path src/components/ui/input.tsx` returns True

### 2. ADD shadcn/ui Textarea component

- **IMPLEMENT**: Run `pnpm dlx shadcn@latest add textarea`
- **VALIDATE**: `Test-Path src/components/ui/textarea.tsx` returns True

### 3. ADD shadcn/ui Label component

- **IMPLEMENT**: Run `pnpm dlx shadcn@latest add label`
- **VALIDATE**: `Test-Path src/components/ui/label.tsx` returns True

### 4. ADD shadcn/ui Select component

- **IMPLEMENT**: Run `pnpm dlx shadcn@latest add select`
- **VALIDATE**: `Test-Path src/components/ui/select.tsx` returns True

### 5. CREATE `src/components/ContactForm.tsx`

- **IMPLEMENT**: Build the contact form component with the following specifications:

  **Form Fields:**
  | Field | Type | Required | Name Attr | Notes |
  |-------|------|----------|-----------|-------|
  | Name | Input (text) | Yes | `name` | |
  | Email | Input (email) | Yes | `email` | Also used as `replyto` hidden field |
  | Phone | Input (tel) | No | `phone` | Optional, Philippine mobile format |
  | Project Type | Select | No | `project_type` | Options: Residential, Commercial, Institutional, Industrial, Other |
  | Message | Textarea | Yes | `message` | min 4 rows |

  **Hidden Fields (Web3Forms):**
  | Name | Value | Purpose |
  |------|-------|---------|
  | `access_key` | `YOUR_ACCESS_KEY_HERE` (placeholder until user provides key) | Web3Forms API key |
  | `subject` | `New Inquiry from BioBuilds Website` | Email subject line |
  | `from_name` | `BioBuilds Website` | Sender display name |
  | `botcheck` | (empty checkbox, `display: none`) | Honeypot spam protection |

  **Form States:**
  - `idle` — Default state, form is interactive
  - `submitting` — Button shows "Sending..." and is disabled, all fields disabled
  - `success` — Form hides, success message shown with checkmark icon + "Thank you! We'll be in touch shortly." + "Send another message" link to reset
  - `error` — Error message below submit button in destructive color, form remains editable

  **Submission Logic:**
  ```tsx
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus("submitting")
    const formData = new FormData(e.currentTarget)
    // Set replyto to the user's email so replies go directly to them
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
        setErrorMessage(data.message || "Something went wrong. Please try again.")
      }
    } catch {
      setStatus("error")
      setErrorMessage("Network error. Please check your connection and try again.")
    }
  }
  ```

- **PATTERN**: Follow component structure from `src/sections/Benefits.tsx` (data array outside, named export, cn utility)
- **IMPORTS**:
  ```tsx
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
  ```
- **GOTCHA**: Web3Forms `<Select>` uses Radix UI portal — the `name` attribute must be on a hidden input, not on the Radix trigger. shadcn's Select doesn't natively submit as form data. Solution: use a hidden `<input>` bound to select state via `onChange`, or use a native `<select>` styled with Tailwind instead. **Recommended: use a native `<select>` element styled to match shadcn for simplicity**, since it works natively with `FormData`. Alternatively, use shadcn Select with a controlled state + hidden input.
- **VALIDATE**: `pnpm build` succeeds with no TypeScript errors

### 6. UPDATE `src/sections/Contact.tsx` — Refactor to Two-Column Layout

- **IMPLEMENT**: Restructure the Contact section:
  ```
  Section (variant="muted")
  └── Header (Badge + h2 + p) — centered, full width (unchanged)
  └── Content Grid (mt-12)
      ├── Left Column (md:col-span-7) — <ContactForm />
      └── Right Column (md:col-span-5) — Contact info cards stacked vertically
  ```

  **Layout Details:**
  - Grid: `grid grid-cols-1 gap-8 md:grid-cols-12`
  - Form column: `md:col-span-7`
  - Info column: `md:col-span-5`
  - On mobile: form appears first (natural DOM order), info cards below
  - Remove the closing `<p>` paragraph ("We're based in San Carlos City...")
  - Contact info cards change from horizontal 3-column grid (`sm:grid-cols-3`) to vertical stack (`flex flex-col gap-4`) in the right column
  - Cards should be compact (reduce padding) since they're in a narrower column

- **IMPORTS**: Add `import { ContactForm } from "@/components/ContactForm"`
- **PATTERN**: Mirror the two-column layout from HempBlockUSA's contact page (form + sidebar info)
- **VALIDATE**: `pnpm build` succeeds; `pnpm lint` passes

### 7. VERIFY end-to-end

- **IMPLEMENT**: Run `pnpm dev`, navigate to `/#contact`, verify:
  1. Form renders with all fields, labels, and proper styling
  2. Required field validation works (HTML5 native)
  3. Select dropdown opens and options display correctly
  4. Form is responsive: stacked on mobile, side-by-side on md+
  5. Contact info cards display correctly in the right column
  6. Honeypot field is hidden (not visible)
  7. Submit button uses gold primary color
  8. Tab order is logical: Name → Email → Phone → Project Type → Message → Submit
- **VALIDATE**: `pnpm build` succeeds (production build test)

---

## TESTING STRATEGY

### Manual Testing (No Test Framework in Project)

This project has no automated test framework (no jest, vitest, or playwright). All testing is manual.

**Form Submission:**
1. Fill all fields → Submit → Verify success state + email received
2. Fill required fields only → Submit → Verify works
3. Leave required fields empty → Submit → Verify browser validation prevents submission
4. Submit with invalid email → Verify browser email validation
5. Test with slow/no network → Verify error state appears

**Spam Protection:**
1. Inspect DOM — verify honeypot `botcheck` input has `display: none`
2. If honeypot is filled (by bot), Web3Forms will reject submission

**Responsive:**
1. Test at 375px (mobile) — form and info stack vertically
2. Test at 768px (tablet) — side-by-side layout kicks in
3. Test at 1440px (desktop) — comfortable spacing

**Accessibility:**
1. Tab through form — all fields reachable in order
2. Screen reader — labels properly associated with inputs
3. Submit via Enter key
4. Focus ring visible on all interactive elements (shadcn default)

### Edge Cases

- Double-click submit: Button should be disabled during submission
- Very long message: Textarea should be scrollable
- Special characters in name/message: Should be handled by Web3Forms
- User navigates away during submission: No crash (fire-and-forget)
- Access key not yet configured: Form will return error from Web3Forms — error state should handle this gracefully

---

## VALIDATION COMMANDS

### Level 1: Syntax & Style

```bash
pnpm lint
```

### Level 2: Type Checking

```bash
pnpm build
```
(Includes `tsc -b` which runs full type checking before `vite build`)

### Level 3: Production Build

```bash
pnpm build
```
Ensure `dist/` output is generated without errors.

### Level 4: Manual Validation

1. `pnpm dev` → open http://localhost:5173/#contact
2. Verify form renders, all fields present
3. Submit a test message (after access key is configured)
4. Check email inbox for the submission
5. Verify mobile responsiveness (browser devtools device mode)

---

## ACCEPTANCE CRITERIA

- [x] shadcn/ui Input, Textarea, Label, Select components installed
- [ ] `ContactForm` component created with 5 form fields + hidden Web3Forms fields
- [ ] Contact section refactored to two-column layout (form left, info right)
- [ ] Form submits to Web3Forms API via `fetch()` + `FormData`
- [ ] Honeypot spam protection implemented
- [ ] Form provides clear feedback for all states: idle, submitting, success, error
- [ ] Success state shows confirmation message + "send another" option
- [ ] Error state shows user-friendly message
- [ ] Submit button disabled during submission (prevents double-submit)
- [ ] Responsive: stacked on mobile, two-column on md+
- [ ] All form fields have proper `<Label>` associations for accessibility
- [ ] Tab order is logical
- [ ] `pnpm build` succeeds with zero errors
- [ ] `pnpm lint` passes with zero errors
- [ ] Form matches site's visual design (gold CTAs, neutral backgrounds, clean typography)

---

## COMPLETION CHECKLIST

- [ ] All tasks completed in order (1–7)
- [ ] Each task validation passed immediately
- [ ] All validation commands executed successfully
- [ ] Production build succeeds (`pnpm build`)
- [ ] No linting or type checking errors
- [ ] Manual testing confirms form works end-to-end
- [ ] Acceptance criteria all met

---

## NOTES

### Web3Forms Access Key

The plan uses `YOUR_ACCESS_KEY_HERE` as a placeholder. Before testing submission:
1. Go to https://app.web3forms.com/
2. Enter `sales@biobuildsystems.com` and verify the email
3. Copy the generated access key
4. Replace `YOUR_ACCESS_KEY_HERE` in `ContactForm.tsx`

The access key is safe to expose in client-side code — it only grants permission to send form submissions to the verified email address. It cannot be used to read submissions or access the account.

### Why Web3Forms Over Alternatives

| Option | Free Tier | Why Not |
|--------|-----------|---------|
| **Web3Forms** ✅ | 250/mo | Best fit: generous free tier, built-in honeypot, no backend, clean React integration |
| Formspree | 50/mo | Too few free submissions |
| EmailJS | 200/mo | Exposed API keys are an abuse vector |
| PHP on DreamHost | Unlimited | Requires writing+maintaining PHP, implementing own spam protection |
| Google Forms | Unlimited | Terrible UX, can't match site design, kills credibility |

### shadcn Select vs Native Select

The shadcn/ui `<Select>` uses Radix UI portals and doesn't natively work with HTML `FormData`. For this form, the recommended approach is either:
1. **Native `<select>`** styled with Tailwind to match shadcn aesthetics (simplest, works with `FormData`)
2. **shadcn Select** with a hidden `<input>` that syncs via `onValueChange` state (more polish, slightly more code)

Option 2 is recommended for visual consistency — add a hidden `<input name="project_type" value={selectedType} />` that updates when the Select changes.

### Future Enhancements (Not in This Plan)

- hCaptcha integration (free on Web3Forms, adds visible CAPTCHA)
- File upload field (requires Web3Forms Pro plan, $14/mo)
- Auto-reply email to the submitter (Web3Forms Pro feature)
- Form analytics / submission dashboard
- Conversion tracking (GTM/GA events on successful submission)

### Design Reference

The two-column layout (form + contact info sidebar) mirrors the pattern used by HempBlockUSA and is a standard pattern for professional B2B sites. The form uses the site's existing:
- Gold primary buttons (`bg-primary`)
- Muted section background (`variant="muted"`)
- Card components for contact info
- Lucide icons for visual anchors
