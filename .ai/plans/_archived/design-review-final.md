# BioBuilds — Final Design Review Plan

## Why the Previous Flow Broke

The 413 "Request body too large" error happened because:
1. **Screenshots are huge** — Each Playwright `take_screenshot` returns ~20-100KB of base64 (5K-25K tokens). Three viewports × multiple pages = context overflow.
2. **Agent loaded all reference docs** — 5 design-review docs (~5,500 tokens) + agent prompt (~1,300 tokens) + copilot instructions + AGENT.md = ~8K tokens before any work began.
3. **Multi-phase reviews accumulate** — Each turn's history carries forward. By Phase 3 the conversation was already near the limit.

## New Approach

- **No screenshots** — Use `browser_snapshot` (text-based accessibility tree, ~500 tokens) instead of `take_screenshot` (~10,000+ tokens). You review visuals in your own browser.
- **One zone per chat session** — Start a fresh `@design-reviewer` conversation for each zone. Never continue a failed session.
- **Checklists survive context resets** — This file tracks progress. Check items off as you complete them.
- **You drive the visuals** — Open `http://localhost:5173` in your browser. The agent inspects code + DOM structure. You judge the visuals.

## Pre-Review Setup

- [ ] Dev server running: `pnpm dev` → `http://localhost:5173`
- [ ] Open site in your browser at 1440px, 768px, and 375px (use DevTools responsive mode)
- [ ] Dark mode toggle available in the site header

---

## Zone Reviews

### Zone 1: Header & Navigation (Global)
**Route:** All pages  
**Files:** `src/components/layout/Header.tsx`, `src/components/Logo.tsx`, `src/components/ThemeToggle.tsx`  
**Previous work:** `.ai/plans/design-zone-1-header-navigation.md` (partial implementation)

Check in your browser:
- [ ] Logo size and placement look balanced
- [ ] Nav link spacing feels airy (not cramped)
- [ ] Active page indicator works (underline transition)
- [ ] Sticky header on scroll — subtle, not heavy border
- [ ] Mobile hamburger menu opens smoothly, items well-spaced
- [ ] Dark mode header looks intentional (not just inverted)
- [ ] "Courses" CTA button stands out but isn't heavy
- [ ] Theme toggle visible and appropriately sized

Agent checks (code + snapshot):
- [ ] Semantic HTML: `<header>`, `<nav>`, proper ARIA
- [ ] Keyboard navigation: Tab through all nav items
- [ ] Focus states visible on all interactive elements
- [ ] No hardcoded colors (uses CSS custom properties / Tailwind tokens)
- [ ] Mobile menu has focus trap

**Prompt:** `@design-reviewer Review Zone 1: Header & Navigation. Files: Header.tsx, Logo.tsx, ThemeToggle.tsx. Route: all pages. Use snapshots only, no screenshots.`

---

### Zone 2: Hero Section
**Route:** `/`  
**Files:** `src/sections/Hero.tsx`

Check in your browser:
- [ ] Video background plays (muted, looping)
- [ ] Dark overlay provides sufficient text contrast
- [ ] Headline typography is bold and impactful
- [ ] CTA buttons are prominent and properly styled (amber primary)
- [ ] Spacing feels cinematic (generous)
- [ ] Mobile: headline readable, CTAs accessible, video still works
- [ ] Dark mode: overlay adjusts appropriately

Agent checks:
- [ ] Heading hierarchy: single `<h1>` on page
- [ ] CTA buttons have proper focus states
- [ ] Video has poster fallback
- [ ] Alt text or aria-label for background media
- [ ] No layout shift on video load

**Prompt:** `@design-reviewer Review Zone 2: Hero Section. File: src/sections/Hero.tsx. Route: /. Use snapshots only, no screenshots.`

---

### Zone 3: Benefits Section
**Route:** `/`  
**Files:** `src/sections/Benefits.tsx`

