# Feature: Phase 7D — Global Components & Micro-interactions

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Polish shared global components (Header, Footer, Section) and add site-wide micro-interactions. This includes header glassmorphism and active link indicators, theme-aware footer, a floating scroll-to-top button, fixing the Section dark variant, skeleton loading states, and page transition animations.

## User Story

As a visitor navigating the BioBuilds site  
I want smooth transitions, clear navigation indicators, and polished global chrome  
So that the entire site feels cohesive and professionally crafted

## Problem Statement

The Header lacks visual polish (no glassmorphism, no active link indicators). The Footer uses hardcoded dark colors that don't respond to theme. The Section component's `dark` variant hardcodes `bg-neutral-900`. There are no page transition animations. The Suspense fallback is a blank loading state with no visual structure.

## Solution Statement

Apply glassmorphism and active link detection to the Header. Make the Footer theme-aware with social media placeholders. Fix the Section component's dark variant to use theme tokens. Add a floating scroll-to-top button. Replace the Suspense fallback with skeleton UI. Add subtle page transition animations.

## Feature Metadata

**Feature Type**: Enhancement (polish)  
**Estimated Complexity**: Medium  
**Primary Systems Affected**: Header, Footer, Section, App.tsx (Layout), new scroll-to-top FAB  
**Dependencies**: Phases 7A-7C should be completed first (this is polish on top of content changes)

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

**Design System (READ FIRST):**
- `.ai/docs/design-principles.md` — Interaction design section, loading states
- `.ai/docs/style-guide.md` — Color tokens for both light/dark mode

**CSS & Theme:**
- `src/index.css` (142 lines) — All CSS custom properties. Key dark mode tokens:
  - `--background: oklch(0.16 0.010 75)` (very dark warm)
  - `--foreground: oklch(0.93 0.008 75)` (light warm)
  - `--card: oklch(0.20 0.012 75)` (slightly lighter dark)
  - `--muted: oklch(0.24 0.012 75)` (muted dark)

**Components to Modify:**
- `src/components/layout/Header.tsx` (151 lines) — Sticky header with `bg-background backdrop-blur`. Uses `useNavigate`, `useLocation` from react-router-dom. Has `navLinks` array, `scrollToHash` function, desktop/mobile nav, `Sheet` for mobile drawer. Currently uses `setTimeout(100)` for hash navigation after page change.
- `src/components/layout/Footer.tsx` (120 lines) — 4-column footer. **Hardcoded colors**: `bg-neutral-900`, `text-neutral-200`, `text-neutral-300`, `text-neutral-400`, `text-neutral-500`, `border-neutral-700`. Has `navLinks` (same-page anchors) and `courseLinks` (React Router links). Mix of `<a>` tags (for hash links) and `<Link>` (for routes).
- `src/components/Section.tsx` (35 lines) — `dark` variant uses `bg-neutral-900 text-neutral-100`. This needs theme tokens.
- `src/App.tsx` (84 lines) — Layout wraps `Outlet` in `Suspense` with minimal fallback (empty centered div). Uses lazy loading for all pages except `HomePage`. Has `ScrollToTop` component.
- `src/components/ScrollToTop.tsx` — Existing scroll-to-top utility (scrolls to top on route change, NOT a visible button).

**Existing Location/Route Detection (in Header.tsx):**
```tsx
const location = useLocation()
// Used for hash navigation:
if (location.pathname === href) {
  scrollToHash(hash)
} else {
  navigate(href)
  setTimeout(() => scrollToHash(hash), 100)
}
```

### New Files to Create

- `src/components/ui/scroll-to-top.tsx` — Floating back-to-top FAB button (NOT replacing existing `ScrollToTop.tsx` which is a route-change utility)

### Relevant Documentation

