# Zone 3: Benefits Section

## Scope
**Route:** `/` (below hero)
**Files:** `src/sections/Benefits.tsx` (114 lines)

## Current State
- Uses **theme tokens throughout** — no hardcoded colors ✓
- 8 icon cards in a grid layout
- Uses: `Card`, `CardDescription`, `CardHeader`, `CardTitle`, `Badge`, `Button`, `AnimatedSection`
- Token usage: `text-muted-foreground`, `bg-primary/10`, `text-primary`, `hover:border-primary/20`, `hover:shadow-lg`

## Reference Docs to Read
1. `.ai/docs/design-principles.md` — Section II (Spacing, Border Radii, Core Components), V (Benefits Grid)
2. `.ai/docs/style-guide.md` — Spacing System (4px grid), Border Radius tokens, Card Usage
3. `.ai/docs/design-review/design-principles-example.md` — Section II (Design System Foundation), III (Layout & Visual Hierarchy)

## Review Checklist

### Visual & Spacing
- [ ] 8 icon cards in clean grid (4-col desktop, 2-col tablet, 1-col mobile)
- [ ] Card spacing consistent (uses 4px grid multiples from style-guide.md)
- [ ] Icons are Lucide, all consistent size and color
- [ ] Hover states subtle but responsive (`hover:shadow-lg`, `hover:border-primary/20`)
- [ ] Typography hierarchy clear: icon → title → description
- [ ] Section heading centered with appropriate badge

### Mobile (375px)
- [ ] Cards stack to single column cleanly
- [ ] Card content readable without horizontal scroll
- [ ] Touch-friendly (cards tappable if interactive)

### Dark Mode
- [ ] Cards readable — borders and shadows appropriate
- [ ] Icon colors maintain contrast
- [ ] Background/foreground tokens swap correctly

### Accessibility
- [ ] Proper heading level for card titles (should not skip levels)
- [ ] Icons have `aria-hidden="true"` (decorative) or `aria-label` (meaningful)
- [ ] Card focus states if cards are interactive

### Code Health
- [ ] No magic numbers in spacing/sizing
- [ ] Grid responsive behavior uses proper breakpoints (`md:`, `lg:`)
- [ ] Cards use design tokens for all colors ✓ (verified in audit)

## Prompt
```
@design-reviewer Review Zone 3: Benefits Section

Zone plan: `.ai/plans/design-review/zone-03-benefits.md`
Visual direction: Linear.app minimalism + Airbnb.com warmth
File: src/sections/Benefits.tsx
Route: / (scroll to benefits)

Pre-flight: Read zone plan + design-principles.md + style-guide.md before starting.
Use browser_snapshot only (no screenshots unless I ask).
```
