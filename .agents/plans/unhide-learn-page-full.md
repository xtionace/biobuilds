# Feature: Unhide Learn Page & Fix Cross-Page Navigation

The following plan should be complete, but validate documentation and codebase patterns before implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files.

## Feature Description

Make the `/learn` course selection page publicly accessible by adding "Learn" to the main header navigation, fixing the Footer's broken anchor links for cross-page navigation, and converting scattered plain `<a>` links to React Router `<Link>` for client-side navigation. Both courses are fully built with content — the only barrier to discovery is missing nav links and broken cross-page hrefs.

## User Story

As a site visitor
I want to see a "Learn" link in the main navigation and footer
So that I can discover and access the free courses from any page on the site

## Problem Statement

1. **Learn page is hidden** — No "Learn" entry in the Header `navLinks` array. It's only accessible via a "Courses" CTA button (desktop) and "Courses" button in the mobile Sheet menu. These look like CTAs, not primary navigation.
2. **Footer navigation is broken from non-home pages** — Footer uses `href: "#benefits"` etc. which resolves to `/learn#benefits` (nonexistent) when on the `/learn` page. Should be `/#benefits`.
3. **Redundant CTA** — Once "Learn" is in the navLinks, the separate "Courses" CTA button in the Header becomes redundant. Replace it with a "Contact Us" CTA (the primary business action) or remove it.
4. **CourseBanner and Hero use plain `<a>` for `/learn`** — Causes full page reloads instead of client-side navigation.

## Solution Statement

1. Add `{ label: "Courses", href: "/learn", hash: "" }` to the Header `navLinks` array
2. Remove the separate "Courses" CTA `<Button>` from desktop and mobile, replace with "Contact" CTA
3. Convert Footer navLinks from `#section` to route-aware format and add a "Courses" link
4. Fix Hero and CourseBanner to use React Router `<Link>` instead of plain `<a>` for `/learn`

## Feature Metadata

**Feature Type**: Enhancement
**Estimated Complexity**: Low
**Primary Systems Affected**: Header, Footer, Hero, CourseBanner
**Dependencies**: None — React Router, `.htaccess` SPA routing, and all course content already exist

---

## CONTEXT REFERENCES

### Relevant Codebase Files — READ BEFORE IMPLEMENTING

- `src/components/layout/Header.tsx` (entire file, 135 lines) — Primary modification target. Contains `navLinks` array (lines 17-24) with `{ label, href, hash }` shape, `scrollToHash` helper (lines 26-34), `handleNavClick` (lines 40-50) using `useNavigate` + `useLocation`, desktop nav (lines 80-91), desktop CTA button (lines 94-97), mobile Sheet menu (lines 100-133).
- `src/components/layout/Footer.tsx` (entire file, 114 lines) — Secondary modification target. Has its own `navLinks` array (lines 5-12) using old `{ label, href: "#section" }` format. Also has `courseLinks` array (lines 14-18) already linking to `/learn`, `/learn/building`, `/learn/design`.
- `src/sections/Hero.tsx` (lines 80-82) — `<a href="/learn">Courses</a>` inside `Button asChild`. Should use `<Link to="/learn">`.
- `src/sections/CourseBanner.tsx` (lines 20-25) — `<a href="/learn">` inside `Button asChild`. Should use `<Link to="/learn">`.
- `src/App.tsx` (entire file, 82 lines) — Reference only. Confirms `BrowserRouter` wrapping, `/learn` route exists at line 55.
- `src/sections/CourseGetStarted.tsx` — Reference only. Already uses `/#contact` and `/#product` format correctly for cross-page links.
- `.claude/notes/unhiding-learn-page.md` — Original unhiding instructions (partially outdated — Header format has changed since it was written).
- `.agents/plans/unhide-learn-header-nav.md` — Previous plan (OUTDATED — assumes old `{ href: "#section" }` format, but Header now uses `{ href: "/", hash: "section" }`).
- `public/.htaccess` — Already has SPA rewrite rules. No changes needed.
- `public/sitemap.xml` — Already includes `/learn`, `/learn/building`, `/learn/design`. No changes needed.

### New Files to Create

None.

### Patterns to Follow

**Header navLinks shape (current pattern):**
```tsx
const navLinks = [
  { label: "Home", href: "/", hash: "" },
  { label: "Benefits", href: "/", hash: "benefits" },
  // ...
] as const
```
Each entry has `href` (the route path) and `hash` (the section ID for scroll). The `handleNavClick` function checks if we're already on `href` — if so, scrolls to `hash`; otherwise, navigates to `href` then scrolls after 100ms timeout.

