# Zone 12: Course Selection Page

## Scope
**Route:** `/learn`
**Files:** `src/pages/CourseSelectionPage.tsx` (87 lines), `src/components/CourseCard.tsx`

## Current State
- Hero section uses **hardcoded colors**: `from-neutral-900 via-neutral-800 to-neutral-700`, `text-neutral-300`, `text-neutral-400`, `text-neutral-600`, `bg-white/10 text-white hover:bg-white/20`
- Body section uses theme tokens correctly: `text-muted-foreground`, `bg-primary/10`, `text-primary`
- Imports: `Badge`, `AnimatedSection`

## Known Issues
- **Same hardcoded hero gradient** as Hero.tsx and CoursePage.tsx — inconsistent with theme tokens
- **`bg-white/10 text-white` badges** — not theme-aware
- **`text-neutral-300/400/600`** — should use `text-muted-foreground` etc.

## Reference Docs to Read
1. `.ai/docs/design-principles.md` — Section VI (Course Selection Page: course cards, visual distinction, progress)
2. `.ai/docs/style-guide.md` — Card Usage (course selection cards), Color System, Responsive Breakpoints
3. `.ai/docs/design-review/design-principles-example.md` — Section III (Layout & Visual Hierarchy)

## Review Checklist

### Visual & Spacing
- [ ] Course cards visually distinct for Building vs Design courses
- [ ] Card grid balanced (2 cards side by side on desktop)
- [ ] Hero/header area for the page — impactful but not overwhelming
- [ ] CTA on each card clear (link/button to course page)
- [ ] Badge/metadata (module count, difficulty) well-placed
- [ ] Typography hierarchy: page title → description → card titles

### Color Tokens
- [ ] Replace `from-neutral-900 via-neutral-800 to-neutral-700` with theme tokens
- [ ] Replace `text-neutral-300/400/600` with theme-aware tokens
- [ ] Replace `bg-white/10 text-white` badges with theme tokens
- [ ] Ensure hero section works in both light and dark mode

### Mobile (375px)
- [ ] Cards stack cleanly (1-col)
- [ ] Hero adjusts — text stays readable
- [ ] No horizontal overflow

### Dark Mode
- [ ] Hero not double-dark
- [ ] Cards readable in dark mode
- [ ] All text contrast maintained

### Accessibility
- [ ] Heading hierarchy on page (h1 for page, h2/h3 for cards)
- [ ] Card links/buttons accessible (proper `<a>` or `<button>`)
- [ ] Badge content meaningful (not just decorative)
- [ ] Focus states on cards

### Code Health
- [ ] Fix all hardcoded colors in hero section
- [ ] CourseCard component reviewed for token usage
- [ ] Consistent patterns with other pages

## Prompt
```
@design-reviewer Review Zone 12: Course Selection Page

Zone plan: `.ai/plans/design-review/zone-12-course-selection.md`
Visual direction: Linear.app minimalism + Airbnb.com warmth
Files: src/pages/CourseSelectionPage.tsx, src/components/CourseCard.tsx
Route: /learn

Pre-flight: Read zone plan + design-principles.md + style-guide.md before starting.
Use browser_snapshot only (no screenshots unless I ask).
```
