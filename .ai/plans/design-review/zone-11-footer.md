# Zone 11: Footer

## Scope
**Route:** All pages (global component)
**Files:** `src/components/layout/Footer.tsx` (133 lines)

## Current State
- Uses **custom footer tokens**: `bg-footer`, `text-footer-foreground`, `text-footer-muted`, `border-footer-border`, `focus-visible:ring-offset-footer`
- No hardcoded colors ✓ (fully semantic token-based)
- No shadcn/ui component imports — uses only Lucide icons and custom `Logo` component
- Contains: nav links, social icons, contact info, copyright

## Reference Docs to Read
1. `.ai/docs/design-principles.md` — Section III (Layout: Footer), VII (Accessibility)
2. `.ai/docs/style-guide.md` — Dark Mode (warm hue preservation), Responsive Breakpoints
3. `.ai/docs/design-review/design-principles-example.md` — Section III (Layout: consistent alignment, mobile-first)

## Review Checklist

### Visual & Spacing
- [ ] Link organization logical (columns or grouped by category)
- [ ] Social icons visible, properly sized, and evenly spaced
- [ ] Branding (logo or text) present and proportionate
- [ ] Spacing generous — not cramped; footer feels substantial
- [ ] Visual hierarchy: logo/brand → nav links → social → copyright

### Mobile (375px)
- [ ] Columns stack cleanly
- [ ] All links tappable (44px min touch targets)
- [ ] Social icons accessible
- [ ] Copyright and legal text readable

### Dark Mode
- [ ] Footer tokens (`bg-footer`, `text-footer-foreground`, etc.) work in both modes
- [ ] No doubled-up dark backgrounds (footer already dark + dark mode)
- [ ] Social icon contrast maintained
- [ ] Border between content and footer appropriate in both modes

### Accessibility
- [ ] Semantic `<footer>` element
- [ ] All links functional and descriptive
- [ ] Keyboard navigable (tab through all links logically)
- [ ] Social links have `aria-label` (icon-only links need labels)
- [ ] Skip-navigation target (if applicable)

### Code Health
- [ ] Custom `footer-*` tokens defined in `index.css`
- [ ] No hardcoded colors ✓ (verified in audit)
- [ ] Uses `Logo` component consistently with Header

## Prompt
```
@design-reviewer Review Zone 11: Footer

Zone plan: `.ai/plans/design-review/zone-11-footer.md`
Visual direction: Linear.app minimalism + Airbnb.com warmth
File: src/components/layout/Footer.tsx
Route: all pages — check / and /learn at minimum

Pre-flight: Read zone plan + design-principles.md + style-guide.md before starting.
Use browser_snapshot only (no screenshots unless I ask).
```
