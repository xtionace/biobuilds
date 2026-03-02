# Zone 9: Course Banner

## Scope
**Route:** `/` (course banner CTA section)
**Files:** `src/sections/CourseBanner.tsx` (42 lines)

## Current State
- Smallest section component (42 lines)
- Uses custom semantic tokens: `bg-gradient-to-r from-section-dark via-section-dark to-section-dark`, `text-section-dark-foreground`
- Other tokens: `text-primary`, `text-muted-foreground`, `bg-primary/10`, `bg-primary/5`, `border-border/20`, `bg-muted/10`
- No hardcoded colors ✓
- Imports: `Button`, `AnimatedSection`

## Reference Docs to Read
1. `.ai/docs/design-principles.md` — Section V (Marketing Patterns), IV (Interaction Design / Micro-interactions)
2. `.ai/docs/style-guide.md` — Button Variants, Color System, Spacing
3. `.ai/docs/design-review/design-principles-example.md` — Section III (Visual Hierarchy)

## Review Checklist

### Visual & Spacing
- [ ] CTA prominent and compelling — clear call to action
- [ ] Visual treatment matches site aesthetic (section-dark gradient)
- [ ] Typography hierarchy: heading → description → button
- [ ] Spacing generous — the banner should feel special/elevated
- [ ] Decorative elements (`bg-primary/5` patterns) enhance without cluttering

### Functionality
- [ ] Link to `/learn` works correctly
- [ ] Button uses appropriate variant (primary amber)
- [ ] Button has proper hover/focus states

### Mobile (375px)
- [ ] CTA accessible and tappable
- [ ] Text readable on dark background
- [ ] Decorative elements scale or hide on mobile

### Dark Mode
- [ ] Section-dark gradient visible (not invisible in dark mode)
- [ ] Text contrast maintained
- [ ] Banner feels intentional — not just a dark blob

### Accessibility
- [ ] Link has proper routing (React Router `Link` or `<a>`)
- [ ] Button focus states visible
- [ ] Sufficient contrast on dark background

### Code Health
- [ ] `section-dark` tokens defined in `index.css` ✓
- [ ] Design tokens used throughout ✓
- [ ] Small, focused component — good pattern

## Prompt
```
@design-reviewer Review Zone 9: Course Banner

Zone plan: `.ai/plans/design-review/zone-09-course-banner.md`
Visual direction: Linear.app minimalism + Airbnb.com warmth
File: src/sections/CourseBanner.tsx
Route: / (scroll to course banner)

Pre-flight: Read zone plan + design-principles.md + style-guide.md before starting.
Use browser_snapshot only (no screenshots unless I ask).
```
