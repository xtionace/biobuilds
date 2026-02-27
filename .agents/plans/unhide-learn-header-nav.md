# Feature: Sub-Phase A — Unhide Learn Page (Header Navigation)

The following plan should be complete, but its important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils types and models. Import from the right files etc.

## Feature Description

Update the site Header to expose the hidden `/learn` digital design course page in main navigation and convert all fragment-based anchor hrefs (`#section`) to route-based hrefs (`/` and `/#section`) so navigation works correctly from any page, not just the homepage.

## User Story

As a site visitor
I want to see a "Learn" link in the main navigation
So that I can discover and access the free digital design course from any page

## Problem Statement

The `/learn` page is fully built but invisible to users — there's no link to it in the navigation. Additionally, the current nav uses fragment-only hrefs (`#hero`, `#benefits`) which only work when you're already on the homepage. From `/learn`, clicking "Benefits" navigates to `/learn#benefits` (which doesn't exist) instead of `/#benefits` on the homepage.

## Solution Statement

Update the Header's `navLinks` array to use route-prefixed hrefs (`/#section`) and add a "Learn" entry pointing to `/learn`. Also update three hardcoded `<a>` links (logo, desktop CTA, mobile CTA) to use the same route-based format.

## Feature Metadata

**Feature Type**: Enhancement
**Estimated Complexity**: Low
**Primary Systems Affected**: Header navigation (desktop + mobile)
**Dependencies**: None — React Router and `.htaccess` SPA routing are already configured

---

## CONTEXT REFERENCES

### Relevant Codebase Files — READ BEFORE IMPLEMENTING

- `src/components/layout/Header.tsx` (entire file, 92 lines) — **The only file to modify.** Contains `navLinks` array (lines 14-21), logo link (line 30), desktop CTA (line 49), mobile CTA (line 80).
- `src/components/layout/Footer.tsx` (lines 4-11) — Reference only. Has the same `navLinks` pattern — do NOT modify in this sub-phase.
- `src/App.tsx` (lines 41-62) — Reference only. Confirms BrowserRouter is the router and `/learn` route exists.
- `src/sections/CourseGetStarted.tsx` (lines 18, 26) — Reference only. Already uses `/#contact` and `/#product` format, proving the pattern works.
- `.claude/notes/unhiding-learn-page.md` — The original unhiding instructions that this plan is based on.

### New Files to Create

None.

### Patterns to Follow

**Href Convention (existing pattern from CourseGetStarted.tsx):**
- Homepage section links: `/#section-id` (e.g., `/#benefits`, `/#contact`)
- Homepage root: `/`
- Learn page: `/learn`

**Link Elements**: Keep using plain `<a>` tags — do NOT switch to React Router `Link`. The existing Header uses `<a>` and this sub-phase should be minimal. Plain `<a href="/#contact">` works correctly for cross-page navigation (browser navigates to `/` then scrolls to `#contact`).

---

## IMPLEMENTATION PLAN

### Phase 1: Update navLinks array

Update the `navLinks` const at the top of Header.tsx. Change "Home" to point to `/` instead of `#hero`. Prefix all section hrefs with `/#`. Insert "Learn" link between "Why Rice Husks" and "About".

### Phase 2: Update hardcoded links

Update the three hardcoded `<a>` hrefs:
1. Logo link: `#hero` → `/`
2. Desktop CTA button: `#contact` → `/#contact`
3. Mobile menu CTA button: `#contact` → `/#contact`

### Phase 3: Validate

Build the project and manually verify navigation on both `/` and `/learn`.

---

## STEP-BY-STEP TASKS

### Task 1: UPDATE `src/components/layout/Header.tsx` — navLinks array

**Lines 14-21**: Replace the entire `navLinks` array.

**Before:**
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
  { label: "Learn", href: "/learn" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const
```

**GOTCHA**: "Learn" goes between "Why Rice Husks" and "About" per PRD nav ordering. "Home" href is `/` not `/#hero` — going to `/#hero` would show `/#hero` in the address bar unnecessarily.

**VALIDATE**: `pnpm build`

### Task 2: UPDATE `src/components/layout/Header.tsx` — Logo link

**Line 30**: Change the logo `<a>` href.

**Before:**
```tsx
<a href="#hero">
```

**After:**
```tsx
<a href="/">
```

**VALIDATE**: `pnpm build`

### Task 3: UPDATE `src/components/layout/Header.tsx` — Desktop CTA

**Line 49**: Change the desktop "Contact Us" button href.

**Before:**
```tsx
<a href="#contact">Contact Us</a>
```

**After:**
```tsx
<a href="/#contact">Contact Us</a>
```

**VALIDATE**: `pnpm build`

### Task 4: UPDATE `src/components/layout/Header.tsx` — Mobile CTA

**Line 80**: Change the mobile menu "Contact Us" button href.

**Before:**
```tsx
<a href="#contact" onClick={() => setOpen(false)}>
```

**After:**
```tsx
<a href="/#contact" onClick={() => setOpen(false)}>
```

**VALIDATE**: `pnpm build`

---

## TESTING STRATEGY

### No Automated Tests

This project has no test framework configured. Validation is through build + manual testing.

### Manual Testing

1. Run `pnpm dev`
2. On homepage `/`:
   - Verify all nav links appear including "Learn" between "Why Rice Husks" and "About"
   - Click each section link — should smooth-scroll to the section
   - Click "Learn" — should navigate to `/learn`
   - Click logo — should stay on / or navigate to /
   - Click "Contact Us" CTA — should scroll to contact section
3. On Learn page `/learn`:
   - Click "Home" — should navigate to `/`
   - Click "Benefits" — should navigate to `/#benefits` (homepage scrolls to benefits)
   - Click "Contact Us" CTA — should navigate to `/#contact`
   - Click logo — should navigate to `/`
4. Open mobile menu (resize browser to < 768px):
   - Verify "Learn" link appears in mobile menu
   - Click "Learn" — navigates to `/learn` and closes menu
   - Click "Contact Us" — navigates to `/#contact` and closes menu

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

### Level 3: Manual Validation

Start dev server and test all navigation paths listed in Testing Strategy above:

```bash
pnpm dev
```

---

## ACCEPTANCE CRITERIA

- [ ] "Learn" link visible in desktop nav between "Why Rice Husks" and "About"
- [ ] "Learn" link visible in mobile menu in same position
- [ ] Clicking "Learn" navigates to `/learn` page
- [ ] All section links work from homepage (smooth scroll)
- [ ] All section links work from `/learn` page (navigate to homepage + scroll)
- [ ] Logo click navigates to `/` from any page
- [ ] Desktop "Contact Us" CTA navigates to `/#contact` from any page
- [ ] Mobile "Contact Us" CTA navigates to `/#contact` from any page
- [ ] `pnpm build` passes with zero errors
- [ ] `pnpm lint` passes with zero errors

---

## COMPLETION CHECKLIST

- [ ] All 4 tasks completed in order
- [ ] `pnpm build` passes
- [ ] `pnpm lint` passes
- [ ] Manual testing on `/` confirms nav works
- [ ] Manual testing on `/learn` confirms cross-page nav works
- [ ] Mobile menu tested

---

## NOTES

- This is Sub-Phase A of 4. Only Header.tsx is modified. Footer, section CTAs, and PRD updates are separate sub-phases.
- Plain `<a>` tags are kept intentionally — no React Router `Link` migration. This keeps the change minimal and matches the existing pattern.
- The `/#section` format works because the browser navigates to `/` first, then the `#section` fragment triggers scroll. When already on `/`, clicking `/#benefits` just scrolls (browser recognizes same origin).
- The `.htaccess` SPA rewrite is already in place in `public/.htaccess` — no server config changes needed.

**Confidence Score**: 9/10 — This is a straightforward string replacement in a single file with well-understood behavior.
