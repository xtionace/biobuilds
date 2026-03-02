# Zone 1: Header & Navigation

## Scope
**Route:** All pages (global component)
**Files:** `src/components/layout/Header.tsx` (175 lines), `src/components/Logo.tsx`, `src/components/ThemeToggle.tsx`

## Current State
- Header uses **theme tokens throughout** — no hardcoded colors ✓
- Uses `bg-background/80 backdrop-blur-lg` for glassmorphism effect
- Sticky header with `border-border/40` separator
- Desktop nav with `gap-6` between links
- Mobile nav via shadcn `Sheet` component
- Active link underline uses `scale-x` + `opacity` animation
- "Courses" CTA uses `Button` default (amber) variant
- Imports: `Button`, `Sheet`, `SheetClose`, `SheetContent`, `SheetHeader`, `SheetTitle`, `SheetTrigger`

## Reference Docs to Read
1. `.ai/docs/design-principles.md` — Sections I (Core Philosophy), II (Design System Foundation / Core Components), III (Layout, Sticky Header), IV (Interaction Design)
2. `.ai/docs/style-guide.md` — Button Variants, Responsive Breakpoints, Dark Mode
3. `.ai/docs/design-review/design-principles-example.md` — Section IV (Interaction Design & Animations)

## Review Checklist

### Visual & Spacing
- [ ] Logo size and placement look balanced alongside nav
- [ ] Nav link spacing feels airy (not cramped) — currently `gap-6` (24px)
- [ ] Active page indicator works correctly with underline transition
- [ ] Sticky header on scroll — subtle, not heavy border
- [ ] "Courses" CTA button stands out but isn't heavy
- [ ] Theme toggle visible and appropriately sized
- [ ] Header height provides breathing room without being too tall

### Mobile
- [ ] Hamburger menu opens smoothly, items well-spaced
- [ ] Mobile sheet has proper padding (was fixed to `px-4`)
- [ ] Mobile nav items have active state indicator
- [ ] Theme toggle accessible in mobile menu

### Dark Mode
- [ ] Header looks intentional in dark mode (not just inverted)
- [ ] Backdrop blur still effective on dark backgrounds
- [ ] Border separator subtle in both modes

### Accessibility
- [ ] Semantic HTML: `<header>`, `<nav>`, proper ARIA
- [ ] Keyboard navigation: Tab through all nav items logically
- [ ] Focus states visible on all interactive elements (using `--ring` token)
- [ ] Mobile menu has focus trap (Sheet component should provide this)
- [ ] Skip-navigation link present (or note as missing)

### Code Health
- [ ] No hardcoded colors (currently clean ✓ — verify after changes)
- [ ] Uses design tokens from style-guide.md
- [ ] Component follows shadcn/ui patterns

## Previous Work
- Underline transition was already improved (conditional render → `scale-x`/`opacity` animation)
- Mobile sheet padding was already fixed (`px-4`)
- See `.ai/plans/design-zone-1-header-navigation.md` for history (this file supersedes it)

## Prompt
```
@design-reviewer Review Zone 1: Header & Navigation

Zone plan: `.ai/plans/design-review/zone-01-header-navigation.md`
Visual direction: Linear.app minimalism + Airbnb.com warmth
Files: Header.tsx, Logo.tsx, ThemeToggle.tsx
Route: all pages — check / and /learn at minimum

Pre-flight: Read zone plan + design-principles.md + style-guide.md before starting.
Use browser_snapshot only (no screenshots unless I ask).
```
