# Zone 7: Media Showcase

## Scope
**Route:** `/` (media showcase section)
**Files:** `src/sections/MediaShowcase.tsx` (51 lines), `src/components/ui/video-card.tsx`

## Current State
- MediaShowcase is minimal (51 lines), delegates to `VideoCard` and `Section`
- Uses **theme tokens** — `text-muted-foreground`, no hardcoded colors ✓
- Does not import any standard shadcn/ui components — uses custom `VideoCard`

## Reference Docs to Read
1. `.ai/docs/design-principles.md` — Section V (Marketing Patterns), IV (Interaction Design)
2. `.ai/docs/style-guide.md` — Card Usage, Image Standards, Video Standards (16:9, no Shorts, English only)
3. `.ai/docs/design-review/design-principles-example.md` — Section V.A (Multimedia: clear media display, status indicators)

## Review Checklist

### Visual & Spacing
- [ ] Video cards display with consistent thumbnails
- [ ] Grid layout balanced (consistent card sizes)
- [ ] Hover state on cards (lift, shadow, or overlay)
- [ ] 16:9 aspect ratio consistent across all cards
- [ ] Section heading and description consistent with other sections

### Mobile (375px)
- [ ] Cards stack to 1-col or 2-col cleanly
- [ ] Thumbnails scale proportionally
- [ ] No horizontal overflow

### Dark Mode
- [ ] Card backgrounds appropriate in dark mode
- [ ] Thumbnail contrast maintained
- [ ] Borders/shadows adjust for dark backgrounds

### Accessibility
- [ ] Video embeds have `title` attributes
- [ ] Lazy loading on iframes (`loading="lazy"`)
- [ ] Cards keyboard navigable if interactive
- [ ] Aspect ratio maintained (no squished thumbnails)

### Code Health
- [ ] No hardcoded colors ✓ (verified in audit)
- [ ] VideoCard component follows consistent patterns
- [ ] Responsive grid uses proper breakpoints

## Prompt
```
@design-reviewer Review Zone 7: Media Showcase

Zone plan: `.ai/plans/design-review/zone-07-media-showcase.md`
Visual direction: Linear.app minimalism + Airbnb.com warmth
Files: src/sections/MediaShowcase.tsx, src/components/ui/video-card.tsx
Route: / (scroll to media showcase)

Pre-flight: Read zone plan + design-principles.md + style-guide.md before starting.
Use browser_snapshot only (no screenshots unless I ask).
```