For a route-only link like "Courses" (`/learn`), use `{ href: "/learn", hash: "" }`. The `handleNavClick` handler will call `navigate("/learn")` when on any other page, and do nothing special (scroll to top) when already on `/learn`.

**Footer navLinks shape (current, BROKEN):**
```tsx
const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Benefits", href: "#benefits" },
  // ...
] as const
```
These are plain `<a href={link.href}>` tags with no React Router awareness. From `/learn`, clicking "Benefits" goes to `/learn#benefits` which doesn't exist.

**Fix pattern**: Convert to use `useNavigate` + route-aware hrefs (mirror Header's approach), OR simply change hrefs to `/#section` format since plain `<a href="/#benefits">` works correctly from any page — the browser navigates to `/` then scrolls to `#benefits`. The simpler `/#section` approach is preferred since the Footer doesn't need smooth scroll — a full navigation is fine.

**Link pattern for internal routes:**
- Course pages use React Router `<Link to="/learn">` and `<Link to="/learn/building">` (see CourseCard.tsx, CoursePage.tsx)
- Hero and CourseBanner currently use plain `<a href="/learn">` causing full reloads — should be `<Link to="/learn">`

---

## IMPLEMENTATION PLAN

### Phase 1: Header — Add "Courses" to navLinks & remove redundant CTA

Add a "Courses" entry to the `navLinks` array pointing to `/learn`. Remove the separate desktop "Courses" `<Button>` and mobile "Courses" `<Button>` since "Courses" will now be in the main nav. Replace the desktop CTA with a "Contact" CTA pointing to the contact section.

### Phase 2: Footer — Fix cross-page navigation & add Courses link

Convert Footer `navLinks` from `#section` to `/#section` format so links work from any page. Add "Courses" into the Quick Links column.

### Phase 3: Hero & CourseBanner — Use React Router Link

Replace `<a href="/learn">` with `<Link to="/learn">` in Hero.tsx and CourseBanner.tsx for proper client-side navigation.

### Phase 4: Validate

Build, lint, and manually test all navigation paths.

---

## STEP-BY-STEP TASKS

### Task 1: UPDATE `src/components/layout/Header.tsx` — Add "Courses" to navLinks

**IMPLEMENT**: Add `{ label: "Courses", href: "/learn", hash: "" }` to the `navLinks` array between "Why Rice Husks" and "About".

**Before:**
```tsx
const navLinks = [
  { label: "Home", href: "/", hash: "" },
  { label: "Benefits", href: "/", hash: "benefits" },
  { label: "Product", href: "/", hash: "product" },
  { label: "Why Rice Husks", href: "/", hash: "why-rice" },
  { label: "About", href: "/", hash: "about" },
  { label: "Contact", href: "/", hash: "contact" },
] as const
```

**After:**
```tsx
const navLinks = [
  { label: "Home", href: "/", hash: "" },
  { label: "Benefits", href: "/", hash: "benefits" },
  { label: "Product", href: "/", hash: "product" },
  { label: "Why Rice Husks", href: "/", hash: "why-rice" },
  { label: "Courses", href: "/learn", hash: "" },
  { label: "About", href: "/", hash: "about" },
  { label: "Contact", href: "/", hash: "contact" },
] as const
```

**GOTCHA**: The `handleNavClick` function checks `location.pathname === href`. When on `/learn` and clicking "Courses", `location.pathname` is `/learn` and `href` is `/learn`, so it enters the `scrollToHash("")` branch which scrolls to top — correct behavior.

**VALIDATE**: `pnpm build`

### Task 2: UPDATE `src/components/layout/Header.tsx` — Replace desktop CTA with Contact

**IMPLEMENT**: Replace the "Courses" `<Button>` CTA on desktop with a "Contact" CTA that navigates to `/#contact`.

**Before (lines 94-97):**
```tsx
        {/* Desktop CTA */}
        <Button size="sm" asChild className="hidden md:inline-flex">
          <Link to="/learn">Courses</Link>
        </Button>
```

**After:**
```tsx
        {/* Desktop CTA */}
        <Button
          size="sm"
          asChild
          className="hidden md:inline-flex"
        >
          <a
            href="/#contact"
            onClick={(e) => handleNavClick(e, "/", "contact")}
          >
            Contact Us
          </a>
        </Button>
```

**IMPORTS**: Remove the `Link` import from `react-router-dom` if it's no longer used anywhere in the file. Check: `Link` is used in the mobile menu logo link (line 108). So keep the import.

**VALIDATE**: `pnpm build`

### Task 3: UPDATE `src/components/layout/Header.tsx` — Replace mobile CTA with Contact

**IMPLEMENT**: Replace the mobile "Courses" `<Button>` in the Sheet menu with "Contact Us".

**Before (lines 126-131):**
```tsx
              <SheetClose asChild>
                <Button asChild className="mt-4 w-full">
                  <Link to="/learn" onClick={() => setOpen(false)}>
                    Courses
                  </Link>
                </Button>
              </SheetClose>
```

**After:**
```tsx
              <SheetClose asChild>
                <Button asChild className="mt-4 w-full">
                  <a
                    href="/#contact"
                    onClick={(e) => {
                      handleNavClick(e, "/", "contact")
                      setOpen(false)
                    }}
                  >
                    Contact Us
                  </a>
                </Button>
              </SheetClose>
```

**GOTCHA**: Must keep `setOpen(false)` to close the Sheet after clicking.

**VALIDATE**: `pnpm build`

### Task 4: UPDATE `src/components/layout/Footer.tsx` — Fix navLinks to route-aware format

**IMPLEMENT**: Change Footer `navLinks` hrefs from `#section` to `/#section` so they work from any page. Add "Courses" entry.

**Before (lines 5-12):**
```tsx
const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Benefits", href: "#benefits" },
  { label: "Product", href: "#product" },
  { label: "Why Rice Husks", href: "#why-rice" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const
```

**After:**
```tsx
const navLinks = [
  { label: "Home", href: "/" },
  { label: "Benefits", href: "/#benefits" },
  { label: "Product", href: "/#product" },
  { label: "Why Rice Husks", href: "/#why-rice" },
  { label: "Courses", href: "/learn" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const
```

**PATTERN**: Plain `<a href="/#benefits">` works correctly for cross-page navigation — browser navigates to `/` then scrolls to `#benefits`. No `handleNavClick` needed in Footer.

**VALIDATE**: `pnpm build`

### Task 5: UPDATE `src/sections/Hero.tsx` — Use React Router Link for /learn

**IMPLEMENT**: Replace plain `<a href="/learn">` with `<Link to="/learn">` for client-side navigation.

**Before (lines 80-82):**
```tsx
          <Button size="lg" asChild>
            <a href="/learn">Courses</a>
          </Button>
```

**After:**
```tsx
          <Button size="lg" asChild>
            <Link to="/learn">Courses</Link>
          </Button>
```

**IMPORTS**: Add `import { Link } from "react-router-dom"` to the top of Hero.tsx.

**VALIDATE**: `pnpm build`

### Task 6: UPDATE `src/sections/CourseBanner.tsx` — Use React Router Link for /learn

**IMPLEMENT**: Replace plain `<a href="/learn">` with `<Link to="/learn">` for client-side navigation.

**Before (lines 20-25):**
```tsx
        <Button size="lg" asChild className="shrink-0">
          <a href="/learn">
            Browse Courses
            <ArrowRight className="ml-2 size-4" />
          </a>
        </Button>
```

**After:**
```tsx
        <Button size="lg" asChild className="shrink-0">
          <Link to="/learn">
            Browse Courses
            <ArrowRight className="ml-2 size-4" />
          </Link>
        </Button>
```

**IMPORTS**: Add `import { Link } from "react-router-dom"` to the top of CourseBanner.tsx.

**VALIDATE**: `pnpm build`

### Task 7: VERIFY — Check for unused imports in Header.tsx

**IMPLEMENT**: After Tasks 2-3, the `Link` import from `react-router-dom` in Header.tsx may or may not still be needed. Check if `Link` is still used anywhere in the file. It IS used in the mobile menu logo link:

```tsx
<Link to="/" onClick={() => setOpen(false)}>
  <Logo />
</Link>
```

So keep the import. No change needed.

**VALIDATE**: `pnpm lint`

---

## TESTING STRATEGY

### No Automated Tests

This project has no test framework. Validation is build + lint + manual testing.

### Manual Testing Matrix

**From homepage `/`:**
| Action | Expected |
|--------|----------|
| Click "Courses" in desktop nav | Navigate to `/learn` (no full reload) |
| Click "Courses" in mobile menu | Navigate to `/learn`, menu closes |
| Click "Benefits" in desktop nav | Smooth scroll to Benefits section |
| Click "Contact Us" CTA button | Smooth scroll to Contact section |
| Click "Courses" button in Hero | Navigate to `/learn` (no full reload) |
| Click "Browse Courses" in CourseBanner | Navigate to `/learn` (no full reload) |
| Footer "Benefits" link | Scrolls to Benefits (or reloads at `/#benefits`) |
| Footer "Courses" link | Navigates to `/learn` |

**From `/learn` page:**
| Action | Expected |
|--------|----------|
| Click "Home" in desktop nav | Navigate to `/` |
| Click "Benefits" in desktop nav | Navigate to `/` and scroll to Benefits |
| Click "Courses" in desktop nav | Scroll to top (already on `/learn`) |
| Click "Contact Us" CTA button | Navigate to `/` and scroll to Contact |
| Footer "Home" link | Navigate to `/` |
| Footer "Benefits" link | Navigate to `/#benefits` |
| Footer "Courses" link | Navigate to `/learn` (already there) |
| Browser back button | Return to previous page |

**From `/learn/building` or `/learn/design`:**
| Action | Expected |
|--------|----------|
| Click header nav links | Same behavior as from `/learn` |
| Footer links | Same behavior as from `/learn` |

**Mobile (< 768px):**
| Action | Expected |
|--------|----------|
| Open hamburger menu | See all 7 nav items + "Contact Us" CTA |
| "Courses" in menu | Navigate to `/learn`, menu closes |
| "Contact Us" CTA in menu | Navigate to `/#contact`, menu closes |

---

## VALIDATION COMMANDS

### Level 1: Build

```bash
pnpm build
```
Must complete with zero errors.

### Level 2: Lint

```bash
pnpm lint
```
Must complete with zero errors.

### Level 3: Dev Server Manual Test

```bash
pnpm dev
```
Walk through the complete manual testing matrix above.

### Level 4: Production Build Test

```bash
pnpm build && pnpm preview
```
Test navigation in production build to ensure route-based links work with the SPA `.htaccess` fallback.

---

## ACCEPTANCE CRITERIA

- [ ] "Courses" link visible in desktop nav between "Why Rice Husks" and "About"
- [ ] "Courses" link visible in mobile menu in same position
- [ ] Clicking "Courses" in nav navigates to `/learn` via client-side routing (no full page reload)
- [ ] "Contact Us" CTA button replaces "Courses" CTA button in desktop header
- [ ] "Contact Us" CTA button replaces "Courses" CTA button in mobile menu
- [ ] All homepage section links work from homepage (smooth scroll)
- [ ] All homepage section links work from `/learn` page (navigate to homepage + scroll)
- [ ] Footer "Quick Links" includes "Courses" linking to `/learn`
- [ ] Footer section links use `/#section` format (work from any page)
- [ ] Hero "Courses" button uses React Router `<Link>` (no reload)
- [ ] CourseBanner "Browse Courses" button uses React Router `<Link>` (no reload)
- [ ] `pnpm build` passes with zero errors
- [ ] `pnpm lint` passes with zero errors

---

## COMPLETION CHECKLIST

- [ ] All 7 tasks completed in order
- [ ] `pnpm build` passes
- [ ] `pnpm lint` passes
- [ ] Manual testing on `/` confirms all nav works
- [ ] Manual testing on `/learn` confirms cross-page nav works
- [ ] Manual testing on `/learn/building` confirms cross-page nav works
- [ ] Mobile menu tested at < 768px width
- [ ] No full-page reloads when navigating between pages

---

## NOTES

- The existing `.agents/plans/unhide-learn-header-nav.md` plan is **outdated** — it assumes the old `{ href: "#section" }` format, but the Header now uses `{ href: "/", hash: "section" }` with React Router `useNavigate`. This plan supersedes it.
- The label "Courses" is used instead of "Learn" because: (a) the Header CTA already says "Courses", (b) the CourseSelectionPage title is "Learn Sustainable Building" — "Courses" is more descriptive as a nav label, (c) the CourseBanner says "Free Courses".
- Footer uses simple `<a href="/#section">` pattern (full navigation) rather than mirroring Header's `handleNavClick` smart scroll. This is intentional — footer clicks don't need smooth scroll and the simpler implementation avoids adding hooks/state to the Footer.
- The `Link` import stays in Header.tsx because it's still used for the mobile menu logo link.
- `.htaccess` SPA routing and `sitemap.xml` are already correct — no changes needed.
- This plan does NOT update the PRD phase checklists. That's a separate documentation task.

**Confidence Score**: 9/10 — Straightforward string replacements in 4 files with well-understood navigation behavior. Only risk is edge cases in the `handleNavClick` function when `href` is `/learn` (non-home route with no hash), which is covered by the existing logic.
