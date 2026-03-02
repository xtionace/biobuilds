# Zone 5: Why Rice Husks

## Scope
**Route:** `/` (why-rice section)
**Files:** `src/sections/WhyRice.tsx` (193 lines)

## Current State
- Uses **theme tokens throughout** — no hardcoded colors ✓
- Token usage: `text-muted-foreground`, `text-primary`, `bg-primary/10`, `border-border`, `bg-muted/30`, `bg-muted/50`
- Conditional styling for comparison winners: `font-semibold text-primary`
- Imports: `Card`, `CardDescription`, `CardHeader`, `CardTitle`, `Badge`, `Button`, `AnimatedSection`
- Contains: comparison table (Eco Blocks vs CHB), stats, environmental impact data

## Reference Docs to Read
1. `.ai/docs/design-principles.md` — Section V (Marketing Page Patterns: Comparison Data)
2. `.ai/docs/style-guide.md` — Spacing System, Color System (semantic colors)
3. `.ai/docs/design-review/design-principles-example.md` — Section V.B (Data Tables: readability, alignment, headers)

## Review Checklist

### Visual & Spacing
- [ ] Stats grid impactful and scannable (numbers prominent)
- [ ] Comparison table clear and readable (Eco Blocks vs CHB)
- [ ] Winner highlighting effective (`text-primary` for winning cells)
- [ ] Visual storytelling pulls reader through the narrative
- [ ] Callout/highlight treatment for key statistics works
- [ ] Section heading and badge consistent with other sections

### Mobile (375px)
- [ ] Table scrollable horizontally or stacks responsively
- [ ] Stats grid readable at narrow widths
- [ ] No content overflow or clipping

### Dark Mode
- [ ] Table borders visible (`border-border` token)
- [ ] Alternating row colors or muted backgrounds readable
- [ ] Winner highlights still prominent in dark mode
- [ ] Stats numbers maintain visual weight

### Accessibility
- [ ] Table has proper semantic structure: `<table>`, `<thead>`, `<tbody>`, `<th>`, `<td>`
- [ ] Stats use semantic markup (not just styled divs)
- [ ] Accessible contrast on all data cells (especially winner vs non-winner)
- [ ] Table caption or `aria-label` for context

### Code Health
- [ ] No hardcoded colors ✓ (verified in audit)
- [ ] Design tokens from style-guide.md used consistently
- [ ] Responsive breakpoints use proper `md:`/`lg:` prefixes

## Prompt
```
@design-reviewer Review Zone 5: Why Rice Husks

Zone plan: `.ai/plans/design-review/zone-05-why-rice.md`
Visual direction: Linear.app minimalism + Airbnb.com warmth
File: src/sections/WhyRice.tsx
Route: / (scroll to why-rice)

Pre-flight: Read zone plan + design-principles.md + style-guide.md before starting.
Use browser_snapshot only (no screenshots unless I ask).
```