Check in your browser:
- [ ] 8 icon cards in clean grid (4-col desktop, 2-col tablet, 1-col mobile)
- [ ] Card spacing consistent (4px grid multiples)
- [ ] Icons are Lucide, consistent size and color
- [ ] Hover states subtle but responsive
- [ ] Typography: title + description hierarchy clear
- [ ] Dark mode: cards readable, borders/shadows appropriate

Agent checks:
- [ ] Semantic: proper heading level for card titles
- [ ] No magic numbers in spacing/sizing
- [ ] Grid responsive behavior correct at breakpoints
- [ ] Cards use design tokens for colors

**Prompt:** `@design-reviewer Review Zone 3: Benefits Section. File: src/sections/Benefits.tsx. Route: /. Use snapshots only, no screenshots.`

---

### Zone 4: Product Section
**Route:** `/`  
**Files:** `src/sections/Product.tsx`

Check in your browser:
- [ ] Product photos/carousel display well
- [ ] Specs are readable and well-formatted
- [ ] Manufacturing steps visual flow
- [ ] Use cases section clear
- [ ] Typography hierarchy consistent with rest of site
- [ ] Mobile: stacks cleanly, no overflow
- [ ] Dark mode: all elements visible

Agent checks:
- [ ] Images have alt text
- [ ] Carousel keyboard accessible (if present)
- [ ] Table/specs data properly structured
- [ ] Design tokens used throughout

**Prompt:** `@design-reviewer Review Zone 4: Product Section. File: src/sections/Product.tsx. Route: /. Use snapshots only, no screenshots.`

---

### Zone 5: Why Rice Husks
**Route:** `/`  
**Files:** `src/sections/WhyRice.tsx`

Check in your browser:
- [ ] Stats grid impactful and scannable
- [ ] Comparison table (eco blocks vs CHB) clear and readable
- [ ] Visual storytelling effective
- [ ] Callout/highlight treatment works
- [ ] Mobile: table scrollable or stacks, stats readable
- [ ] Dark mode: table borders and alternating rows visible

Agent checks:
- [ ] Table has proper `<table>`, `<thead>`, `<tbody>` structure
- [ ] Stats use semantic markup
- [ ] No hardcoded colors
- [ ] Accessible contrast on data cells

**Prompt:** `@design-reviewer Review Zone 5: Why Rice Husks. File: src/sections/WhyRice.tsx. Route: /. Use snapshots only, no screenshots.`

---

### Zone 6: About Section
**Route:** `/`  
**Files:** `src/sections/About.tsx`

Check in your browser:
- [ ] Mission/Vision cards balanced
- [ ] Company story readable
- [ ] Section feels warm and authentic (not generic)
- [ ] Mobile: cards stack properly
- [ ] Dark mode: no hardcoded dark backgrounds conflicting

