# Feature: Phase 3 — Polish & Launch

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Comprehensive polish pass covering accessibility (WCAG AA), SEO (per-route meta, structured data), performance (font preload, lazy loading audit), copy audit (remove placeholders/TODOs from visible UI), and production readiness — bringing the site to a deployable state that meets the PRD's Phase 3 and Success Criteria (§12).

## User Story

As a site visitor (Philippine builder, contractor, or architect)
I want a fast, accessible, SEO-friendly website
So that I can find BioBuilds through search, navigate easily on mobile, and trust the company is professional

## Problem Statement

The site is feature-complete but has gaps in accessibility (no skip-to-content, unlabeled navs, missing aria-live regions), SEO (same meta on every route, incomplete sitemap), performance (no font preload hint), and content quality (placeholder Web3Forms key, tip/warning blocks not dark-mode aware, LessonRenderer image alt fallback to empty string). These must be resolved before production launch.

## Solution Statement

A systematic multi-phase polish pass: (1) accessibility fixes, (2) per-route SEO with a `usePageMeta` hook, (3) performance optimizations, (4) copy and content QA, and (5) final production build validation.

## Feature Metadata

**Feature Type**: Enhancement (Polish)
**Estimated Complexity**: Medium
**Primary Systems Affected**: Layout (Header, Footer), index.html, hooks, LessonRenderer, all page components, ContactForm, sitemap.xml
**Dependencies**: None — all changes use existing libraries

---

## CONTEXT REFERENCES

### Relevant Codebase Files — IMPORTANT: YOU MUST READ THESE FILES BEFORE IMPLEMENTING!

- `src/components/layout/Header.tsx` (lines 1-145) — Why: Needs skip-to-content link, `aria-label` on `<nav>`
- `src/components/layout/Footer.tsx` (lines 1-120) — Why: Two `<nav>` elements need `aria-label`s
- `src/components/ContactForm.tsx` (lines 1-170) — Why: Placeholder `access_key`, needs `aria-live` region for form state
- `src/components/LessonRenderer.tsx` (lines 100-130) — Why: Tip/warning blocks use hardcoded light colors; image alt fallback is `""` (should be descriptive or omit `alt`)
- `src/components/Section.tsx` — Why: Understand section wrapper pattern
- `src/hooks/usePageTitle.ts` — Why: Will be extended to also set meta description
- `src/App.tsx` — Why: Suspense fallback needs accessible loading indicator; `<main>` needs `id="main-content"` for skip link
- `index.html` — Why: Add font preload hints, verify meta tags
- `public/sitemap.xml` — Why: Add module and lesson URLs
- `public/robots.txt` — Why: Verify correct setup
- `src/index.css` (lines 85-142) — Why: Dark-mode CSS variables, verify tip/warning dark colors

### New Files to Create

- None — all changes are modifications to existing files

### Relevant Documentation

