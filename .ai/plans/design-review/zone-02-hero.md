# Zone 2: Hero Section

## Scope
**Route:** `/` (top of homepage)
**Files:** `src/sections/Hero.tsx` (102 lines)

## Current State
- Uses **hardcoded colors**: `bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-700`, `bg-black/60`, `text-neutral-300`, `bg-white/10`, `border-white/30`
- Background video (`/videos/fire-test.mp4`) with dark overlay
- Badge, headline, subheadline, two CTA buttons
- Imports: `Button`, `Badge`

## Known Issues
- **Hardcoded neutral grays** — Should use theme tokens (warm hue 75° grays, not cool neutrals)
- **`bg-white/10` badge** — Should use a theme-aware token
- **No `poster` fallback** on video element (or verify if present)
- Hero is the first impression — must be cinematic and impactful

## Reference Docs to Read
1. `.ai/docs/design-principles.md` — Section V (Marketing Page Patterns / Hero Section)
2. `.ai/docs/style-guide.md` — Color System (oklch tokens), Button Variants, Video Standards
3. `.ai/docs/design-review/design-principles-example.md` — Section I (Core Design Philosophy), II (Color Palette)

## Review Checklist

### Visual & Spacing
- [ ] Video background plays (muted, looping, autoplay)
- [ ] Dark overlay provides sufficient text contrast (WCAG AA on overlaid text)
- [ ] Headline typography is bold and impactful — matches "Display" scale (text-4xl/text-5xl)
- [ ] CTA buttons are prominent and properly styled (amber primary)
- [ ] Spacing feels cinematic — generous padding, not cramped
- [ ] Badge adds context without clutter

### Color Tokens
- [ ] Replace `from-neutral-900 via-neutral-800 to-neutral-700` with theme-aware dark tokens
- [ ] Replace `bg-black/60` overlay with theme token or `bg-background/60` equivalent
- [ ] Replace `text-neutral-300` with `text-muted-foreground` or similar
- [ ] Replace `bg-white/10` badge with theme-aware token
- [ ] All hero colors should work seamlessly in both light/dark mode

### Mobile (375px)
- [ ] Headline readable at mobile sizes
- [ ] CTAs accessible and tappable (44px min touch target)
- [ ] Video still works or degrades gracefully
- [ ] No horizontal overflow

### Dark Mode
- [ ] Overlay adjusts appropriately (hero is already dark — dark mode should still look good)
- [ ] No double-darkness issue

### Accessibility
- [ ] Heading hierarchy: single `<h1>` on the page
- [ ] CTA buttons have proper focus states
- [ ] Video has `poster` fallback for non-autoplay browsers
- [ ] Alt text or `aria-label` for background media
- [ ] No layout shift on video load
- [ ] Reduced motion: video should still display poster/fallback

### Code Health
- [ ] Eliminate all hardcoded color values
- [ ] Use design tokens from style-guide.md color system
- [ ] Video element has required attributes: `muted`, `autoPlay`, `loop`, `playsInline`

## Prompt
```
@design-reviewer Review Zone 2: Hero Section

Zone plan: `.ai/plans/design-review/zone-02-hero.md`
Visual direction: Linear.app minimalism + Airbnb.com warmth
File: src/sections/Hero.tsx
Route: / (top of page)

Pre-flight: Read zone plan + design-principles.md + style-guide.md before starting.
Use browser_snapshot only (no screenshots unless I ask).
```