Agent checks:
- [ ] Semantic heading levels
- [ ] Design tokens (no hardcoded #3C3C3C etc.)
- [ ] Card component follows same pattern as rest of site

**Prompt:** `@design-reviewer Review Zone 6: About Section. File: src/sections/About.tsx. Route: /. Use snapshots only, no screenshots.`

---

### Zone 7: Media Showcase
**Route:** `/`  
**Files:** `src/sections/MediaShowcase.tsx`, `src/components/ui/video-card.tsx`

Check in your browser:
- [ ] Video cards display with consistent thumbnails
- [ ] Grid layout balanced
- [ ] Hover state on cards
- [ ] Mobile: cards stack or 2-col
- [ ] Dark mode: card backgrounds appropriate

Agent checks:
- [ ] Video embeds have title attributes
- [ ] Aspect ratios consistent (16:9)
- [ ] Lazy loading on iframes
- [ ] No hardcoded colors

**Prompt:** `@design-reviewer Review Zone 7: Media Showcase. Files: src/sections/MediaShowcase.tsx, src/components/ui/video-card.tsx. Route: /. Use snapshots only, no screenshots.`

---

### Zone 8: Testimonials
**Route:** `/`  
**Files:** `src/sections/Testimonials.tsx`

Check in your browser:
- [ ] Quote styling clean and readable
- [ ] Attribution clear
- [ ] Cards visually consistent with site
- [ ] Mobile: readable, properly spaced
- [ ] Dark mode: quote marks and text visible

Agent checks:
- [ ] Semantic: `<blockquote>`, `<cite>` or equivalent
- [ ] Design tokens used
- [ ] Accessible text contrast

**Prompt:** `@design-reviewer Review Zone 8: Testimonials. File: src/sections/Testimonials.tsx. Route: /. Use snapshots only, no screenshots.`

---

### Zone 9: Course Banner
**Route:** `/`  
**Files:** `src/sections/CourseBanner.tsx`

Check in your browser:
- [ ] CTA prominent and compelling
- [ ] Visual treatment matches site aesthetic
- [ ] Link to /learn works
- [ ] Mobile: CTA accessible
- [ ] Dark mode: banner visible

Agent checks:
- [ ] Link has proper routing
- [ ] Button focus states
- [ ] Design tokens used

**Prompt:** `@design-reviewer Review Zone 9: Course Banner. File: src/sections/CourseBanner.tsx. Route: /. Use snapshots only, no screenshots.`

---

### Zone 10: Contact Section
**Route:** `/`  
**Files:** `src/sections/Contact.tsx`

Check in your browser:
- [ ] Contact info (phone, email, location) clearly displayed
- [ ] Contact form functional (if present)
- [ ] Social links visible
- [ ] CTA prominent
- [ ] Mobile: form usable, info readable
- [ ] Dark mode: all elements visible

Agent checks:
- [ ] Form labels associated with inputs
- [ ] mailto: and tel: links functional
- [ ] Form validation accessible
- [ ] Design tokens used

**Prompt:** `@design-reviewer Review Zone 10: Contact Section. File: src/sections/Contact.tsx. Route: /. Use snapshots only, no screenshots.`

---

### Zone 11: Footer (Global)
**Route:** All pages  
**Files:** `src/components/layout/Footer.tsx`

Check in your browser:
- [ ] Link organization logical (4-column or similar)
- [ ] Social icons visible and properly sized
- [ ] Branding (logo or text) present
- [ ] Spacing generous, not cramped
- [ ] Mobile: columns stack, links tappable
- [ ] Dark mode: no hardcoded dark backgrounds doubling up

Agent checks:
- [ ] Semantic: `<footer>` element
- [ ] All links functional
- [ ] No hardcoded colors (common issue per phase-7 plan)
- [ ] Keyboard navigable

**Prompt:** `@design-reviewer Review Zone 11: Footer. File: src/components/layout/Footer.tsx. Route: all pages. Use snapshots only, no screenshots.`

---

### Zone 12: Course Selection Page
**Route:** `/learn`  
**Files:** `src/pages/CourseSelectionPage.tsx`, `src/components/CourseCard.tsx`

Check in your browser:
- [ ] Course cards visually distinct for Building vs Design courses
- [ ] Card grid balanced (2 cards)
- [ ] Hero/header area for the page
- [ ] CTA on each card clear
- [ ] Mobile: cards stack, hero adjusts
- [ ] Dark mode: cards readable

Agent checks:
- [ ] Heading hierarchy on page
- [ ] Card links/buttons accessible
- [ ] Badge usage for course metadata
- [ ] Design tokens used

**Prompt:** `@design-reviewer Review Zone 12: Course Selection. Files: src/pages/CourseSelectionPage.tsx, src/components/CourseCard.tsx. Route: /learn. Use snapshots only, no screenshots.`

---

### Zone 13: Course Landing Page
**Route:** `/learn/building` or `/learn/design`  
**Files:** `src/pages/CoursePage.tsx`, `src/components/CourseModuleCard.tsx`

Check in your browser:
- [ ] Course hero with title, description, CTA
- [ ] Module cards show title, lesson count, progress
- [ ] Curriculum section scannable
- [ ] Cross-promotion to other course
- [ ] Mobile: all cards stack properly
- [ ] Dark mode: hero and cards look good

Agent checks:
- [ ] Heading hierarchy (h1 for course title)
- [ ] Progress tracking renders correctly
- [ ] Module cards keyboard accessible
- [ ] Language switcher present for Building course

**Prompt:** `@design-reviewer Review Zone 13: Course Landing. Files: src/pages/CoursePage.tsx, src/components/CourseModuleCard.tsx. Route: /learn/building. Use snapshots only, no screenshots.`

---

### Zone 14: Module Overview Page
**Route:** `/learn/building/module/1` (or any module)  
**Files:** `src/pages/ModuleOverviewPage.tsx`

Check in your browser:
- [ ] Module header clear (title, description)
- [ ] Lesson list ordered with progress indicators
- [ ] Breadcrumb navigation visible
- [ ] Previous/next module navigation
- [ ] Mobile: lesson list readable, tap targets adequate
- [ ] Dark mode: all elements visible

Agent checks:
- [ ] Breadcrumb semantic markup
- [ ] Lesson links accessible
- [ ] Progress state renders correctly

**Prompt:** `@design-reviewer Review Zone 14: Module Overview. File: src/pages/ModuleOverviewPage.tsx. Route: /learn/building/module/1. Use snapshots only, no screenshots.`

---

### Zone 15: Lesson Page
**Route:** `/learn/building/module/1/lesson/1` (or any lesson)  
**Files:** `src/pages/LessonPage.tsx`, `src/components/LessonRenderer.tsx`

Check in your browser:
- [ ] Content readability (line height, max-width, heading hierarchy)
- [ ] YouTube embeds responsive (16:9)
- [ ] Step-by-step instruction blocks styled (not plain muted boxes)
- [ ] Tips/warnings visually distinct
- [ ] Table of contents (if present) functional
- [ ] Reading progress bar (if present) works
- [ ] Previous/Next lesson navigation clear
- [ ] Sidebar (desktop) useful
- [ ] Mobile: single column, readable, nav accessible
- [ ] Dark mode: all content blocks visible

Agent checks:
- [ ] Heading hierarchy within lesson content
- [ ] YouTube iframes have titles
- [ ] Images have alt text
- [ ] All content block types render (paragraph, heading, list, tip, warning, step, youtube, image, overview)
- [ ] Language switcher works for Cebuano content

**Prompt:** `@design-reviewer Review Zone 15: Lesson Page. Files: src/pages/LessonPage.tsx, src/components/LessonRenderer.tsx. Route: /learn/building/module/1/lesson/1. Use snapshots only, no screenshots.`

---

### Zone 16: Cross-Cutting Final Check
**Route:** Full site walkthrough  
**No agent needed** — you do this manually in your browser.

- [ ] Navigate every page in sequence: `/` → `/learn` → `/learn/building` → module → lesson → back
- [ ] Check dark mode toggle works globally
- [ ] Check no console errors (DevTools → Console)
- [ ] Check no broken links (click every nav item)
- [ ] Verify language switcher on Building course pages
- [ ] Mobile: full walkthrough at 375px
- [ ] Overall visual consistency — does it feel like one cohesive site?

---

## How to Resume After a Crash

1. Open this file and find the first unchecked zone
2. Start a **new** chat session (don't continue a crashed one)
3. Copy the prompt listed under that zone
4. The agent will read only the files listed, snapshot (not screenshot), and report findings
5. Check off items as you resolve them
6. Move to the next zone in a new session

## Session Budget Estimate

Per zone:
- Agent prompt: ~700 tokens
- Copilot instructions: ~250 tokens
- 1-2 file reads: ~500-1500 tokens
- 2 snapshots (desktop + mobile): ~1000-2000 tokens
- Agent response: ~500-1000 tokens
- **Total: ~3,000-5,500 tokens per zone** (well under limits)

Previous approach was ~15,000-40,000+ tokens per session due to screenshots and multi-phase reviews.
