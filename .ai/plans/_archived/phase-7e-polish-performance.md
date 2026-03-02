# Feature: Phase 7E — Polish & Performance Audit

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Final audit pass across the entire site for accessibility (WCAG 2.1 AA), dark mode consistency, responsive design compliance, performance optimization, and content cleanup. This is a quality gate — no new features, only fixes and polish.

## User Story

As a user with accessibility needs, a user on a mobile device, or a user on a slow Philippine mobile network  
I want the site to be fully accessible, responsive, and fast  
So that I can use it regardless of my device, abilities, or connection speed

## Problem Statement

After four sub-phases of design changes, the site needs a comprehensive audit to catch regressions: missed dark mode fixes, accessibility gaps (focus rings, contrast, ARIA), responsive breakage (overflow, tiny touch targets), performance issues (unoptimized images, leaked observers), and stale content (outdated messaging).

## Solution Statement

Systematic audit of every page at multiple viewports in both color modes, with targeted fixes for each finding. Run Lighthouse audits for accessibility and performance scores. Clean up stale content and verify all links.

## Feature Metadata

**Feature Type**: Bug Fix / Polish (quality gate)  
**Estimated Complexity**: Medium  
**Primary Systems Affected**: All pages, all components (audit scope)  
**Dependencies**: Phases 7A-7D should be completed first

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

**Design System:**
- `.ai/docs/design-principles.md` — Accessibility section (WCAG AA), interaction design
- `.ai/docs/style-guide.md` — Color contrast requirements, focus ring tokens

**CSS & Theme:**
- `src/index.css` — Focus ring token: `--ring: oklch(0.588 0.103 80)` (light), `oklch(0.65 0.10 80)` (dark). Base layer applies `outline-ring/50` to all elements.

**Key Files to Audit:**
- All files in `src/sections/` — Marketing sections
- All files in `src/pages/` — Route pages
- All files in `src/components/` — Shared components
- `src/components/ui/animated-section.tsx` — Scroll animation (created in 7A)
- `src/hooks/useScrollAnimation.ts` — Observer cleanup (created in 7A)
- `src/components/ui/reading-progress.tsx` — Scroll listener cleanup (created in 7C)
- `src/components/ui/table-of-contents.tsx` — Observer cleanup (created in 7C)
- `src/components/ui/scroll-to-top.tsx` — Scroll listener cleanup (created in 7D)

**Content to Clean Up:**
- `src/sections/CourseGetStarted.tsx` — If exists, may have "course is currently in development" messaging
- `src/pages/LearnPage.tsx` — May be redundant with CourseSelectionPage
- Verify redirect routes in `src/App.tsx`

**All Pages to Test:**
- `/` — Home page
- `/learn` — Course selection
- `/learn/building` — Building course
- `/learn/design` — Design course
- `/learn/building/module/building-m1` — Module overview
- `/learn/building/module/building-m1/lesson/building-m1-l1` — Lesson page
- `/learn/design/module/design-m1` — Design module overview
- `/learn/design/module/design-m1/lesson/design-m1-l1` — Design lesson page

### Relevant Documentation

