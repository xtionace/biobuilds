# Zone 8: Testimonials

## Scope
**Route:** `/` (testimonials section)
**Files:** `src/sections/Testimonials.tsx` (101 lines)

## Current State
- Uses **theme tokens throughout** — no hardcoded colors ✓
- Token usage: `text-primary/20`, `text-muted-foreground`, `fill-primary text-primary` (star icons), `bg-background`
- Uses `Section` with `variant="muted"` for background
- Imports: `Card`, `CardContent`, `Badge`, `Separator`, `AnimatedSection`

## Reference Docs to Read
1. `.ai/docs/design-principles.md` — Section I (Brand Authenticity), II (Core Components)
2. `.ai/docs/style-guide.md` — Card Usage, Typography Scale, Spacing System
3. `.ai/docs/design-review/design-principles-example.md` — Section III (Visual Hierarchy)

## Review Checklist

### Visual & Spacing
- [ ] Quote styling clean and readable — quotes visually distinct from regular text
- [ ] Attribution (name, role) clear and properly differentiated from quote text
- [ ] Star ratings (if present) visually consistent
- [ ] Cards visually consistent with rest of site
- [ ] Quote marks or decorative elements tasteful (not overdone)

### Semantic HTML
- [ ] Uses `<blockquote>` for quotes
- [ ] Uses `<cite>` or equivalent for attribution
- [ ] Proper heading levels within the section

### Mobile (375px)
- [ ] Quotes readable, properly spaced
- [ ] Cards stack cleanly
- [ ] No text overflow or clipping

### Dark Mode
- [ ] Quote marks and text visible
- [ ] Star icons maintain color
- [ ] Card backgrounds work on muted section in dark mode

### Accessibility
- [ ] Accessible text contrast on muted backgrounds
- [ ] Semantic quote markup for screen readers
- [ ] Decorative elements (quote marks, stars) properly `aria-hidden`

### Code Health
- [ ] Design tokens used consistently ✓
- [ ] No magic numbers
- [ ] Component uses standard Card patterns

## Prompt
```
@design-reviewer Review Zone 8: Testimonials

Zone plan: `.ai/plans/design-review/zone-08-testimonials.md`
Visual direction: Linear.app minimalism + Airbnb.com warmth
File: src/sections/Testimonials.tsx
Route: / (scroll to testimonials)

Pre-flight: Read zone plan + design-principles.md + style-guide.md before starting.
Use browser_snapshot only (no screenshots unless I ask).
```
