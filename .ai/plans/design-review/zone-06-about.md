# Zone 6: About Section

## Scope
**Route:** `/` (about section)
**Files:** `src/sections/About.tsx` (117 lines)

## Current State
- Uses `Section` with `variant="dark"` (dark background section)
- **Partial hardcoded colors**: Badge uses `bg-white/10 text-white hover:bg-white/20` on dark variant
- Cards use theme tokens: `bg-card`, `text-card-foreground`, `bg-primary/10`, `text-primary`, `text-muted-foreground`
- Photo placeholders use `bg-muted/10`, `border-border/20`
- Imports: `Card`, `CardContent`, `CardHeader`, `CardTitle`, `Badge`, `Button`, `AnimatedSection`

## Known Issues
- **`bg-white/10 text-white` badge** — hardcoded for dark variant; should use theme tokens that work in both modes
- The dark variant section may conflict with dark mode (dark-on-dark)

## Reference Docs to Read
1. `.ai/docs/design-principles.md` — Section I (Brand Authenticity), V (Marketing Patterns)
2. `.ai/docs/style-guide.md` — Dark Mode tokens, Color System
3. `.ai/docs/design-review/design-principles-example.md` — Section II (Color Palette: Dark Mode)

## Review Checklist

### Visual & Spacing
- [ ] Mission/Vision cards balanced and well-proportioned
- [ ] Company story readable and compelling
- [ ] Section feels warm and authentic (not generic) — **Brand Authenticity** principle
- [ ] Photo placeholders appropriately sized
- [ ] Dark variant background creates visual variety without jarring

### Color Tokens
- [ ] Fix `bg-white/10 text-white hover:bg-white/20` badge → use theme-aware tokens
- [ ] Verify dark variant section doesn't double-darken in dark mode
- [ ] All card colors work correctly when parent section is dark

### Mobile (375px)
- [ ] Cards stack properly
- [ ] Company story text readable
- [ ] Photo placeholders scale appropriately

### Dark Mode
- [ ] No dark-on-dark conflicts (`variant="dark"` section in dark mode)
- [ ] Cards readable against dark section background in both modes
- [ ] Badge contrast maintained

### Accessibility
- [ ] Semantic heading levels (h2 for section, h3 for card titles, etc.)
- [ ] Card content accessible (not just decorative)
- [ ] Proper contrast ratios on dark backgrounds

### Code Health
- [ ] Fix the hardcoded `bg-white/10 text-white` badge
- [ ] All other tokens are clean ✓
- [ ] Component follows same Card pattern as rest of site

## Prompt
```
@design-reviewer Review Zone 6: About Section

Zone plan: `.ai/plans/design-review/zone-06-about.md`
Visual direction: Linear.app minimalism + Airbnb.com warmth
File: src/sections/About.tsx
Route: / (scroll to about)

Pre-flight: Read zone plan + design-principles.md + style-guide.md before starting.
Use browser_snapshot only (no screenshots unless I ask).
```