- [Tailwind backdrop-blur](https://tailwindcss.com/docs/backdrop-blur) — For glassmorphism
- [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) — For page transitions
- [React Router useLocation](https://reactrouter.com/en/main/hooks/use-location) — For active link detection

### Patterns to Follow

**Active Link Detection Pattern:**
```tsx
const location = useLocation()
const isActive = location.pathname === href && (hash === "" || location.hash === `#${hash}`)
// Or simpler: just match pathname for non-hash links
const isCurrentPage = location.pathname === "/"
```

**Footer Theme Approach Options:**
1. Use CSS custom properties: add `--footer-bg` and `--footer-fg` to `index.css`
2. Use `bg-foreground text-background` (inverts colors — dark footer in light mode, light footer in dark mode)
3. Use a dedicated dark section approach with card tokens
- **Recommended**: Option 1 — add dedicated footer CSS custom properties for predictable control

**Skeleton Pattern (animate-pulse):**
```tsx
<div className="animate-pulse">
  <div className="h-64 bg-muted rounded-xl" />
  <div className="mt-8 space-y-4 max-w-6xl mx-auto px-4">
    <div className="h-8 w-1/3 bg-muted rounded" />
    <div className="h-4 w-2/3 bg-muted rounded" />
  </div>
</div>
```

---

## IMPLEMENTATION PLAN

### Phase 1: Foundation Fix (Task D4)
Fix Section dark variant first — it affects About section and any other dark sections.

### Phase 2: Global Chrome (Tasks D1, D2)
Header and Footer polish.

### Phase 3: Micro-interactions (Tasks D3, D5, D6)
Scroll-to-top, skeleton states, page transitions.

---

## STEP-BY-STEP TASKS

> **IMPORTANT**: Execute every task in order, top to bottom.  
> All changes must work in both light and dark mode.

### Task D4: UPDATE `src/components/Section.tsx` — Fix dark variant + improvements

- **IMPLEMENT**:
  - **Fix dark variant colors**: Replace hardcoded `bg-neutral-900 text-neutral-100` with theme-aware approach.
    
    Option A: Add new CSS custom properties in `src/index.css`:
    ```css
    :root {
      --section-dark-bg: oklch(0.14 0.008 75);
      --section-dark-fg: oklch(0.93 0.008 75);
    }
    .dark {
      --section-dark-bg: oklch(0.10 0.008 75);
      --section-dark-fg: oklch(0.93 0.008 75);
    }
    ```
    Then in Section: `dark: "bg-[var(--section-dark-bg)] text-[var(--section-dark-fg)]"`
    
    Option B (simpler): Use the darkest card-adjacent token:
    ```typescript
    dark: "bg-[oklch(0.14_0.008_75)] text-[oklch(0.93_0.008_75)] dark:bg-[oklch(0.10_0.008_75)]"
    ```
    
    **Recommended**: Option A — add CSS custom properties for maintainability. Add to the `@theme inline` block:
    ```css
    --color-section-dark: var(--section-dark);
    --color-section-dark-foreground: var(--section-dark-foreground);
    ```
    And in `:root` and `.dark`:
    ```css
    --section-dark: oklch(0.14 0.008 75);
    --section-dark-foreground: oklch(0.93 0.008 75);
    ```
    Then: `dark: "bg-section-dark text-section-dark-foreground"`
    
  - **Add responsive padding**: Change `py-16` to `py-10 md:py-16` for tighter mobile spacing.
  
  - **Optionally add `variant="accent"`** for primary-tinted sections:
    ```typescript
    accent: "bg-primary/5 text-foreground",
    ```

- **GOTCHA**: The About section relies on the dark variant for its visual distinction. After this change, verify About still looks correct in both light and dark mode. The About section's inner cards (now using `bg-card text-card-foreground` from Phase 7A Task A5) need to still contrast against this section background.
- **VALIDATE**: About section looks correct in both modes. `pnpm build` succeeds.

### Task D1: UPDATE `src/components/layout/Header.tsx` — Glassmorphism + active link

- **IMPLEMENT**:
  - **Glassmorphism**: Change the header background from `bg-background backdrop-blur` to:
    ```tsx
    className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-lg"
    ```
    This makes the header semi-transparent with strong blur.
  
  - **Active link indicator**: Detect current route and highlight active nav link:
    ```tsx
    // In desktop nav:
    {navLinks.map((link) => {
      const isActive = location.pathname === link.href && link.hash === ""
      return (
        <a
          key={link.label}
          href={...}
          onClick={...}
          className={cn(
            "text-sm font-medium transition-colors",
            isActive
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
          aria-current={isActive ? "page" : undefined}
        >
          {link.label}
          {isActive && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
          )}
        </a>
      )
    })}
    ```
    Note: Each link needs `relative` positioning for the absolute bottom indicator. Wrap each nav link in a container or add `relative` class.
    
    For the "Courses" button: it's a separate `<Button>` in the actions area. Detect if on a `/learn` route:
    ```tsx
    const isCoursesActive = location.pathname.startsWith("/learn")
    ```
  
  - **Fix hash navigation**: Replace `setTimeout(100)` with a more reliable approach:
    ```tsx
    // Use requestAnimationFrame to wait for paint
    navigate(href)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        scrollToHash(hash)
      })
    })
    ```
    Or use `useEffect` with dependency on `location` to scroll after navigation.

  - **Active link in mobile nav**: Same logic for the Sheet nav links.

- **IMPORTS**: May need `import { cn } from "@/lib/utils"` (check if already imported)
- **GOTCHA**: 
  - Hash-based nav links (Benefits, Product, etc.) are tricky — they're active when the user is viewing that section, which requires Intersection Observer on each section. For simplicity, just mark "Home" as active when on `/` path. Don't try to detect scroll position for hash links.
  - The `backdrop-blur-lg` needs to work with ScrollToTop and other overlays. Test z-index stacking.
- **VALIDATE**: Glassmorphism visible when scrolling over content. "Home" highlighted on `/`. Active state removed on `/learn`. Mobile nav matches.

### Task D2: UPDATE `src/components/layout/Footer.tsx` — Theme-aware + social links

- **IMPLEMENT**:
  - **Add CSS custom properties** for footer in `src/index.css`:
    ```css
    :root {
      --footer-bg: oklch(0.14 0.008 75);
      --footer-fg: oklch(0.85 0.008 75);
      --footer-muted: oklch(0.55 0.008 75);
      --footer-border: oklch(0.25 0.008 75);
    }
    .dark {
      --footer-bg: oklch(0.10 0.008 75);
      --footer-fg: oklch(0.85 0.008 75);
      --footer-muted: oklch(0.50 0.008 75);
      --footer-border: oklch(0.20 0.008 75);
    }
    ```
    Add to `@theme inline`:
    ```css
    --color-footer: var(--footer-bg);
    --color-footer-foreground: var(--footer-fg);
    --color-footer-muted: var(--footer-muted);
    --color-footer-border: var(--footer-border);
    ```
  
  - **Replace all hardcoded colors**:
    - `bg-neutral-900` → `bg-footer`
    - `text-neutral-200` → `text-footer-foreground`
    - `text-neutral-300` → `text-footer-foreground`
    - `text-neutral-400` → `text-footer-muted`
    - `text-neutral-500` → `text-footer-muted`
    - `border-neutral-700` → `border-footer-border`
    - `hover:text-white` → `hover:text-footer-foreground`
  
  - **Add social media links**: Below the contact info column, add:
    ```tsx
    <div className="mt-4 flex items-center gap-3">
      <a href="#" aria-label="Facebook" className="text-footer-muted hover:text-footer-foreground transition-colors">
        <Facebook className="size-5" />
      </a>
      <a href="#" aria-label="Instagram" className="text-footer-muted hover:text-footer-foreground transition-colors">
        <Instagram className="size-5" />
      </a>
      <a href="#" aria-label="YouTube" className="text-footer-muted hover:text-footer-foreground transition-colors">
        <Youtube className="size-5" />
      </a>
    </div>
    ```
    Import `Facebook, Instagram, Youtube` from lucide-react. (NOTE: Lucide has `Youtube` not `YouTube`.)
  
  - **Fix nav links**: The quick links column uses `<a href>` tags for hash-based links. These are fine for same-page navigation. The `courseLinks` already use React Router `<Link>`. No change needed for link types.

- **IMPORTS**: `import { MapPin, Phone, Mail, Facebook, Instagram, Youtube } from "lucide-react"`
- **GOTCHA**: 
  - Verify `Facebook`, `Instagram`, `Youtube` are valid Lucide icon names. If not, use alternatives.
  - The footer should always be dark-toned in both light and dark mode. The CSS custom properties ensure it's consistently dark with warm tones.
  - Test that footer text is readable against footer background in both modes.
- **VALIDATE**: Footer looks correct in light mode (dark footer) and dark mode (even darker footer). Social icons visible. All links work.

### Task D3: CREATE `src/components/ui/scroll-to-top.tsx` — Floating FAB

- **IMPLEMENT**: A floating back-to-top button:
  ```tsx
  import { useEffect, useState } from "react"
  import { ChevronUp } from "lucide-react"
  import { cn } from "@/lib/utils"
  
  export function ScrollToTopButton() {
    const [visible, setVisible] = useState(false)
    
    useEffect(() => {
      const onScroll = () => setVisible(window.scrollY > 500)
      window.addEventListener("scroll", onScroll, { passive: true })
      return () => window.removeEventListener("scroll", onScroll)
    }, [])
    
    const scrollToTop = () => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
    
    // Check prefers-reduced-motion for the animation
    const prefersReducedMotion = typeof window !== "undefined" 
      && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    
    return (
      <button
        onClick={scrollToTop}
        className={cn(
          "fixed bottom-6 right-4 z-40 flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-300",
          visible 
            ? "opacity-100 scale-100" 
            : "pointer-events-none opacity-0 scale-75",
          prefersReducedMotion && "transition-none"
        )}
        aria-label="Scroll to top"
      >
        <ChevronUp className="size-5" />
      </button>
    )
  }
  ```

  **Integration in `App.tsx`**:
  - Import and add inside the Layout component, after `<Footer />`:
    ```tsx
    import { ScrollToTopButton } from "@/components/ui/scroll-to-top"
    // In Layout:
    <>
      <Header />
      <main ...>
        <Suspense ...><Outlet /></Suspense>
      </main>
      <Footer />
      <ScrollToTopButton />
    </>
    ```

- **GOTCHA**: LessonPage already has a floating "Lessons" button at `bottom-6 right-4`. Both buttons would collide!
  - Solution: On lesson pages, offset the scroll-to-top button. Options:
    1. Move scroll-to-top to `bottom-6 left-4` (left side)
    2. Move scroll-to-top to `bottom-20 right-4` (above lessons button)
    3. Hide scroll-to-top on lesson pages (detect route)
  - **Recommended**: Move scroll-to-top to `bottom-20 right-4` on `lg:` screens (where lesson FAB doesn't show) and `bottom-6 left-4` on mobile (opposite corner from lesson FAB). Or simpler: `bottom-20 right-4` always, which works everywhere.
    
  Update position to: `fixed bottom-20 right-4` to stay above the lesson FAB.

- **VALIDATE**: Appears after 500px scroll. Clicking scrolls to top. Doesn't overlap lesson FAB. Works on all pages.

### Task D5: UPDATE `src/App.tsx` — Skeleton loading states

- **IMPLEMENT**: Replace the minimal Suspense fallback with skeleton UI:
  ```tsx
  function LoadingSkeleton() {
    return (
      <div className="animate-pulse">
        {/* Hero skeleton */}
        <div className="h-64 bg-muted" />
        {/* Content skeleton */}
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-8">
          <div className="h-8 w-48 rounded bg-muted" />
          <div className="mt-4 h-4 w-96 rounded bg-muted" />
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-48 rounded-xl bg-muted" />
            ))}
          </div>
        </div>
      </div>
    )
  }
  ```
  
  Replace the existing fallback:
  ```tsx
  // Before:
  <Suspense fallback={<div className="flex min-h-[50vh] items-center justify-center" role="status">...}>
  // After:
  <Suspense fallback={<LoadingSkeleton />}>
  ```
  
  Keep the `role="status"` and `sr-only` text for accessibility:
  ```tsx
  function LoadingSkeleton() {
    return (
      <div className="animate-pulse" role="status">
        <span className="sr-only">Loading page...</span>
        {/* ... skeleton content */}
      </div>
    )
  }
  ```

- **VALIDATE**: Lazy routes briefly show skeleton before content. No flash of blank white.

### Task D6: ADD page transition animations in `src/App.tsx`

- **IMPLEMENT**: Add a subtle fade-in on route changes:
  - Use a CSS approach with `key` on the Outlet wrapper:
    ```tsx
    import { useLocation } from "react-router-dom"
    
    function Layout() {
      const location = useLocation()
      
      return (
        <>
          <Header />
          <main id="main-content" tabIndex={-1} className="outline-none">
            <Suspense fallback={<LoadingSkeleton />}>
              <div
                key={location.pathname}
                className="animate-fade-in"
              >
                <Outlet />
              </div>
            </Suspense>
          </main>
          <Footer />
          <ScrollToTopButton />
        </>
      )
    }
    ```
  
  - Add the animation keyframes in `src/index.css`:
    ```css
    @keyframes fade-in {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
    
    .animate-fade-in {
      animation: fade-in 200ms ease-out;
    }
    
    @media (prefers-reduced-motion: reduce) {
      .animate-fade-in {
        animation: none;
      }
    }
    ```

- **GOTCHA**: 
  - Using `key={location.pathname}` causes React to unmount and remount the page component on every route change. This triggers the animation but also means components lose state. This is usually fine for page-level navigation.
  - The Suspense fallback will show between route changes if the new route is lazy-loaded. The skeleton provides a better experience than a blank screen.
  - `prefers-reduced-motion` disables the animation.
  - Home page is NOT lazy-loaded (imported directly), so it won't show skeleton on initial load.

- **VALIDATE**: Navigate between pages, verify subtle fade. Check that `prefers-reduced-motion` disables it.

---

## TESTING STRATEGY

### Visual Testing (Primary)
- Header glassmorphism visible when scrolling over content
- Active nav link highlighted on each page
- Footer consistent in light and dark modes
- Scroll-to-top button appears/disappears correctly
- Skeleton visible briefly on lazy route navigation
- Fade transition visible on navigation

### Functional Testing
- Header hash navigation still works (Benefits, Product, etc.)
- Footer links all navigate correctly
- Scroll-to-top button scrolls to top
- Scroll-to-top doesn't overlap lesson FAB
- Dark mode toggle still works
- Mobile nav still works

### Regression Testing
- `pnpm build` succeeds
- All pages still render correctly
- No z-index stacking issues
- No flash of unstyled content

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

### Level 3: Visual Validation
1. Start dev server, navigate to all pages
2. Check header glassmorphism (scroll on home page)
3. Check active link on Home vs Courses
4. Check footer in light and dark mode
5. Scroll down 500px, verify scroll-to-top button
6. Navigate to a lesson, verify no FAB collision
7. Navigate between pages, verify fade transition
8. Check skeleton on lazy route load (clear cache and navigate)

---

## ACCEPTANCE CRITERIA

- [ ] Header has glassmorphism (`bg-background/80 backdrop-blur-lg`)
- [ ] Header has active link indicator for current page
- [ ] Header uses `aria-current="page"` on active link
- [ ] Header hash navigation uses reliable approach (not setTimeout)
- [ ] Footer uses theme-aware CSS custom properties (no hardcoded neutrals)
- [ ] Footer has social media link placeholders (Facebook, Instagram, YouTube)
- [ ] Section dark variant uses CSS custom properties instead of hardcoded colors
- [ ] Section has responsive padding (`py-10 md:py-16`)
- [ ] Floating scroll-to-top button appears after 500px scroll
- [ ] Scroll-to-top doesn't collide with lesson page FAB
- [ ] Skeleton loading state shows on lazy route transitions
- [ ] Page fade-in transition on route change
- [ ] All animations respect `prefers-reduced-motion`
- [ ] `pnpm build` succeeds with zero errors
- [ ] Dark mode works on Header, Footer, Section

---

## COMPLETION CHECKLIST

- [ ] Task D4: Section dark variant fixed
- [ ] Task D1: Header polished
- [ ] Task D2: Footer theme-aware with social links
- [ ] Task D3: Scroll-to-top button created and integrated
- [ ] Task D5: Skeleton loading states added
- [ ] Task D6: Page transition animations added
- [ ] All validation commands pass
- [ ] Dark mode verified
- [ ] No z-index or overlap issues

---

## NOTES

### Design Decisions

1. **Footer CSS custom properties** — Dedicated `--footer-*` tokens give full control over the footer's appearance independent of the page theme. The footer should always appear as a dark section in both light and dark modes.
2. **Scroll-to-top at `bottom-20`** — Positioned above the lesson page's floating "Lessons" button to avoid collision on all pages without needing route detection.
3. **Page transitions via CSS `key`** — Simple approach that doesn't require framer-motion. The trade-off (component remount) is acceptable for page-level navigation.
4. **Hash link active state** — Only detecting `pathname === "/"` for home page links. Not trying to detect which section is in view via scroll — that's overly complex for nav links.

### Risk Assessment

| Risk | Mitigation |
|------|------------|
| Glassmorphism poor on some browsers | `backdrop-blur-lg` has good support; falls back to semi-transparent bg |
| Footer too dark in dark mode | CSS custom properties allow fine-tuning |
| Skeleton flash on fast connections | Acceptable — only visible on slow connections or cache-miss |
| Page transition causes state loss | Only affects page-level components, not global state (theme, progress) |

**Confidence Score: 9/10** — Straightforward component modifications. Well-established CSS patterns. Main risk is footer color tuning.
