# Zone 13: Course Landing Page

## Scope
**Route:** `/learn/:courseSlug` (e.g., `/learn/building`, `/learn/design`)
**Files:** `src/pages/CoursePage.tsx` (186 lines), `src/components/CourseModuleCard.tsx`

## Current State
- Hero uses **hardcoded colors**: `from-neutral-900 via-neutral-800 to-neutral-700`, `text-neutral-300`, `text-neutral-400`, `bg-white/10 text-white hover:bg-white/20`, `border-neutral-600`
- Body uses theme tokens: `bg-card`, `text-muted-foreground`, `text-primary`, `bg-primary/10`
- Wraps with `LanguageProvider` for building course (Cebuano support)
- Shows `LanguageDialog` on first visit + `LanguageSwitcher`
- Imports: `Badge`, `Button`, `Card`, `AnimatedSection`

## Known Issues
- **Same hardcoded hero gradient** as other pages
- **`border-neutral-600`** in dividers
- **`bg-white/10` badges** not theme-aware

## Reference Docs to Read
1. `.ai/docs/design-principles.md` — Section VI (Course Landing Page: hero, curriculum, outcomes, CTA)
2. `.ai/docs/style-guide.md` — Card Usage (course module cards), Color System, Typography
3. `.ai/docs/design-review/design-principles-example.md` — Section III (Visual Hierarchy), V.C (Configuration: logical grouping)

## Review Checklist

### Visual & Spacing
- [ ] Course hero impactful — conveys course value
- [ ] Module cards show clear progression (numbered, with lesson counts)
- [ ] Curriculum section scannable and well-organized
- [ ] Outcomes/learning objectives clear
- [ ] CTA placement prominent ("Start Learning")
- [ ] Cross-promotion link to other course visible but not distracting

### Color Tokens
- [ ] Replace hardcoded hero gradient with theme tokens
- [ ] Replace `text-neutral-*` with theme-aware tokens
- [ ] Replace `bg-white/10` badges
- [ ] Replace `border-neutral-600` with `border-border`

### Language Support
- [ ] Language dialog appears on first visit (building course only)
- [ ] Language switcher visible and functional
- [ ] Cebuano translations render correctly (if in building course)
- [ ] Design course has no language UI

### Mobile (375px)
- [ ] Module cards stack cleanly
- [ ] Hero adjusts proportionally
- [ ] CTA buttons tappable
- [ ] Language switcher accessible on mobile

### Dark Mode
- [ ] Hero section not double-dark
- [ ] Module cards readable
- [ ] All text and borders adapt

### Accessibility
- [ ] Heading hierarchy: h1 for course title
- [ ] Module cards navigable by keyboard
- [ ] Progress indicators (if any) accessible
- [ ] Language dialog has proper focus management

### Code Health
- [ ] Fix all hardcoded colors
- [ ] `CourseModuleCard` uses design tokens consistent with CardUsage in style-guide
- [ ] Language wrapping doesn't cause unnecessary re-renders

## Prompt
```
@design-reviewer Review Zone 13: Course Landing Page

Zone plan: `.ai/plans/design-review/zone-13-course-landing.md`
Visual direction: Linear.app minimalism + Airbnb.com warmth
Files: src/pages/CoursePage.tsx, src/components/CourseModuleCard.tsx
Route: /learn/building and /learn/design

Pre-flight: Read zone plan + design-principles.md + style-guide.md before starting.
Use browser_snapshot only (no screenshots unless I ask).
```
