# Feature: Phase 7 — Design Overhaul

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

A comprehensive visual design overhaul of the BioBuilds marketing site and free course experience. The goal is to transform a functional-but-utilitarian site into a visually compelling, best-in-class platform inspired by Stripe, Linear, and top educational platforms like Brilliant.org and Khan Academy.

The overhaul addresses 7 core problems:

1. **Contact section is sparse** — just 3 info cards duplicating footer content, no form
2. **Lesson instruction cards are boring** — `step` blocks are plain muted boxes with no visual hierarchy
3. **Courses lack visual richness** — text-on-gradient heroes, no imagery, monotone layouts
4. **No animations or micro-interactions** — everything loads statically
5. **Dark mode inconsistencies** — hardcoded neutral colors throughout
6. **No social proof** — no testimonials, trust signals, or partner logos
7. **Marketing sections need visual storytelling** — text-heavy, icon-only patterns

## User Story

As a Philippine builder, contractor, or eco-conscious homeowner visiting biobuildsystems.com  
I want to see a professional, visually rich website that demonstrates credibility and engages me  
So that I trust BioBuilds as a serious company and feel motivated to complete the free courses

## Problem Statement

The site looks like a developer-built MVP — functional navigation and content structure, but lacking the visual polish, animations, media richness, and design craft that builds trust and engagement. Course pages in particular feel like documentation rather than an educational experience.

## Solution Statement

A 5-sub-phase design overhaul that starts with the home page marketing sections, then improves the course experience, then the lesson experience, then global components, and finally polish/performance. Each sub-phase is independently deployable.

## Feature Metadata

**Feature Type**: Enhancement (major visual overhaul)  
**Estimated Complexity**: High  
**Primary Systems Affected**: All pages, all sections, Header, Footer, LessonRenderer, CourseCard, CourseModuleCard, Section component, index.css  
**Dependencies**: No new npm packages required for core work. Optional: framer-motion or CSS-only animations, Formspree/Web3Forms for contact form.

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

**Design System:**
- `.ai/docs/design-principles.md` — Full design checklist, color/spacing/typography rules
- `.ai/docs/style-guide.md` — Brand tokens, color system (oklch), component patterns
- `src/index.css` (lines 1-142) — CSS custom properties, theme tokens, base styles

**Core Layout:**
- `src/App.tsx` (lines 1-84) — Route structure, Layout wrapper, lazy loading
- `src/components/Section.tsx` (35 lines) — Section wrapper with 3 variants (default, muted, dark)
- `src/components/layout/Header.tsx` (140 lines) — Sticky header, desktop/mobile nav, Sheet drawer
- `src/components/layout/Footer.tsx` (105 lines) — 4-column footer with hardcoded dark colors

**Marketing Pages:**
- `src/pages/HomePage.tsx` — Composes: Hero → Benefits → CourseBanner → Product → WhyRice → About → Contact
- `src/sections/Hero.tsx` (93 lines) — Video background hero, dot overlay, CTAs
- `src/sections/Benefits.tsx` (97 lines) — 8 icon cards in 4-col grid
- `src/sections/Product.tsx` (268 lines) — Carousel + manufacturing steps + specs + use cases
- `src/sections/WhyRice.tsx` (208 lines) — Stats grid + comparison table + callout
- `src/sections/About.tsx` (97 lines) — Mission/Vision cards + story (hardcoded dark colors)
- `src/sections/Contact.tsx` (82 lines) — 3 info cards (phone, email, location)
- `src/sections/CourseBanner.tsx` (31 lines) — Dark gradient banner linking to /learn
- `src/sections/MediaShowcase.tsx` (56 lines) — 4 VideoCards in grid

**Course Pages:**
- `src/pages/CourseSelectionPage.tsx` — Dark hero + 2-col CourseCard grid
- `src/pages/CoursePage.tsx` — Course hero + CourseModuleCard grid + cross-promo
- `src/pages/ModuleOverviewPage.tsx` — Module header + lesson card list + prev/next
- `src/pages/LessonPage.tsx` (382 lines) — Two-column layout, sidebar, lesson content + nav
- `src/components/CourseCard.tsx` (90 lines) — Icon + title + description + badges + CTA
- `src/components/CourseModuleCard.tsx` (105 lines) — Module card with topics + progress bar
- `src/components/LessonRenderer.tsx` (190 lines) — Content block renderer (paragraph, heading, list, tip, warning, step, youtube, image, overview)

**Data/Types:**
- `src/types/course.ts` (67 lines) — Course, Module, Lesson, LessonContent types
- `src/data/courses.ts` (429 lines) — Course definitions with modules and lesson imports
- `src/data/lessons/building/module-1.ts` (1105 lines) — Example lesson content with Cebuano translations

