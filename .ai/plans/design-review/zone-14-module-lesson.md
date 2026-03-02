# Zone 14: Module & Lesson Pages

## Scope
**Routes:** `/learn/:courseSlug/module/:moduleId`, `/learn/:courseSlug/module/:moduleId/lesson/:lessonId`
**Files:**
- `src/pages/ModuleOverviewPage.tsx` (231 lines)
- `src/pages/LessonPage.tsx` (430 lines — largest page component)
- `src/components/LessonRenderer.tsx`

## Current State
- **Both pages use theme tokens throughout** — no hardcoded colors ✓
- ModuleOverviewPage: `bg-muted/50`, `text-muted-foreground`, `text-primary`, `bg-primary/10`, `bg-muted`, `border-primary/50`
- LessonPage: `bg-muted/50`, `bg-primary/10`, `text-primary`, `text-muted-foreground`, `bg-muted`, `hover:bg-muted`
- LessonPage imports: `Button`, `Badge`, `Separator`, `Sheet`, `AnimatedSection`, `ReadingProgress`, `TableOfContents`
- LessonPage has sidebar with lesson list, reading progress bar, table of contents
- LessonRenderer handles content blocks: text, heading, list, step, tip, warning, video, image, callout, quiz

## Reference Docs to Read
1. `.ai/docs/design-principles.md` — Section VI (Module Overview, Lesson Page: readability, media, navigation, step instructions)
2. `.ai/docs/style-guide.md` — Typography Scale (essential for reading experience), Spacing System, Video Standards
3. `.ai/docs/design-review/design-principles-example.md` — Section II (Typography), IV (Loading States, Transitions)

## Review Checklist

### Module Overview Page
- [ ] Module header clear — title, description, lesson count
- [ ] Lesson list ordered with progress tracking
- [ ] Breadcrumb navigation: Course → Module visible
- [ ] Cards/list items have hover states
- [ ] Visual weight guides user to start or continue

### Lesson Page — Reading Experience
- [ ] Content readability: generous line height, max-width for text, proper heading hierarchy
- [ ] Typography follows style-guide scale: headings distinct from body
- [ ] Step-by-step instructions have clear visual separation (numbering, spacing)
- [ ] Code blocks or callouts stand out from regular text
- [ ] Tip and warning content blocks differentiated visually

### Lesson Page — Navigation
- [ ] Previous/Next lesson buttons prominent and clear
- [ ] Back to module link accessible
- [ ] Sidebar lesson list works (desktop: sticky sidebar, mobile: Sheet overlay)
- [ ] Reading progress bar visible and accurate
- [ ] Table of contents functional (auto-generated from headings)

### Lesson Page — Media
- [ ] YouTube embeds responsive (16:9 aspect ratio)
- [ ] Images load with `loading="lazy"`, `decoding="async"`
- [ ] Video thumbnails consistent
- [ ] Image captions readable

### Mobile (375px)
- [ ] Sidebar becomes a Sheet overlay
- [ ] Content readable at narrow width — no overflow
- [ ] Navigation buttons tappable
- [ ] Progress bar visible
- [ ] YouTube embeds scale properly

### Dark Mode
- [ ] Reading experience comfortable in dark mode
- [ ] All content blocks (step, tip, warning, callout) work in dark mode
- [ ] Sidebar background appropriate
- [ ] Progress bar visible

### Language Support
- [ ] Cebuano content renders when language is set (building course)
- [ ] Language switcher visible on lesson and module pages
- [ ] `getText()` / `getItems()` helpers resolve correctly

### Accessibility
- [ ] Heading hierarchy correct (h1 → h2 → h3, no skips)
- [ ] All form elements (lesson select dropdown) have labels
- [ ] Keyboard navigation through sidebar, lesson list, content
- [ ] Focus states on all interactive elements
- [ ] Images have alt text
- [ ] YouTube iframes have `title` attributes

### Code Health
- [ ] No hardcoded colors ✓ (verified in audit)
- [ ] LessonPage at 430 lines — check if should be split
- [ ] LessonRenderer handles all content block types correctly
- [ ] Design tokens from style-guide used consistently

## Prompt
```
@design-reviewer Review Zone 14: Module & Lesson Pages

Zone plan: `.ai/plans/design-review/zone-14-module-lesson.md`
Visual direction: Linear.app minimalism + Airbnb.com warmth
Files: src/pages/ModuleOverviewPage.tsx, src/pages/LessonPage.tsx, src/components/LessonRenderer.tsx
Routes: /learn/building/module/1, /learn/building/module/1/lesson/1

Pre-flight: Read zone plan + design-principles.md + style-guide.md before starting.
Use browser_snapshot only (no screenshots unless I ask).
```