- [WCAG 2.1 AA Quick Reference](https://www.w3.org/WAI/WCAG21/quickref/?levels=aaa)
  - Skip navigation, labelled landmarks, aria-live regions
  - Why: Required accessibility standard
- [Vite Asset Handling](https://vitejs.dev/guide/assets.html)
  - Why: Understand how fonts are bundled (for preload considerations)
- [Web3Forms API](https://web3forms.com/platforms/react-contact-form)
  - Why: Fix the placeholder access key situation

### Patterns to Follow

**Naming Conventions**: camelCase for hooks/functions, PascalCase for components, kebab-case for CSS classes (Tailwind). Named exports everywhere.

**Component pattern**: Functional components with typed props, `cn()` for class merging.

**Hook pattern**: `use<Name>` hooks in `src/hooks/`, return objects or tuples.

**Dark-mode pattern**: Uses `.dark` class on `<html>` with oklch CSS custom properties. Components reference `text-foreground`, `bg-background`, `text-muted-foreground`, etc. via Tailwind. Hardcoded colors (e.g., `bg-blue-50`, `text-blue-900`) break in dark mode — must use conditional `dark:` variants.

---

## IMPLEMENTATION PLAN

### Phase 1: Accessibility

Add skip-to-content link, label all `<nav>` landmarks, add `aria-live` to ContactForm, fix Suspense fallback, fix LessonRenderer image alt, add `aria-label` where needed.

### Phase 2: Dark-Mode Fix for LessonRenderer

Tip and warning blocks use hardcoded light-only colors (`bg-blue-50`, `text-blue-900`, `bg-amber-50`, `text-amber-900`). Add `dark:` variants.

### Phase 3: SEO Enhancement

Extend `usePageTitle` to also set `<meta name="description">`, add per-route descriptions to all pages. Expand sitemap.xml with module/lesson pages. Add `<link rel="preload">` for Inter font in index.html.

### Phase 4: Content & Copy QA

Replace ContactForm placeholder access key (or disable form with a meaningful message). Scan all visible text for placeholder content. Fix LessonRenderer image `alt` fallback.

### Phase 5: Production Validation

Run `pnpm build`, verify no errors. Run `pnpm preview` for manual smoke test.

---

## STEP-BY-STEP TASKS

### Task 1: ADD skip-to-content link — `src/components/layout/Header.tsx`

- **IMPLEMENT**: Add a visually-hidden link as the first child inside `<header>` that becomes visible on focus:
  ```tsx
  <a
    href="#main-content"
    className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-20 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:outline-none"
  >
    Skip to main content
  </a>
  ```
- **PATTERN**: Follow existing `sr-only` usage in the same file (line ~101 for mobile menu toggle)
- **GOTCHA**: The `top-20` value should clear the sticky header (h-16 = 4rem = top-16; use top-20 for padding)
- **VALIDATE**: Tab into the page from browser chrome — the skip link should appear on first Tab press

### Task 2: ADD `id="main-content"` target — `src/App.tsx`

- **IMPLEMENT**: Add `id="main-content"` and `tabIndex={-1}` to the `<main>` element in the `Layout` component so the skip link has a target
  ```tsx
  <main id="main-content" tabIndex={-1} className="outline-none">
  ```
- **PATTERN**: Standard skip-nav target pattern
- **GOTCHA**: `tabIndex={-1}` makes it programmatically focusable without adding it to Tab order. Add `className="outline-none"` to prevent focus ring on `<main>`.
- **VALIDATE**: Click the skip-to-content link → focus should move to main content area

### Task 3: ADD `aria-label` to all `<nav>` elements — Header + Footer

- **IMPLEMENT Header desktop nav** (line ~77): Add `aria-label="Main navigation"`
- **IMPLEMENT Header mobile nav** (line ~120): Add `aria-label="Main navigation"` to the `<nav>` inside the Sheet
- **IMPLEMENT Footer Quick Links nav** (line ~50): Add `aria-label="Quick links"`
- **IMPLEMENT Footer Courses nav** (line ~65): Add `aria-label="Courses"`
- **IMPORTS**: No new imports needed
- **VALIDATE**: Run Axe DevTools or Lighthouse — nav landmarks should all be labeled

### Task 4: ADD `aria-live` region to ContactForm — `src/components/ContactForm.tsx`

- **IMPLEMENT**: Wrap the error message display and the success state in an `aria-live="polite"` region so screen readers announce form state changes. Add a `<div aria-live="polite">` wrapping the conditional status messages area at the end of the form:
  ```tsx
  <div aria-live="polite">
    {status === "error" && (
      <p className="text-sm text-destructive" role="alert">{errorMessage}</p>
    )}
  </div>
  ```
  Also wrap the success return state similarly or add `role="status"` to the success `<div>`.
- **PATTERN**: Standard form feedback pattern
- **VALIDATE**: Submit form → screen reader should announce success/error

### Task 5: UPDATE Suspense fallback — `src/App.tsx`

- **IMPLEMENT**: Replace the empty div fallback with a minimal accessible loading indicator:
  ```tsx
  <Suspense
    fallback={
      <div className="flex min-h-[50vh] items-center justify-center" role="status">
        <span className="sr-only">Loading page...</span>
      </div>
    }
  >
  ```
- **GOTCHA**: Keep the visual experience the same (empty space) but add screen-reader announcement
- **VALIDATE**: Screen reader should announce "Loading page..." during lazy load

### Task 6: FIX LessonRenderer dark-mode — tip & warning blocks — `src/components/LessonRenderer.tsx`

- **IMPLEMENT tip block** (~line 60): Replace hardcoded light colors with dark-mode variants:
  ```tsx
  <div className="my-6 flex gap-3 rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-800 dark:bg-blue-950">
    <Info className="mt-0.5 size-5 shrink-0 text-blue-600 dark:text-blue-400" />
    <p className="text-sm leading-6 text-blue-900 dark:text-blue-100">{block.text}</p>
  </div>
  ```
- **IMPLEMENT warning block** (~line 67): Same pattern:
  ```tsx
  <div className="my-6 flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950">
    <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-600 dark:text-amber-400" />
    <p className="text-sm leading-6 text-amber-900 dark:text-amber-100">{block.text}</p>
  </div>
  ```
- **PATTERN**: Dark-mode is via `.dark` class strategy. Tailwind `dark:` variant is configured via `@custom-variant dark (&:is(.dark *))` in `index.css` (line 6)
- **VALIDATE**: Toggle dark mode → tip/warning blocks should have readable contrast

### Task 7: FIX LessonRenderer image alt fallback — `src/components/LessonRenderer.tsx`

- **IMPLEMENT**: Change `alt={block.alt ?? ""}` to `alt={block.alt ?? "Lesson illustration"}` — content images should not have empty `alt` (that signals decorative). A generic fallback is better than empty.
- **VALIDATE**: Inspect image elements → alt text should never be empty string

### Task 8: ADD per-route meta descriptions — `src/hooks/usePageTitle.ts`

- **IMPLEMENT**: Extend `usePageTitle` to accept an optional `description` parameter and set the `<meta name="description">` tag dynamically:
  ```typescript
  import { useEffect } from "react"

  const BASE_TITLE = "BioBuilds"
  const DEFAULT_TITLE = `${BASE_TITLE} — Sustainable Building Blocks from Philippine Rice Husks`
  const DEFAULT_DESCRIPTION = "BioBuilds produces sustainable, affordable eco blocks from rice husks and lime. Fire resistant, termite proof, and carbon negative building materials for the Philippines."

  export function usePageTitle(pageTitle?: string, description?: string) {
    useEffect(() => {
      document.title = pageTitle ? `${pageTitle} — ${BASE_TITLE}` : DEFAULT_TITLE

      const metaDesc = document.querySelector('meta[name="description"]')
      if (metaDesc) {
        metaDesc.setAttribute("content", description ?? DEFAULT_DESCRIPTION)
      }

      return () => {
        document.title = DEFAULT_TITLE
        const metaDesc = document.querySelector('meta[name="description"]')
        if (metaDesc) {
          metaDesc.setAttribute("content", DEFAULT_DESCRIPTION)
        }
      }
    }, [pageTitle, description])
  }
  ```
- **GOTCHA**: The existing hook is called with 0 or 1 arg across 7 pages. Adding an optional second param is backwards-compatible.
- **VALIDATE**: Navigate to `/learn` → inspect `<meta name="description">` → should show course-specific text

### Task 9: UPDATE all page components with route-specific descriptions

- **IMPLEMENT** each page's `usePageTitle` call to include a description:

  | Page | Call |
  |------|------|
  | `HomePage.tsx` | `usePageTitle()` — no change, uses defaults |
  | `CourseSelectionPage.tsx` | `usePageTitle("Courses", "Free self-paced courses on sustainable building with bamboo, ecocrete, and 3D design tools like SketchUp, Blender, and FreeCAD.")` |
  | `CoursePage.tsx` | `usePageTitle(course?.title, course?.description)` — description already exists on course data |
  | `LessonPage.tsx` | `usePageTitle(lesson?.title, \`Lesson: ${lesson?.title} — Module ${module?.moduleNumber}: ${module?.title}\`)` |
  | `ModuleOverviewPage.tsx` | `usePageTitle(module ? \`Module ${module.moduleNumber}: ${module.title}\` : undefined, module?.description)` |
  | `NotFoundPage.tsx` | `usePageTitle("Page Not Found", "The page you're looking for doesn't exist.")` |

- **PATTERN**: Mirror existing `usePageTitle` call sites
- **VALIDATE**: Navigate to each route → inspect `<meta name="description">` content

### Task 10: ADD font preload hint — `index.html`

- **IMPLEMENT**: Add `<link rel="preload">` for the Inter Variable font in `<head>`. Since the font is imported via `@fontsource-variable/inter` and bundled by Vite, the actual font file path changes on build. Instead, we can add a `<link rel="preconnect">` or simply note this is handled by Vite's bundling. 
  
  Actually, since `@fontsource-variable/inter` is self-hosted (bundled by Vite), no preconnect is needed. The font is loaded inline via CSS `@import`. The best approach is to ensure the CSS import is in the critical path — which it already is (`index.css` is imported in `main.tsx`). 
  
  **Skip this task** — the current setup is already optimal for self-hosted fonts. Vite injects the CSS in the `<head>` at build time.

- **VALIDATE**: Run Lighthouse → check if font loading is flagged

### Task 11: UPDATE `public/sitemap.xml` — Add all course routes

- **IMPLEMENT**: Expand the sitemap to include all module overview pages. Do NOT include individual lesson pages (42+ URLs that change frequently as content is added). Add these URLs:
  ```xml
  <!-- Building course modules -->
  <url><loc>https://biobuildsystems.com/learn/building/module/b-module-1</loc><lastmod>2026-02-27</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>
  <url><loc>https://biobuildsystems.com/learn/building/module/b-module-2</loc><lastmod>2026-02-27</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>
  <url><loc>https://biobuildsystems.com/learn/building/module/b-module-3</loc><lastmod>2026-02-27</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>
  <url><loc>https://biobuildsystems.com/learn/building/module/b-module-4</loc><lastmod>2026-02-27</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>
  <url><loc>https://biobuildsystems.com/learn/building/module/b-module-5</loc><lastmod>2026-02-27</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>
  <url><loc>https://biobuildsystems.com/learn/building/module/b-module-6</loc><lastmod>2026-02-27</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>

  <!-- Design course modules -->
  <url><loc>https://biobuildsystems.com/learn/design/module/d-module-1</loc><lastmod>2026-02-27</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>
  <url><loc>https://biobuildsystems.com/learn/design/module/d-module-2</loc><lastmod>2026-02-27</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>
  <url><loc>https://biobuildsystems.com/learn/design/module/d-module-3</loc><lastmod>2026-02-27</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>
  <url><loc>https://biobuildsystems.com/learn/design/module/d-module-4</loc><lastmod>2026-02-27</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>
  <url><loc>https://biobuildsystems.com/learn/design/module/d-module-5</loc><lastmod>2026-02-27</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>
  <url><loc>https://biobuildsystems.com/learn/design/module/d-module-6</loc><lastmod>2026-02-27</lastmod><changefreq>monthly</changefreq><priority>0.6</priority></url>
  ```
- **GOTCHA**: Verify module IDs match what's in `src/data/courses.ts` (building: `b-module-1` through `b-module-6`, design: `d-module-1` through `d-module-6`). Verify the URL pattern matches the route `/learn/:courseSlug/module/:moduleId`.
- **VALIDATE**: Open `public/sitemap.xml` → validate XML is well-formed → spot-check a URL in the browser

### Task 12: FIX ContactForm placeholder key — `src/components/ContactForm.tsx`

- **IMPLEMENT**: The `access_key` is `"YOUR_ACCESS_KEY_HERE"`. The user needs to provide their real Web3Forms key. For now, add a visible warning when the placeholder key is detected:
  ```tsx
  const ACCESS_KEY = "YOUR_ACCESS_KEY_HERE" // TODO: Replace with real Web3Forms access key
  const isKeyConfigured = ACCESS_KEY !== "YOUR_ACCESS_KEY_HERE"
  ```
  Then in the form, if `!isKeyConfigured`, show a disabled state with message: "Contact form coming soon. Please email us directly at sales@biobuildsystems.com"
  
  This prevents a broken form from being live in production while still showing the form structure.

- **GOTCHA**: Don't remove the form — just conditionally show a fallback message when the key isn't configured. This way, once the real key is dropped in, the form works immediately.
- **VALIDATE**: Load the contact section → should show the "email us directly" fallback (since key hasn't been replaced)

### Task 13: UPDATE `lastmod` dates in existing sitemap entries

- **IMPLEMENT**: Update the existing 4 URLs in `public/sitemap.xml` to have `lastmod` of `2026-02-27` and add `<priority>` values:
  - `/` → priority `1.0`
  - `/learn` → priority `0.8`
  - `/learn/building` → priority `0.7`
  - `/learn/design` → priority `0.7`
- **VALIDATE**: Verify XML is valid

### Task 14: Final production build

- **VALIDATE**: `pnpm build` — must complete with zero errors
- **VALIDATE**: `pnpm preview` — manually check:
  - Homepage loads, all sections visible
  - Dark mode toggle works
  - Skip-to-content link appears on Tab
  - Contact section shows appropriate state (fallback message or working form)
  - `/learn` route loads, both course cards visible
  - `/learn/building` loads with all 6 modules
  - Navigate to a lesson → content renders, tip/warning blocks look correct in both light and dark mode
  - 404 page works for invalid routes
  - Mobile responsive at 375px width

---

## TESTING STRATEGY

No test framework is configured in this project. Validation is manual + build verification.

### Manual Testing Checklist

- [ ] Tab through entire homepage — skip link appears, all interactive elements reachable
- [ ] Screen reader (NVDA/VoiceOver) — nav landmarks labeled, form state announced
- [ ] Dark mode — tip/warning blocks readable, all sections have proper contrast
- [ ] Mobile (375px) — all sections stack properly, no horizontal scroll
- [ ] Contact form — shows fallback message with placeholder key
- [ ] All routes load without console errors
- [ ] Browser back/forward navigation works

### Automated Validation

- `pnpm build` — zero errors
- `pnpm lint` — zero new lint errors
- Lighthouse (Chrome DevTools) — target scores:
  - Performance: > 90
  - Accessibility: > 95
  - Best Practices: > 90
  - SEO: > 95

---

## VALIDATION COMMANDS

### Level 1: Syntax & Style

```bash
pnpm lint
```

### Level 2: Type Checking

```bash
pnpm build
```
(runs `tsc -b && vite build` — validates types AND produces production bundle)

### Level 3: Manual Validation

1. `pnpm preview` → open http://localhost:4173
2. Tab through the page — verify skip link
3. Open DevTools → Lighthouse → run Accessibility audit
4. Toggle dark mode → check tip/warning blocks in a lesson
5. Check `<meta name="description">` on `/learn` vs `/`
6. Test mobile responsive (375px)

---

## ACCEPTANCE CRITERIA

- [ ] Skip-to-content link appears on Tab key press in Header
- [ ] `<main>` has `id="main-content"` as skip-link target
- [ ] All `<nav>` elements have unique `aria-label` attributes
- [ ] ContactForm has `aria-live` region for success/error announcements
- [ ] Suspense fallback has `role="status"` and sr-only loading text
- [ ] LessonRenderer tip blocks look correct in dark mode (readable contrast)
- [ ] LessonRenderer warning blocks look correct in dark mode
- [ ] LessonRenderer image `alt` never falls back to empty string
- [ ] `usePageTitle` supports optional description parameter
- [ ] Course, Lesson, Module, and 404 pages set route-specific meta descriptions
- [ ] Sitemap includes all 12 module overview URLs
- [ ] Sitemap has priority values on all entries
- [ ] ContactForm shows graceful fallback when access key is placeholder
- [ ] `pnpm build` succeeds with zero errors
- [ ] `pnpm lint` passes with zero new errors
- [ ] Lighthouse Accessibility score > 95

---

## COMPLETION CHECKLIST

- [ ] All 13 tasks completed in order (Task 10 skipped — not needed)
- [ ] `pnpm lint` — zero errors
- [ ] `pnpm build` — zero errors
- [ ] Manual smoke test on `pnpm preview`
- [ ] Dark mode tested on lesson pages
- [ ] Skip-to-content link verified
- [ ] Meta descriptions verified on 3+ routes

---

## NOTES

### Design Decisions

1. **Extended `usePageTitle` rather than creating a new hook** — simpler, backwards-compatible, single responsibility (page-level metadata). A new `usePageMeta` hook would be overkill since we only need title + description (OG tags are static in `index.html` and won't vary per route without SSR).

2. **ContactForm graceful degradation over removal** — the form structure is in place and well-built. Rather than removing it, we show a fallback message when the key isn't configured. This means enabling the form is a single string replacement.

3. **Sitemap excludes individual lessons** — 42+ lesson URLs that change frequently as content is drafted. Module-level pages are stable and sufficient for SEO. Lesson indexing will happen organically via internal links.

4. **No SSR/SSG considered** — the PRD explicitly states static SPA deployment to DreamHost. Client-side meta tag updates are a best-effort improvement. For full per-route SEO, a future SSR migration would be needed, but Google does execute JavaScript for indexing so this is acceptable for now.

5. **LessonRenderer dark mode** — Used Tailwind `dark:` variants rather than CSS custom properties because the tip/warning blocks use semantic colors (blue for info, amber for warning) that aren't part of the theme system. `dark:` variants are the standard Tailwind approach for one-off color overrides.

### Risks

- **Meta description updates only work with JavaScript** — pre-rendering or SSG would be better for SEO but is out of scope for this phase.
- **Web3Forms key** — the user must provide their real key. The plan handles this gracefully but the form won't actually work until the key is replaced.
- **Sitemap module IDs** — must verify these match the actual data. The plan references `b-module-1` through `b-module-6` and `d-module-1` through `d-module-6` based on the `courses.ts` data structure.
