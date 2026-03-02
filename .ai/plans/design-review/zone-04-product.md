# Zone 4: Product Section

## Scope
**Route:** `/` (product section)
**Files:** `src/sections/Product.tsx` (362 lines — largest section component)

## Current State
- Uses **theme tokens throughout** — no hardcoded colors ✓
- Uses `Section` with `variant="muted"` for background
- Token usage: `text-muted-foreground`, `text-primary`, `bg-primary/10`, `bg-background/80`, `bg-muted-foreground/30`, `bg-card`
- Imports: `Card`, `CardContent`, `CardHeader`, `CardTitle`, `Badge`, `Button`, `AnimatedSection`
- Contains product specs, materials, use cases, and photo carousel

## Reference Docs to Read
1. `.ai/docs/design-principles.md` — Section V (Product Section: Specifications, Comparison Data, Photo Gallery)
2. `.ai/docs/style-guide.md` — Card Usage, Spacing System, Typography Scale
3. `.ai/docs/design-review/design-principles-example.md` — Section V.B (Data Tables), III (Layout & Visual Hierarchy)

## Review Checklist

### Visual & Spacing
- [ ] Product photos/carousel display well with consistent aspect ratios
- [ ] Carousel has pagination indicators (dots/arrows) and keyboard nav
- [ ] Specs are readable and well-formatted (clean data presentation)
- [ ] Manufacturing steps flow makes visual sense
- [ ] Use cases section is clear and scannable
- [ ] Typography hierarchy consistent with rest of site

### Mobile (375px)
- [ ] Content stacks cleanly — no overflow
- [ ] Carousel works on touch (swipe)
- [ ] Specs table/data readable without horizontal scroll
- [ ] Images scale properly

### Dark Mode
- [ ] All elements visible and readable
- [ ] Card backgrounds appropriate in dark mode
- [ ] Muted section variant works in both modes

### Accessibility
- [ ] Images have descriptive alt text
- [ ] Carousel keyboard accessible (arrow keys, tab)
- [ ] Table/specs data properly structured (semantic markup)
- [ ] Focus states on interactive carousel elements

### Code Health
- [ ] Design tokens used throughout ✓ (verified in audit)
- [ ] No magic numbers
- [ ] At 362 lines — check if component should be split into sub-components

## Prompt
```
@design-reviewer Review Zone 4: Product Section

Zone plan: `.ai/plans/design-review/zone-04-product.md`
Visual direction: Linear.app minimalism + Airbnb.com warmth
File: src/sections/Product.tsx
Route: / (scroll to product)

Pre-flight: Read zone plan + design-principles.md + style-guide.md before starting.
Use browser_snapshot only (no screenshots unless I ask).
```
