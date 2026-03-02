# Zone 10: Contact Section

## Scope
**Route:** `/` (contact section)
**Files:** `src/sections/Contact.tsx` (178 lines)

## Current State
- Uses **theme tokens throughout** — no hardcoded colors ✓
- Uses `Section` with `variant="muted"` for background
- Token usage: `text-primary`, `bg-primary/10`, `text-muted-foreground`, `bg-card`, `border`, `bg-muted/60`, `border-muted-foreground/30`
- Contains contact form (name, email, message) + contact info cards + social links
- Imports: `Card`, `CardContent`, `CardHeader`, `CardTitle`, `Badge`, `Button`, `Input`, `Label`, `Textarea`, `AnimatedSection`
- Contact form uses FormSubmit.co external service

## Reference Docs to Read
1. `.ai/docs/design-principles.md` — Section V (Contact Section: Direct Contact Info, Accessible), II (Core Components: Input Fields, Form labels)
2. `.ai/docs/style-guide.md` — Card Usage, Typography, Spacing, Button Variants
3. `.ai/docs/design-review/design-principles-example.md` — Section V.C (Configuration Panels: clarity, form controls, visual feedback)

## Review Checklist

### Visual & Spacing
- [ ] Contact info (phone, email, location) clearly displayed
- [ ] Contact form well-structured and inviting
- [ ] Split layout balanced: form and info side-by-side (desktop), stacked (mobile)
- [ ] Social links visible and properly sized
- [ ] CTA (submit button) prominent
- [ ] Section spacing generous — not cramped

### Form Design
- [ ] Labels associated with inputs (`<label>` + `htmlFor`)
- [ ] Input fields styled consistently (shadcn `Input`, `Textarea`)
- [ ] Form has visual feedback on validation (error states)
- [ ] Submit button uses primary variant
- [ ] Placeholder text helpful but not a replacement for labels

### Functionality
- [ ] `mailto:` links functional
- [ ] `tel:` links functional
- [ ] Social media links open in new tab
- [ ] Form submission works (or graceful error handling)

### Mobile (375px)
- [ ] Form fields usable — proper size, no overflow
- [ ] Contact info readable
- [ ] Touch targets adequate (44px min)
- [ ] Stacks cleanly

### Dark Mode
- [ ] All form elements visible (inputs, borders, labels)
- [ ] Card backgrounds appropriate
- [ ] Social link icons visible

### Accessibility
- [ ] Form labels properly associated with inputs
- [ ] Form validation errors accessible (not just color-based)
- [ ] Focus states on all form elements
- [ ] ARIA attributes on form if needed
- [ ] `mailto:` and `tel:` links descriptive

### Code Health
- [ ] Design tokens used throughout ✓
- [ ] Form uses shadcn/ui form components
- [ ] No inline styles or magic numbers

## Prompt
```
@design-reviewer Review Zone 10: Contact Section

Zone plan: `.ai/plans/design-review/zone-10-contact.md`
Visual direction: Linear.app minimalism + Airbnb.com warmth
File: src/sections/Contact.tsx
Route: / (scroll to contact)

Pre-flight: Read zone plan + design-principles.md + style-guide.md before starting.
Use browser_snapshot only (no screenshots unless I ask).
```