- [WCAG 2.1 AA Quick Reference](https://www.w3.org/WAI/WCAG21/quickref/?levels=aaa) — Accessibility guidelines
- [Lighthouse](https://developer.chrome.com/docs/lighthouse) — Chrome's built-in audit tool
- [axe DevTools](https://www.deque.com/axe/) — Accessibility testing
- [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)

---

## IMPLEMENTATION PLAN

### Phase 1: Accessibility Audit (Task E1)
Comprehensive ARIA, keyboard, contrast, and semantic HTML check.

### Phase 2: Dark Mode Audit (Task E2)
Navigate every page in dark mode, screenshot, and fix issues.

### Phase 3: Responsive Audit (Task E3)
Test at 375px, 768px, 1024px, 1440px for all pages.

### Phase 4: Performance Audit (Task E4)
Check lazy loading, observer cleanup, build output, Lighthouse score.

### Phase 5: Content Cleanup (Task E5)
Fix stale messaging, dead links, leftover TODOs.

---

## STEP-BY-STEP TASKS

> **IMPORTANT**: These tasks are audit-and-fix tasks. Each involves investigation followed by targeted fixes.

### Task E1: ACCESSIBILITY audit and fixes

- **IMPLEMENT**: Systematic accessibility review:

  **1. Focus Rings** — Verify all custom interactive elements have visible focus states:
  - Check: custom buttons, card buttons, carousel arrows, form inputs, scroll-to-top FAB
  - Fix pattern: `focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`
  - The base layer in `index.css` applies `outline-ring/50` to all elements, but custom elements may override this
  - Ensure all `<button>`, `<a>`, and `role="button"` elements show focus ring on keyboard Tab

  **2. Alt Text** — Verify all images have descriptive `alt`:
  - Check: carousel images in Product.tsx, placeholder images added in 7A/7B, lesson images
  - Fix: Add descriptive alt text where missing

  **3. Color Contrast** — Run Lighthouse or axe to check:
  - Text on muted backgrounds (especially `text-muted-foreground` on `bg-muted`)
  - Badge text contrast
  - Footer text contrast
  - Callout block text contrast in dark mode
  - All new animations (reading progress, TOC active state) must have sufficient contrast

  **4. ARIA Attributes**:
  - Active nav link: `aria-current="page"` (should be added in D1)
  - Progress ring: `role="progressbar"`, `aria-valuenow`, `aria-valuemin`, `aria-valuemax` (should be in B2)
  - Reading progress: `role="progressbar"` (should be in C3)
  - Carousel: `role="region"`, `aria-label` (should be in A4)
  - Form inputs: `aria-required`, proper `<label>` associations

  **5. Semantic HTML**:
  - Verify heading hierarchy: h1 → h2 → h3 (no skipping levels)
  - Verify landmark regions: `<main>`, `<nav>`, `<header>`, `<footer>`
  - Verify `<nav aria-label>` on all navigation regions
  - Verify the skip link (`Skip to main content`) still works

  **6. Keyboard Navigation**:
  - Tab through: Header → skip link → main content → sections → footer
  - Verify all interactive elements reachable via Tab
  - Verify Escape closes mobile nav Sheet
  - Verify carousel arrow buttons keyboard accessible
  - Verify contact form navigable entirely via keyboard
  - Verify lesson list navigable via keyboard

  **7. prefers-reduced-motion**:
  - Verify all animations added in 7A-7D respect the preference:
    - `useScrollAnimation` hook
    - `AnimatedSection` wrapper
    - `ReadingProgress` bar
    - `ScrollToTopButton` animation
    - Page fade transition
    - Card hover animations (fine — these are user-initiated)

- **VALIDATE**: Run Lighthouse accessibility audit. Target score > 90. Fix any findings below 90.

### Task E2: DARK MODE comprehensive audit

- **IMPLEMENT**: Navigate every page in dark mode and fix issues:

  **Pages to check** (toggle dark mode on each):
  1. `/` — Home page: all sections
  2. `/learn` — Course selection
  3. `/learn/building` — Building course landing
  4. `/learn/design` — Design course landing
  5. `/learn/building/module/building-m1` — Module overview
  6. `/learn/building/module/building-m1/lesson/building-m1-l1` — Lesson page

  **Common dark mode issues to look for:**
  - Text that becomes invisible (same color as background)
  - Borders that disappear
  - Cards that merge with page background (no visual separation)
  - Icons that lose contrast
  - Badges with hardcoded light-mode colors
  - Placeholder areas that become invisible
  - Footer blending with page background
  - Header border not visible

  **Expected fixes from previous phases** (verify these were done):
  - About section cards: `bg-card text-card-foreground` (not `bg-neutral-800`)
  - Footer: `bg-footer text-footer-foreground` (not `bg-neutral-900`)
  - Section dark variant: CSS custom properties (not `bg-neutral-900`)
  - CourseCard badges: `bg-primary/10 text-primary` (not `bg-green-100`)
  - CourseModuleCard badges: same fix

  **Fix any remaining issues**: Use theme tokens from `index.css`. Never introduce new hardcoded neutral colors.

- **VALIDATE**: Take screenshots of every page in dark mode at 1440px. Compare with light mode for visual consistency.

### Task E3: RESPONSIVE audit

- **IMPLEMENT**: Test all pages at 4 breakpoints:

  **Breakpoints:** 375px (mobile), 768px (tablet `md:`), 1024px (desktop `lg:`), 1440px (full desktop)

  **Check for each page at each breakpoint:**
  1. **No horizontal scroll** — The most critical responsive issue. Open browser console, check `document.documentElement.scrollWidth > document.documentElement.clientWidth`
  2. **Touch targets ≥ 44px** — All buttons, links, interactive elements must be at least 44x44px on mobile. Key areas:
     - Header hamburger menu button
     - Footer links (may be too small)
     - Lesson prev/next buttons
     - Contact form submit button
     - Carousel arrow buttons
     - Scroll-to-top FAB
  3. **Content doesn't overflow**: Table in WhyRice still scrollable, carousel doesn't break
  4. **Text readable**: No text smaller than 12px on mobile
  5. **Images/placeholders scale**: `aspect-ratio` containers adapt to width
  6. **Grid columns collapse**: 4 → 2 → 1 for benefit cards, 3 → 1 for testimonials, 2 → 1 for contact form, etc.
  7. **Floating buttons don't overlap**: Scroll-to-top and lesson FAB buttons

  **Common responsive fixes:**
  - Add `overflow-hidden` to page wrapper if horizontal scroll found
  - Increase padding on small touch targets
  - Add `max-w-full` to images/containers that might overflow
  - Ensure `text-sm` minimum on mobile

- **VALIDATE**: No horizontal scroll at any viewport. Take screenshots at 375px for all pages.

### Task E4: PERFORMANCE audit

- **IMPLEMENT**:

  **1. Image Optimization:**
  - Verify all `<img>` tags have `loading="lazy"` and `decoding="async"`
  - Check carousel images, placeholder images, lesson images
  - Existing images in `src/assets/` are already optimized. Focus on any new images.

  **2. Observer/Listener Cleanup:**
  - Verify `useScrollAnimation` disconnects IntersectionObserver on unmount
  - Verify `ReadingProgress` removes scroll listener on unmount
  - Verify `TableOfContents` disconnects IntersectionObserver on unmount
  - Verify `ScrollToTopButton` removes scroll listener on unmount
  - Check for any `addEventListener` without corresponding `removeEventListener`

  **3. Build Output:**
  - Run `pnpm build` and check for:
    - Zero errors
    - Zero warnings (or only acceptable ones)
    - Reasonable bundle size (check output sizes)
  - Run `pnpm lint` for any linting issues

  **4. Layout Shift (CLS):**
  - Check if animations cause layout shifts:
    - `AnimatedSection` starts with `opacity-0` — does this reserve space? It should because the element is still in layout (just transparent + translated).
    - Verify `translate-y-8` on AnimatedSection doesn't cause reflow when it resolves to `translate-y-0`.
  - Placeholder image areas with `aspect-ratio` should maintain space before images load.

  **5. Lighthouse Performance:**
  - Run Lighthouse on the home page
  - Target performance score > 85
  - Key metrics: LCP, FID, CLS
  - If score is low, check: large images, render-blocking CSS, JavaScript bundle size

- **VALIDATE**: `pnpm build` succeeds with zero errors. Lighthouse performance > 85.

### Task E5: CONTENT cleanup

- **IMPLEMENT**:

  **1. CourseGetStarted Section:**
  - Check if `src/sections/CourseGetStarted.tsx` exists (it's in the workspace tree)
  - If it contains "course is currently in development" or similar provisional messaging, update it: courses ARE live and complete now.
  - If this section is not used anywhere, consider removing it.

  **2. Dead Links:**
  - Click every internal link on every page
  - Verify redirect routes in App.tsx (`/learn/module/:id` → `/learn`) still work
  - Verify footer links all work
  - Verify header nav links scroll to correct sections
  - Verify course cross-promotion links work

  **3. LearnPage Redundancy:**
  - Check if `src/pages/LearnPage.tsx` exists and what it renders
  - If it renders CourseHero → CourseFAQ etc. from old course structure, and CourseSelectionPage supersedes it, consider:
    - Removing LearnPage if it's not routed anymore
    - Or leaving it if `/learn` maps to CourseSelectionPage (which it does in current App.tsx)
  - Verify there are no dangling imports

  **4. TODO Comments:**
  - Search the entire `src/` directory for `TODO` comments left during this phase
  - Clean up any that are no longer relevant
  - Keep TODOs that reference future work (real images, real videos, real testimonials)

  **5. Console Errors:**
  - Open browser console on every page
  - Fix any errors or warnings
  - Common issues: missing keys, unused imports, deprecated API usage

  **6. AGENT.md Update:**
  - If the Contact section now has a form, update AGENT.md which says "No backend — no forms". Change to: "No backend — static site. Contact form uses external form service (FormSubmit.co)."

- **VALIDATE**: Full site walkthrough clicking every link. No broken routes. No console errors. `pnpm lint` passes.

---

## TESTING STRATEGY

### Accessibility Testing
- Keyboard-only navigation through entire site flow
- Screen reader testing (optional — basic ARIA verification)
- Lighthouse accessibility score > 90
- Color contrast check on all text elements

### Visual Testing
- Screenshots of all pages at 1440px and 375px in both light and dark mode
- Side-by-side comparison of light vs dark for each page
- Verify no visual regressions from audit fixes

### Functional Testing
- Click every link on every page
- Complete a full user flow: home → courses → course → module → lesson → next lesson → mark complete
- Toggle dark mode on every page
- Test contact form
- Test language switch on building course

### Performance Testing
- Lighthouse performance audit
- Build output check
- No console errors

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

### Level 3: Lighthouse Audits
```
# Run in Chrome DevTools → Lighthouse tab
# Or via CLI:
npx lighthouse http://localhost:5173 --output html --output-path ./lighthouse-report.html
```

### Level 4: Full Site Walkthrough
1. Start dev server: `pnpm dev`
2. Navigate every page in light mode
3. Toggle dark mode, navigate every page again
4. Resize to 375px, navigate every page
5. Tab through every interactive element
6. Click every link
7. Submit contact form
8. Complete a course flow (lesson → mark complete → next → prev)
9. Switch language on building course

---

## ACCEPTANCE CRITERIA

- [ ] Lighthouse accessibility score > 90
- [ ] Lighthouse performance score > 85
- [ ] All interactive elements have visible focus states
- [ ] All images have descriptive alt text
- [ ] `aria-current="page"` on active nav link
- [ ] All progressbars have proper ARIA roles
- [ ] No horizontal scroll at 375px on any page
- [ ] Touch targets ≥ 44px on mobile
- [ ] Dark mode works correctly on ALL pages (no invisible text, no merged elements)
- [ ] No hardcoded neutral colors remaining (only theme tokens)
- [ ] All observer/listener cleanup verified (no memory leaks)
- [ ] `pnpm build` succeeds with zero errors
- [ ] `pnpm lint` passes
- [ ] No console errors on any page
- [ ] All internal links work (no broken routes)
- [ ] Contact form submission works
- [ ] Cebuano language switching works on building course
- [ ] Stale "in development" content removed or updated
- [ ] AGENT.md updated if contact form added
- [ ] All `prefers-reduced-motion` checks in place

---

## COMPLETION CHECKLIST

- [ ] Task E1: Accessibility audit complete, findings fixed
- [ ] Task E2: Dark mode audit complete, all issues fixed
- [ ] Task E3: Responsive audit complete, no horizontal scroll
- [ ] Task E4: Performance audit complete, Lighthouse > 85
- [ ] Task E5: Content cleaned up, no dead links
- [ ] All validation commands pass
- [ ] Full site walkthrough completed
- [ ] Phase 7 design overhaul complete

---

## NOTES

### Audit Priority Order

If time is limited, prioritize:
1. **E1 (Accessibility)** — Legal/ethical requirement
2. **E3 (Responsive)** — Primary audience is on mobile
3. **E2 (Dark mode)** — Visual quality
4. **E4 (Performance)** — User experience
5. **E5 (Content)** — Polish

### Common Issues to Watch For

1. **Lost `cn()` calls**: When adding classes to existing elements, use `cn()` to merge properly.
2. **Tailwind dark mode**: Classes like `dark:bg-*` only work with the `.dark` class strategy. Since the project uses `@custom-variant dark (&:is(.dark *))`, standard `dark:` prefix works.
3. **Observer memory leaks**: Every `new IntersectionObserver()` or `addEventListener()` in a `useEffect` must have cleanup in the return function.
4. **Consecutive step counter**: The step numbering in LessonRenderer resets after non-step blocks by design. Verify this still works correctly.

### What "Done" Looks Like

After Phase 7E, the entire design overhaul is complete. The site should:
- Feel like a professional marketing site (Stripe/Linear quality)
- Have smooth, purposeful animations throughout
- Work flawlessly in light and dark mode
- Be fully accessible via keyboard and screen reader
- Load fast on mobile networks
- Have clear pathways from marketing → courses → lessons

**Confidence Score: 9/10** — This is an audit phase with well-defined checks. Main risk is discovering many small issues that need individual fixes.