### New Files to Create

**Sub-Phase 7A (Marketing):**
- `src/components/ui/animated-section.tsx` — Scroll-triggered animation wrapper
- `src/sections/Testimonials.tsx` — Social proof section with placeholder testimonials
- `src/sections/Contact.tsx` — Full redesign (contact form + info sidebar)

**Sub-Phase 7C (Lesson Experience):**
- `src/components/ui/reading-progress.tsx` — Sticky reading progress bar
- `src/components/ui/table-of-contents.tsx` — Auto-generated sticky TOC from headings

**Sub-Phase 7D (Global):**
- `src/components/ui/scroll-to-top.tsx` — Floating back-to-top button

### Relevant Documentation

- [Tailwind CSS Animations](https://tailwindcss.com/docs/animation) — For scroll-triggered and hover animations
- [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) — For scroll-triggered animations (no library needed)
- [Web3Forms](https://web3forms.com/) — Free contact form backend (no server required, works with React)
- [Formspree](https://formspree.io/) — Alternative contact form backend
- [shadcn/ui Components](https://ui.shadcn.com/) — Available components to add: Progress, Carousel, Tooltip
- [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) — Respecting user motion preferences

### Patterns to Follow

**Animation Pattern (new — establish this):**
```tsx
// Use Intersection Observer + CSS transitions. No heavy animation library.
// Respect prefers-reduced-motion by checking the media query.
// Apply via a reusable hook or wrapper component.
```

**Section Variant Pattern (existing):**
```tsx
// src/components/Section.tsx
const variantClasses = {
  default: "bg-background text-foreground",
  muted: "bg-muted text-foreground",
  dark: "bg-neutral-900 text-neutral-100", // FIX: should use theme tokens
}
```

**LessonContent Block Pattern (existing):**
```typescript
// src/types/course.ts — Every block has a type discriminator
export interface LessonContent {
  type: "paragraph" | "heading" | "list" | "tip" | "warning" | "step" | "youtube" | "image" | "overview"
  // New types to add: "callout" | "quiz" | "numbered-step"
}
```

**Naming Conventions:**
- Components: PascalCase (`ScrollToTop.tsx`, `ReadingProgress.tsx`)
- Hooks: camelCase with `use` prefix (`useScrollProgress.ts`)
- CSS: Tailwind utilities only, no separate CSS files
- Sections: singular noun matching the section content (`Testimonials.tsx`)

---

## IMPLEMENTATION PLAN

This plan is split into 5 sub-phases. Each sub-phase is independently deployable and testable. Execute them in order (A → B → C → D → E) as each builds on the previous.

### Sub-Phase 7A: Home Page Marketing Overhaul
Transform the home page from functional to visually stunning. Focus on the marketing sections that create first impressions.

### Sub-Phase 7B: Course Experience Overhaul
Elevate the course selection, course landing, and module overview pages from utilitarian to engaging.

### Sub-Phase 7C: Lesson Experience Overhaul
Transform the actual learning experience with richer content blocks, better navigation, and visual aids.

### Sub-Phase 7D: Global Components & Micro-interactions
Polish shared components (Header, Footer, Section) and add site-wide enhancements.

### Sub-Phase 7E: Polish & Performance
Final audit pass for accessibility, performance, responsive design, and dark mode.

---

## STEP-BY-STEP TASKS

> **IMPORTANT**: Execute every task in order, top to bottom within each sub-phase.  
> Images and videos referenced below should be PLACEHOLDERS — the site owner will source real assets.  
> All changes must maintain Cebuano language support for the Building course.

---

### SUB-PHASE 7A: HOME PAGE MARKETING OVERHAUL

#### Task A1: CREATE `src/hooks/useScrollAnimation.ts` — Intersection Observer hook

- **IMPLEMENT**: Custom hook that returns a `ref` and `isVisible` boolean. Uses IntersectionObserver with configurable `threshold` (default 0.1) and `rootMargin`. Checks `prefers-reduced-motion` — if user prefers reduced motion, returns `isVisible: true` always (no animation delay).
- **PATTERN**: Follow existing hook patterns in `src/hooks/` (e.g., `useTheme.ts`)
- **VALIDATE**: Import in a test component, verify it triggers on scroll

#### Task A2: CREATE `src/components/ui/animated-section.tsx` — Scroll animation wrapper

- **IMPLEMENT**: A wrapper component that uses `useScrollAnimation` to apply CSS transition classes. Props: `direction` ("up" | "left" | "right" | "fade"), `delay` (ms), `duration` (ms, default 600), `children`. Uses Tailwind transition utilities + transform for the animation. Renders as a `<div>` with `transition-all` and conditional opacity/transform classes.
- **PATTERN**: Compose with existing `<Section>` component — AnimatedSection wraps content INSIDE Section, not the Section itself
- **VALIDATE**: `pnpm build` succeeds

#### Task A3: UPDATE `src/sections/Benefits.tsx` — Visual redesign

- **IMPLEMENT**:
  - Wrap each card in `<AnimatedSection>` with staggered delays (0, 100, 200, 300ms per row)
  - Increase card size — add image placeholder area at top of each card (a muted rounded box with a Lucide icon centered, roughly 120px tall)
  - Add `hover:-translate-y-1 hover:shadow-lg transition-all duration-300` to each card
  - Group cards into 2 rows of 4 for a cleaner visual rhythm
  - Make the icon container larger (size-12 instead of size-8)
  - Add a subtle `border-primary/0 hover:border-primary/30` border transition
- **GOTCHA**: The benefit data array is inline in the component. Keep it that way for simplicity.
- **VALIDATE**: Visual check at desktop (1440px) and mobile (375px)

#### Task A4: UPDATE `src/sections/Product.tsx` — Carousel and layout enhancements

- **IMPLEMENT**:
  - Add pagination dots below the carousel (small circles, active dot filled with `bg-primary`)
  - Add keyboard navigation (left/right arrow keys when carousel is focused)
  - Add a full-width hero image placeholder between the section header and carousel (an `aspect-[21/9]` muted box with camera icon + "Product hero image" text)
  - Wrap each sub-section (manufacturing steps, specs, use cases) in AnimatedSection
  - Add `aria-label` to carousel navigation buttons
- **GOTCHA**: Carousel scroll position tracking needs a scroll event listener to update active dot
- **VALIDATE**: Test keyboard navigation, check dots update on scroll

#### Task A5: UPDATE `src/sections/About.tsx` — Theme-aware + photos

- **IMPLEMENT**:
  - Replace ALL hardcoded colors (`bg-neutral-800`, `border-neutral-700`, `text-neutral-100/300/400`) with theme tokens
  - For dark section: use `bg-card` for the cards inside and `text-card-foreground` for text (the Section dark variant handles the outer bg)
  - Add a team/location photo placeholder area — two `aspect-[4/3]` placeholder boxes in a 2-col grid above the story text, with placeholder text "Team photo" and "Location / factory photo"
  - Wrap content blocks in AnimatedSection
- **VALIDATE**: Check both light and dark mode appearance

#### Task A6: REDESIGN `src/sections/Contact.tsx` — Contact form + info layout

- **IMPLEMENT**: Complete redesign with a split layout:
  - LEFT (60%): A proper contact form with fields: Name (input), Email (input), Message (textarea), Submit button. The form should use a simple `mailto:` link construction or `action="https://formsubmit.co/sales@biobuildsystems.com"` as a zero-dependency approach (can be upgraded to Web3Forms/Formspree later). Include basic client-side validation (required fields, email format).
  - RIGHT (40%): Contact info cards (Phone, Email, Location — keep existing data), social media link placeholders (Facebook, Instagram icons with # hrefs), and an embedded map placeholder (a muted box with MapPin icon + "Google Maps embed" text)
  - Add AnimatedSection wrapper
  - Use proper form labels, `htmlFor` attributes, and error states using existing shadcn `Input`, `Label`, `Textarea` components
- **GOTCHA**: The shadcn `Input`, `Label`, `Textarea` components are already installed. No need to add new shadcn components.
- **VALIDATE**: Form submits (or at minimum does not error), responsive at all breakpoints

#### Task A7: CREATE `src/sections/Testimonials.tsx` — Social proof section

- **IMPLEMENT**: New section between WhyRice and About on the home page. Contains:
  - Section header: Badge "What People Say" + H2 "Trusted by Builders" + subtitle
  - 3 testimonial cards in a grid (`1 → md:3`), each with:
    - A large quote icon (Lucide `Quote`) in `text-primary/20`
    - Placeholder quote text (e.g., "BioBuilds eco blocks transformed how we think about sustainable construction in our province...")
    - Author name placeholder, role placeholder, location placeholder
    - Star rating (5 filled stars using Lucide `Star`)
  - Below: a "partner logos" strip — 4-6 muted placeholder boxes with "Partner Logo" text in a centered flex row
  - Wrap in AnimatedSection with stagger
- **PATTERN**: Use Section variant `muted`. Follow existing section heading pattern (Badge → H2 → p).
- **VALIDATE**: Check light/dark mode, responsive layout

#### Task A8: UPDATE `src/sections/CourseBanner.tsx` — Visual enhancement

- **IMPLEMENT**:
  - Add a subtle background pattern or gradient mesh effect (CSS only — e.g., radial gradient blobs at low opacity)
  - Add an image placeholder on the right side (a 200px wide illustration-style box showing "Course illustration")
  - Add AnimatedSection wrapper
  - Add a subtle `text-primary` glow effect on the "Free Courses" label
- **VALIDATE**: Check visual appearance in light/dark mode

#### Task A9: UPDATE `src/pages/HomePage.tsx` — Add Testimonials section + reorder

- **IMPLEMENT**:
  - Import `Testimonials` section
  - Insert between `WhyRice` and `About` in the render order
  - New order: Hero → Benefits → MediaShowcase → CourseBanner → Product → WhyRice → Testimonials → About → Contact
  - Move MediaShowcase up in the order (after Benefits, before CourseBanner) to add visual variety earlier in the page
- **VALIDATE**: Full page screenshot at 1440px, verify section flow makes sense

#### Task A10: UPDATE `src/sections/WhyRice.tsx` — Table and animation polish

- **IMPLEMENT**:
  - Add alternating row backgrounds to the comparison table (`even:bg-muted/30`)
  - Add a checkmark icon (Lucide `Check`) in the winning column cells instead of just bold text
  - Add hover state on table rows (`hover:bg-muted/50`)
  - Wrap the hemp callout in a card-like container with an icon (Lucide `HelpCircle`)
  - Add AnimatedSection to each content block (stats, table, callout)
- **VALIDATE**: Table readability on mobile (horizontal scroll still works)

---

### SUB-PHASE 7B: COURSE EXPERIENCE OVERHAUL

#### Task B1: UPDATE `src/components/CourseCard.tsx` — Visual redesign

- **IMPLEMENT**:
  - Add a thumbnail image placeholder area at the top of the card: `aspect-[16/9]` muted box with course icon centered. This is where a course cover image will go later.
  - Add hover animation: `hover:-translate-y-1 hover:shadow-xl transition-all duration-300`
  - Make the entire card clickable (wrap in Link or add onClick to Card) instead of just the CTA button. Keep the CTA button as well for visual affordance.
  - Fix dark-mode badge colors: replace hardcoded `bg-green-100/text-green-800` etc. with theme-aware classes or `bg-primary/10 text-primary` for all levels
  - Add course color accent — a thin top border in the course's accent color (use `border-t-4` with a color prop)
- **GOTCHA**: The card is used in both CourseSelectionPage and CourseCurriculum. Test both.
- **VALIDATE**: Dark mode appearance, click behavior, responsive layout

#### Task B2: UPDATE `src/components/CourseModuleCard.tsx` — Visual redesign

- **IMPLEMENT**:
  - Add a small thumbnail placeholder at top of card: `aspect-[3/1]` muted gradient box (subtle, just for visual lift)
  - Replace the thin progress bar with a circular progress ring (SVG circle with stroke-dasharray) — show percentage in center
  - Add `hover:-translate-y-0.5 hover:shadow-md transition-all duration-200`
  - Fix badge dark-mode colors (same approach as CourseCard)
  - Add a right-pointing chevron icon as a click affordance
  - Fix ARIA: add `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax` to progress indicator
- **VALIDATE**: Progress ring works at 0%, 50%, 100%; dark mode; keyboard navigation

#### Task B3: UPDATE `src/pages/CourseSelectionPage.tsx` — Richer hero + layout

- **IMPLEMENT**:
  - Add a hero image placeholder behind the gradient (a large muted overlay area with "Hero image — students learning" placeholder text)
  - Add course count stat: "2 courses · 12 modules · 65 lessons · 100% free"
  - Add a subtle scroll-down indicator (animated chevron below the hero text)
  - Add AnimatedSection to the course cards
  - Consider: add a "Why learn with us?" mini-section below the cards with 3 icon items (Free, Self-Paced, Philippine-Focused)
- **VALIDATE**: Full page screenshot at desktop and mobile

#### Task B4: UPDATE `src/pages/CoursePage.tsx` — Richer course landing

- **IMPLEMENT**:
  - Add a hero image/video placeholder in the dark hero area (background image placeholder with gradient overlay)
  - Add a "What you'll learn" quick outcomes list (3-4 bullet points pulled from module descriptions) between the hero and module grid
  - Wrap module cards in AnimatedSection with stagger
  - Enhance cross-promotion banner: add the other course's icon and a visual card style instead of plain text
  - Add estimated completion time as a prominent stat in the hero
- **VALIDATE**: Both `/learn/building` and `/learn/design` render correctly

#### Task B5: UPDATE `src/pages/ModuleOverviewPage.tsx` — Visual enhancement

- **IMPLEMENT**:
  - Add module hero image placeholder at top (a `aspect-[21/9]` or `aspect-[3/1]` muted box with the module icon centered large)
  - Redesign lesson cards: add a subtle thumbnail placeholder area on the left (small 48px square muted box), improve spacing, add description preview text if available
  - Enhance the progress bar section — show "X of Y complete" text alongside the visual bar
  - Add AnimatedSection to the lesson list with stagger
- **VALIDATE**: Check with 0% progress and >0% progress states

#### Task B6: REFACTOR — Extract `getDifficulty()` utility

- **IMPLEMENT**: The `getDifficulty()` function (mapping difficulty → color/label) is duplicated in CoursePage.tsx and ModuleOverviewPage.tsx. Extract to `src/lib/utils.ts` and update imports in both files.
- **VALIDATE**: Both pages render correctly after refactor

---

### SUB-PHASE 7C: LESSON EXPERIENCE OVERHAUL

#### Task C1: UPDATE `src/types/course.ts` — Add new content block types

- **IMPLEMENT**: Extend the `LessonContent` type union:
  ```typescript
  type: "paragraph" | "heading" | "list" | "tip" | "warning" | "step" | "youtube" | "image" | "overview" | "callout" | "numbered-steps"
  ```
  Add new optional fields:
  - `stepNumber?: number` — for numbered-steps blocks
  - `variant?: "info" | "key-concept" | "remember" | "example"` — for callout blocks
  - `steps?: Array<{ text: string; text_ceb?: string; image?: string }>` — for numbered-steps (a group of sequential steps rendered as a visual timeline)
- **GOTCHA**: Existing `step` type must continue working exactly as before. `numbered-steps` is a NEW type for the enhanced visual.

#### Task C2: UPDATE `src/components/LessonRenderer.tsx` — Enhanced content blocks

- **IMPLEMENT**:
  - **Redesign `step` block**: Add a step number indicator (auto-count based on consecutive step blocks). Use a left-border accent line (`border-l-4 border-primary`), larger padding, step number in a primary circle badge on the left. Add optional image placeholder (if `block.src` exists, show the image; this reuses the existing `src` field).
  - **Add `callout` block**: A branded box with icon, title, and body. Variants:
    - `info` — blue theme (like tip but with a title bar)
    - `key-concept` — primary/amber theme with a lightbulb icon
    - `remember` — green theme with a bookmark icon
    - `example` — muted theme with a code/file icon
  - **Add `numbered-steps` block**: Renders a vertical timeline of steps with:
    - Numbered circles (`1`, `2`, `3`...) connected by a vertical line
    - Each step has a text description and an optional image placeholder
    - Clean spacing between steps
  - Ensure all new blocks support Cebuano via `getText()`/`getItems()` pattern
- **PATTERN**: Follow existing block pattern in `ContentBlock` switch statement
- **VALIDATE**: Create a test lesson with all new block types, verify rendering

#### Task C3: CREATE `src/components/ui/reading-progress.tsx` — Reading progress bar

- **IMPLEMENT**: A thin (3px) fixed-top progress bar that fills based on scroll position through the main content area. Uses warm primary color (`bg-primary`). Positioned at `top-16` (below header). Only visible on lesson pages. Uses `useEffect` with scroll listener + `requestAnimationFrame` for performance. Respects `prefers-reduced-motion`.
- **VALIDATE**: Smooth progress as user scrolls through a long lesson

#### Task C4: CREATE `src/components/ui/table-of-contents.tsx` — Sticky TOC

- **IMPLEMENT**: A component that:
  - Scans lesson content for `heading` blocks (h2, h3) and builds a nested list
  - Renders as a sticky sidebar element on desktop (positioned alongside the lesson sidebar or within it)
  - Highlights the currently visible heading based on Intersection Observer
  - On mobile: hidden by default, accessible via a floating button or collapsed into the existing lesson drawer
  - Uses smooth scroll to navigate to headings
- **GOTCHA**: The LessonPage already has a sidebar with lesson navigation. The TOC should either be integrated INTO the existing sidebar (below the lesson list, in a collapsible section) or replace the sidebar on long lessons. Recommend: add as a collapsible section inside the existing sidebar.
- **VALIDATE**: TOC links work, active heading highlights on scroll

#### Task C5: UPDATE `src/pages/LessonPage.tsx` — Integrate new components

- **IMPLEMENT**:
  - Add `ReadingProgress` bar at the top
  - Add `TableOfContents` component to the sidebar (below the lesson list, in a collapsible "On this page" section)
  - Redesign prev/next navigation: instead of plain buttons, use cards showing the lesson title, module name, and a small arrow. Show lesson thumbnail placeholder.
  - Add estimated reading time calculation (word count / 200 wpm) displayed in the lesson header
  - Add AnimatedSection to the main content for subtle entrance animation
- **VALIDATE**: Full page screenshot at desktop and mobile, test sidebar TOC behavior

#### Task C6: ADD video and image placeholders to existing lesson content

- **IMPLEMENT**: Go through the building course lesson data files and add placeholder entries for images and videos where they would significantly improve comprehension. Use `"TODO_"` prefix for video IDs and descriptive `src` paths for images.
  - For each lesson, identify 2-3 key moments where a visual would help
  - Add `{ type: "image", src: "/images/lessons/building/b-mX/placeholder-descriptive-name.png", alt: "Description of what should be here", caption: "What this image shows" }` blocks
  - Add `{ type: "youtube", videoId: "TODO_description", title: "Suggested Video: Description", caption: "What this video should demonstrate" }` blocks
  - **DO NOT add to lessons that already have images/videos** — only add to content gaps
  - Focus on module 1-3 first (highest traffic lessons)
- **GOTCHA**: Each lesson file has Cebuano translations. Add `alt_ceb`, `caption_ceb`, `title_ceb` for new blocks.
- **VALIDATE**: Lesson pages render placeholder states correctly

---

### SUB-PHASE 7D: GLOBAL COMPONENTS & MICRO-INTERACTIONS

#### Task D1: UPDATE `src/components/layout/Header.tsx` — Visual polish

- **IMPLEMENT**:
  - Add glassmorphism: change `bg-background` to `bg-background/80 backdrop-blur-lg`
  - Add active link indicator: detect current route via `useLocation()` from react-router-dom, apply `text-foreground font-semibold` + a small bottom border/dot to the active nav link
  - Add a reading progress indicator for course pages: when on a lesson page, show a thin primary-colored line at the bottom of the header showing scroll progress (reuse or share state with ReadingProgress)
  - Fix hash navigation: replace `setTimeout(100)` with a more reliable approach
- **VALIDATE**: Active link updates when navigating between Home/Courses, glassmorphism visible over content

#### Task D2: UPDATE `src/components/layout/Footer.tsx` — Theme-aware + social

- **IMPLEMENT**:
  - Replace ALL hardcoded colors with theme tokens: `bg-neutral-900` → use a dedicated footer approach (e.g., the Section `dark` variant pattern but with proper theme tokens). For the footer specifically, use `bg-foreground text-background` or add new CSS custom properties `--footer-bg` / `--footer-fg`.
  - Add social media link placeholders: Facebook, Instagram, YouTube icons in a row. Use Lucide icons. Link to `#` as placeholders.
  - Add a "back to top" button in the footer (or floating)
  - Fix `<a href>` links to use React Router `<Link>` for consistency
  - Optionally: add a newsletter signup placeholder (email input + button) — this can be a non-functional placeholder for now
- **VALIDATE**: Check footer in both light and dark mode, verify no visual merging with page bg

#### Task D3: CREATE `src/components/ui/scroll-to-top.tsx` — Floating FAB

- **IMPLEMENT**: A floating "back to top" button that:
  - Appears after scrolling 500px down the page
  - Uses a smooth scroll to top on click
  - Positioned fixed bottom-right (but offset from the existing mobile lesson FAB on lesson pages)
  - Lucide `ChevronUp` icon, primary-colored, rounded-full, shadow-lg
  - Fade in/out animation with scale
  - `prefers-reduced-motion` support
  - `aria-label="Scroll to top"`
- **GOTCHA**: LessonPage already has a floating "Lessons" button at bottom-right on mobile. Offset the scroll-to-top button to avoid collision (e.g., bottom-right with higher `bottom` value, or bottom-left).
- **VALIDATE**: Check on all pages, no collision with lesson FAB

#### Task D4: UPDATE `src/components/Section.tsx` — Fix dark variant + add variants

- **IMPLEMENT**:
  - Replace hardcoded `dark` variant colors with theme-aware tokens. Instead of `bg-neutral-900 text-neutral-100`, consider using `bg-foreground text-background` which auto-inverts, or introduce new CSS custom properties.
  - Add `py-10 md:py-16` for responsive vertical padding (tighter on mobile)
  - Optionally: add `variant="accent"` for primary-tinted sections (used for CTAs or highlights)
  - Add `aria-labelledby` support — if a heading with matching id exists, link it
- **VALIDATE**: Dark-variant sections look correct in both light and dark mode

#### Task D5: ADD skeleton loading states for lazy routes

- **IMPLEMENT**: Replace the minimal Suspense fallback in `App.tsx` with a skeleton UI:
  - For the home page fallback: show a placeholder hero area (dark box) + a few card-shaped boxes
  - For course pages: show a header placeholder + card grid skeleton
  - Use simple `animate-pulse` Tailwind animation on muted-colored boxes
- **VALIDATE**: Lazy routes show skeleton briefly before content loads

#### Task D6: ADD page transition animations

- **IMPLEMENT**: Add a subtle fade-in transition when navigating between routes. 
  - Wrap the `<Outlet>` in the Layout component with a CSS transition that triggers on route change
  - Use a key based on `location.pathname` to trigger the animation
  - Keep it subtle: 200ms opacity transition from 0 to 1
  - Respect `prefers-reduced-motion`
- **VALIDATE**: Navigate between Home → Courses → Course → Module → Lesson, verify smooth transitions

---

### SUB-PHASE 7E: POLISH & PERFORMANCE

#### Task E1: ACCESSIBILITY audit and fixes

- **IMPLEMENT**:
  - Add focus ring styles using `ring-ring` token to all custom interactive elements
  - Verify all images have descriptive alt text
  - Check color contrast with a tool (Lighthouse or axe)
  - Add `aria-current="page"` to active nav links
  - Ensure all form inputs have proper labels
  - Test full keyboard navigation flow: Tab through header → sections → footer
  - Add `prefers-reduced-motion` check to all animations added in this phase
- **VALIDATE**: Lighthouse accessibility score > 90

#### Task E2: DARK mode comprehensive audit

- **IMPLEMENT**:
  - Navigate every page in dark mode via Playwright
  - Take screenshots at desktop width
  - Fix any remaining hardcoded colors, contrast issues, or invisible elements
  - Ensure all new components (testimonials, animations, progress bars) work in dark mode
- **VALIDATE**: Side-by-side light/dark screenshots of all pages

#### Task E3: RESPONSIVE audit

- **IMPLEMENT**:
  - Test all pages at 375px, 768px, 1024px, 1440px
  - Fix any horizontal overflow
  - Verify touch targets ≥ 44px on mobile
  - Check the new contact form on mobile (full-width, stacked fields)
  - Verify floating buttons don't overlap content or each other on mobile
- **VALIDATE**: No horizontal scroll at any viewport

#### Task E4: PERFORMANCE audit

- **IMPLEMENT**:
  - Verify all images use `loading="lazy"` and `decoding="async"`
  - Check that animation hooks clean up Intersection Observers and scroll listeners
  - Verify `pnpm build` produces a clean build with no warnings
  - Run Lighthouse performance audit
  - Fix any layout shifts (CLS) from animations
- **VALIDATE**: `pnpm build` succeeds, Lighthouse performance score > 85

#### Task E5: CONTENT cleanup

- **IMPLEMENT**:
  - Update CourseGetStarted section — remove "course is currently in development" messaging (courses ARE live)
  - Verify all internal links work (no dead routes)
  - Check that redirect routes (`/learn/module/:id` → `/learn`) still work
  - Verify the LearnPage (`/learn` direct, which renders CourseHero → CourseFAQ etc.) is either properly linked or removed if CourseSelectionPage supersedes it
  - Clean up any TODO comments left from this phase
- **VALIDATE**: Full site walkthrough, clicking every link

---

## TESTING STRATEGY

### Visual Testing (Primary)
Given this is a design overhaul, visual testing via Playwright screenshots is the primary validation method:
- Take before/after full-page screenshots of every page at desktop (1440px) and mobile (375px)
- Compare light mode and dark mode for each
- Use the `@design-reviewer` agent for formal design review after each sub-phase

### Functional Testing
- All existing navigation still works (routes, anchor links, prev/next lesson)
- Course progress tracking continues to work (localStorage)
- Language switching (EN/CEB) works on Building course
- Contact form submits or gracefully handles submission
- Carousel keyboard navigation works

### Regression Testing
- `pnpm build` succeeds with zero errors
- `pnpm lint` passes
- No console errors on any page
- All existing Playwright screenshots still match (no visual regressions beyond intentional changes)

---

## VALIDATION COMMANDS

### Level 1: Syntax & Style
```bash
pnpm lint
pnpm build
```

### Level 2: Type Checking
```bash
npx tsc --noEmit
```

### Level 3: Visual Validation (via Playwright MCP)
For each sub-phase completion:
1. Navigate to each affected page
2. Take full page screenshot at 1440px width
3. Switch to dark mode, retake screenshots
4. Resize to 375px, retake screenshots
5. Compare with design principles in `.ai/docs/design-principles.md`

### Level 4: Manual Validation
- Click every nav link
- Test contact form submission
- Scroll through full home page, verify animations trigger
- Navigate through a full course (selection → course → module → lesson → next lesson)
- Toggle dark mode on every page
- Test on a touch device (or device emulation) for tap targets

---

## ACCEPTANCE CRITERIA

- [ ] Contact section has a working form (even if just mailto:) with proper validation
- [ ] Scroll animations appear on home page sections (with `prefers-reduced-motion` support)
- [ ] Benefits cards have image/illustration placeholders and hover effects
- [ ] Course cards have thumbnail placeholders and are fully clickable
- [ ] Lesson `step` blocks have numbered step indicators and visual hierarchy
- [ ] New `callout` and `numbered-steps` content blocks work in LessonRenderer
- [ ] Reading progress bar shows on lesson pages
- [ ] Table of contents appears in lesson sidebar
- [ ] Testimonials section exists on home page with placeholder content
- [ ] All hardcoded dark colors replaced with theme tokens
- [ ] Footer has social media link placeholders
- [ ] Floating scroll-to-top button appears after scrolling
- [ ] Header has active link indicator and glassmorphism effect
- [ ] `pnpm build` succeeds with zero errors
- [ ] Lighthouse accessibility score > 90
- [ ] No horizontal scroll at 375px on any page
- [ ] Dark mode works correctly on every page/section
- [ ] Cebuano language support still works on Building course

---

## COMPLETION CHECKLIST

- [ ] Sub-Phase 7A: Home Page Marketing Overhaul (Tasks A1-A10)
- [ ] Sub-Phase 7B: Course Experience Overhaul (Tasks B1-B6)
- [ ] Sub-Phase 7C: Lesson Experience Overhaul (Tasks C1-C6)
- [ ] Sub-Phase 7D: Global Components & Micro-interactions (Tasks D1-D6)
- [ ] Sub-Phase 7E: Polish & Performance (Tasks E1-E5)
- [ ] All validation commands pass
- [ ] Design review by `@design-reviewer` agent
- [ ] Full site walkthrough with no broken pages
- [ ] Dark mode verified on all pages
- [ ] Mobile responsive verified on all pages

---

## NOTES

### Design Decisions

1. **CSS-only animations over framer-motion**: To keep the bundle small and avoid adding a 50KB+ dependency. Intersection Observer + CSS transitions can achieve 90% of what we need. If complex spring animations are needed later, framer-motion can be added.

2. **Contact form as progressive enhancement**: Start with `mailto:` or a simple form service (Formspree/Web3Forms). No backend dependency. The form captures name, email, and message — enough for lead generation.

3. **Placeholder strategy**: All image and video slots use clear placeholder UI (muted boxes with descriptive text). This makes it obvious what needs to be filled in and prevents broken image icons. The existing `LessonRenderer` already handles `TODO_` video placeholders gracefully.

4. **Testimonials with placeholder content**: Real testimonials will come later. The placeholder section establishes the layout and social proof pattern so real quotes can be dropped in.

5. **No removal of existing MediaShowcase section**: It's already functional and shows real videos. Just reposition it in the page order for better flow.

6. **LearnPage vs CourseSelectionPage redundancy**: The old `LearnPage` (which shows CourseHero → CourseFAQ for the design course) should eventually be removed or redirected. For now, leave it but focus all improvements on `CourseSelectionPage` which is the canonical `/learn` route.

### Risk Assessment

| Risk | Impact | Mitigation |
|------|--------|------------|
| Animation performance on low-end mobile | Janky scroll on PH mobile networks | Use `prefers-reduced-motion`, CSS transforms only (GPU-accelerated), throttle scroll handlers |
| Theme token changes breaking existing styles | Visual regressions | Test light+dark mode after every change, take comparison screenshots |
| Contact form security | Spam submissions | Use honeypot field + form service's built-in spam protection |
| Cebuano support breakage | Lost translations | Test EN/CEB toggle after every LessonRenderer change |
| Scope creep within sub-phases | Phase never completes | Each sub-phase has clear task boundaries. Ship after each sub-phase. |

### What This Plan Does NOT Cover (Deferred)

- Sourcing actual images/photos (owner's responsibility)
- Finding specific YouTube videos (owner's responsibility, with agent help)
- Cebuano translation of new UI strings (add `_ceb` fields, translate later)
- Blog/news section
- Pricing page
- E-commerce
- Analytics integration
- PWA support

### Estimated Effort Per Sub-Phase

| Sub-Phase | Tasks | Estimated Effort | Priority |
|-----------|-------|-----------------|----------|
| 7A: Marketing | 10 tasks | 1-2 sessions | Highest — first impressions matter |
| 7B: Course Experience | 6 tasks | 1 session | High — course pages are the product |
| 7C: Lesson Experience | 6 tasks | 1-2 sessions | High — lesson engagement is key |
| 7D: Global Components | 6 tasks | 1 session | Medium — polish layer |
| 7E: Polish & Performance | 5 tasks | 1 session | Required — quality gate |

**Confidence Score: 8/10** — High confidence in first-pass success because:
- All patterns and file locations are documented
- No new external dependencies required for core work
- Each task is atomic and independently testable
- The existing component architecture is clean and extensible
- Risk: image placeholder strategy may need iteration based on visual review
