# Feature: Light / Dark Mode Toggle

## Feature Description

Add a light/dark theme toggle to the site. The CSS infrastructure (`:root` light vars, `.dark` dark vars, `@custom-variant dark`) is already in place but nothing applies the `.dark` class to the DOM. This plan adds a theme provider, a toggle button, localStorage persistence, and rebrands the dark palette to match the earthy hue-75 light theme.

## User Story

As a site visitor  
I want to toggle between light and dark color schemes  
So that I can browse comfortably in any lighting condition

## Problem Statement

1. **No toggle UI** — The `.dark` CSS variables exist in `src/index.css` but nothing adds the `.dark` class to `<html>`.
2. **No persistence** — Even if toggled, preference would be lost on reload.
3. **Generic dark palette** — The `.dark` block uses plain neutral grays (hue 0) instead of the branded earthy tones (hue 75) from the light theme.
4. **Flash of wrong theme** — Without an inline script in `index.html`, the page will flash light before JS hydrates.

## Solution Statement

1. Create a `ThemeProvider` context + hook (`useTheme`) that manages `"light" | "dark"` state, persists to `localStorage`, and applies the `.dark` class to `<html>`.
2. Create a `ThemeToggle` button component (Sun/Moon icon, `ghost` variant) that toggles between modes.
3. Mount the toggle in the Header — desktop nav area and mobile Sheet menu.
4. Add an inline `<script>` to `index.html` to set the `.dark` class before first paint (prevent flash).
5. Rebrand the `.dark` palette in `index.css` to use hue-75 earthy tones instead of generic neutrals.

## Feature Metadata

**Feature Type**: Enhancement  
**Estimated Complexity**: Low–Medium  
**Primary Systems Affected**: index.html, index.css, ThemeProvider, Header  
**Dependencies**: None — lucide-react `Sun`/`Moon` icons already available

---

## CONTEXT REFERENCES

### Relevant Codebase Files — READ BEFORE IMPLEMENTING

- `src/index.css` (142 lines) — Lines 53–83 define `:root` (light) with hue-75 earthy palette. Lines 85–114 define `.dark` with generic neutral hue-0 grays. Line 6 defines `@custom-variant dark (&:is(.dark *))` — class-based dark mode. All shadcn components already have `dark:` prefixed styles.
- `src/components/layout/Header.tsx` (~143 lines) — Desktop nav renders at lines 80–91, desktop CTA at 94–96, mobile Sheet at 99–140. Toggle goes between nav and CTA on desktop, and inside Sheet on mobile.
- `src/main.tsx` — App entry point. `ThemeProvider` wraps here.
- `src/App.tsx` (~82 lines) — BrowserRouter wrapping. Reference only.
- `index.html` — `<html lang="en">` has no class attribute. Inline script for flash prevention goes here.
- `src/components/ui/button.tsx` — Has `variant="ghost"` and `size="icon"` which the toggle button will use.
- `src/lib/utils.ts` — `cn()` utility. Reference only.
- `components.json` — shadcn config using `new-york-v4` style, `neutral` base color, lucide icons.

### New Files to Create

- `src/lib/theme-context.ts` — Theme context definition (separated for react-refresh lint rule)
- `src/components/ThemeProvider.tsx` — Context provider component
- `src/hooks/useTheme.ts` — `useTheme` hook (separated for react-refresh lint rule)
- `src/components/ThemeToggle.tsx` — Toggle button component

### Patterns to Follow

**Context pattern**: Standard React `createContext` + provider + custom hook. No external library needed — the requirements are simple (2 modes, localStorage). The context, provider, and hook are split across three files to satisfy the `react-refresh/only-export-components` lint rule (files exporting React components cannot also export non-component values).

**Toggle UI pattern**: A `Button variant="ghost" size="icon"` showing `Sun` in light mode, `Moon` in dark mode. Single-click toggles between light ↔ dark.

**Inline script pattern (flash prevention)**:
```html
<script>
  (function() {
    var t = localStorage.getItem("theme");
    if (t === "dark") document.documentElement.classList.add("dark");
  })()
</script>
```

---

## IMPLEMENTATION PLAN

### Phase 1: Rebrand dark palette

Update the `.dark` CSS variable block to use hue-75 earthy tones that match the light theme's warmth, rather than generic cold neutrals.

### Phase 2: Create ThemeProvider + useTheme

Build a lightweight context provider that:
- Stores theme as `"light" | "dark"` in state and localStorage
- Toggles `.dark` class on `document.documentElement`
- Context definition lives in `src/lib/theme-context.ts`, hook in `src/hooks/useTheme.ts` (lint rule separation)

### Phase 3: Create ThemeToggle component

A button that shows current mode icon and toggles on click.

### Phase 4: Mount ThemeProvider in main.tsx

Wrap the app in `<ThemeProvider>`.

### Phase 5: Add inline script to index.html

Prevent flash of wrong theme on initial load.

### Phase 6: Mount ThemeToggle in Header

Add toggle to desktop header and mobile sidebar.

### Phase 7: Validate

Build, lint, and manual test.

---

## STEP-BY-STEP TASKS

### Task 1: UPDATE `src/index.css` — Rebrand dark palette with earthy hue-75 tones

**IMPLEMENT**: Replace the `.dark` block's generic neutral values (hue 0) with warm earthy tones (hue 75) that complement the light theme.

**Before (lines 85–114):**
```css
.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.205 0 0);
  --card-foreground: oklch(0.985 0 0);
  --popover: oklch(0.205 0 0);
  --popover-foreground: oklch(0.985 0 0);
  --primary: oklch(0.922 0 0);
  --primary-foreground: oklch(0.205 0 0);
  --secondary: oklch(0.269 0 0);
  --secondary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.269 0 0);
  --muted-foreground: oklch(0.708 0 0);
  --accent: oklch(0.269 0 0);
  --accent-foreground: oklch(0.985 0 0);
  --destructive: oklch(0.704 0.191 22.216);
  --border: oklch(1 0 0 / 10%);
  --input: oklch(1 0 0 / 15%);
  --ring: oklch(0.556 0 0);
  --chart-1: oklch(0.488 0.243 264.376);
  --chart-2: oklch(0.696 0.17 162.48);
  --chart-3: oklch(0.769 0.188 70.08);
  --chart-4: oklch(0.627 0.265 303.9);
  --chart-5: oklch(0.645 0.246 16.439);
  --sidebar: oklch(0.205 0 0);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.488 0.243 264.376);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.269 0 0);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(1 0 0 / 10%);
  --sidebar-ring: oklch(0.556 0 0);
}
```

**After:**
```css
.dark {
  --background: oklch(0.16 0.010 75);
  --foreground: oklch(0.93 0.008 75);
  --card: oklch(0.20 0.012 75);
  --card-foreground: oklch(0.93 0.008 75);
  --popover: oklch(0.20 0.012 75);
  --popover-foreground: oklch(0.93 0.008 75);
  --primary: oklch(0.65 0.10 80);
  --primary-foreground: oklch(0.16 0.010 75);
  --secondary: oklch(0.26 0.015 75);
  --secondary-foreground: oklch(0.90 0.008 75);
  --muted: oklch(0.24 0.012 75);
  --muted-foreground: oklch(0.65 0.015 75);
  --accent: oklch(0.30 0.025 80);
  --accent-foreground: oklch(0.90 0.008 75);
  --destructive: oklch(0.704 0.191 22.216);
  --border: oklch(1 0.005 75 / 12%);
  --input: oklch(1 0.005 75 / 15%);
  --ring: oklch(0.65 0.10 80);
  --chart-1: oklch(0.646 0.222 41.116);
  --chart-2: oklch(0.696 0.17 162.48);
  --chart-3: oklch(0.769 0.188 70.08);
  --chart-4: oklch(0.828 0.189 84.429);
  --chart-5: oklch(0.769 0.188 70.08);
  --sidebar: oklch(0.18 0.010 75);
  --sidebar-foreground: oklch(0.93 0.008 75);
  --sidebar-primary: oklch(0.65 0.10 80);
  --sidebar-primary-foreground: oklch(0.93 0.008 75);
  --sidebar-accent: oklch(0.26 0.015 75);
  --sidebar-accent-foreground: oklch(0.90 0.008 75);
  --sidebar-border: oklch(1 0.005 75 / 12%);
  --sidebar-ring: oklch(0.65 0.10 80);
}
```

**RATIONALE**: All dark values now carry a subtle chroma at hue 75 (matching the light theme's earthy amber) instead of pure neutral hue 0. Lightness values stay in the same dark range, but backgrounds/surfaces gain warmth. `--primary` and `--ring` use the same hue-80 golden tone as the light theme's primary. Chart colors reuse the light theme's branded set for consistency.

**VALIDATE**: `pnpm build`

---

### Task 2: CREATE `src/lib/theme-context.ts` — Theme context definition

**IMPLEMENT**: Create the context object in a separate file (required by `react-refresh/only-export-components` lint rule — files with React components cannot export non-component values).

```ts
import { createContext } from "react"

type Theme = "light" | "dark"

export interface ThemeContextValue {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggle: () => void
}

export const ThemeContext = createContext<ThemeContextValue | null>(null)
```

**VALIDATE**: `pnpm build`

---

### Task 3: CREATE `src/components/ThemeProvider.tsx` — Theme provider component

**IMPLEMENT**: Create a provider that manages theme state, localStorage persistence, and `.dark` class toggling.

```tsx
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react"
import { ThemeContext } from "@/lib/theme-context"

type Theme = "light" | "dark"

const STORAGE_KEY = "theme"

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored === "dark" ? "dark" : "light"
  })

  // Apply class to <html>
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle("dark", theme === "dark")
  }, [theme])

  const setTheme = useCallback((t: Theme) => {
    localStorage.setItem(STORAGE_KEY, t)
    setThemeState(t)
  }, [])

  const toggle = useCallback(() => {
    setTheme(theme === "light" ? "dark" : "light")
  }, [theme, setTheme])

  const value = useMemo(
    () => ({ theme, setTheme, toggle }),
    [theme, setTheme, toggle],
  )

  return <ThemeContext value={value}>{children}</ThemeContext>
}
```

**NOTES**:
- Uses `ThemeContext` with `value` prop (React 19 context API).
- `toggle()` flips between light ↔ dark.
- Initial state reads from `localStorage`, defaulting to `"light"`.

**VALIDATE**: `pnpm build`

---

### Task 4: CREATE `src/hooks/useTheme.ts` — useTheme hook

**IMPLEMENT**: Create the hook in a separate file (required by lint rule).

```ts
import { useContext } from "react"
import { ThemeContext } from "@/lib/theme-context"

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider")
  return ctx
}
```

**VALIDATE**: `pnpm build`

---

### Task 5: CREATE `src/components/ThemeToggle.tsx` — Toggle button

**IMPLEMENT**: Create a button component that displays the current theme icon and toggles on click.

```tsx
import { Sun, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/hooks/useTheme"

export function ThemeToggle() {
  const { theme, toggle } = useTheme()

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggle}
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
    >
      {theme === "light" ? (
        <Sun className="size-4" />
      ) : (
        <Moon className="size-4" />
      )}
    </Button>
  )
}
```

**NOTES**:
- Uses `ghost` + `icon` to match the mobile menu hamburger button style.
- `aria-label` and `title` describe the *next* action, not current state (standard toggle convention).
- `size-4` matches lucide icon sizing elsewhere in the header.

**VALIDATE**: `pnpm build`

---

### Task 6: UPDATE `src/main.tsx` — Wrap app in ThemeProvider

**IMPLEMENT**: Import `ThemeProvider` and wrap the app.

Read `src/main.tsx` first to see the current structure, then wrap the outermost component with `<ThemeProvider>`.

**Expected current structure (approximate):**
```tsx
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App"
import "./index.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

**After:**
```tsx
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { ThemeProvider } from "./components/ThemeProvider"
import App from "./App"
import "./index.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
)
```

**NOTES**: `ThemeProvider` goes inside `StrictMode` but outside `App` (which contains `BrowserRouter`). Theme context doesn't depend on routing.

**VALIDATE**: `pnpm build`

---

### Task 7: UPDATE `index.html` — Add inline script for flash prevention

**IMPLEMENT**: Add an inline `<script>` inside `<head>` (after `<title>`, before `</head>`) that reads `localStorage` and applies `.dark` synchronously before first paint.

**Add inside `<head>`, before `</head>`:**
```html
    <script>
      (function() {
        var t = localStorage.getItem("theme");
        if (t === "dark") document.documentElement.classList.add("dark");
      })()
    </script>
```

**NOTES**:
- Uses `var` for broadest compatibility (this runs before any bundled JS).
- Logic mirrors `ThemeProvider`'s initialization: stored "dark" → dark; otherwise light.
- Must be synchronous and in `<head>` — placing it in `<body>` or deferring would cause a flash.
- The `ThemeProvider` will take over management once React hydrates, but the initial class is already correct.

**VALIDATE**: `pnpm build`

---

### Task 8: UPDATE `src/components/layout/Header.tsx` — Mount ThemeToggle

**IMPLEMENT**: Add the `ThemeToggle` to the desktop header (between nav links and CTA button) and to the mobile Sheet menu (at the bottom of nav, before the CTA button).

**IMPORTS to add:**
```tsx
import { ThemeToggle } from "@/components/ThemeToggle"
```

**Desktop — insert between nav `</nav>` and the CTA `<Button>`:**

**Before:**
```tsx
        </nav>

        {/* Desktop CTA */}
        <Button size="sm" asChild className="hidden md:inline-flex">
```

**After:**
```tsx
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Button size="sm" asChild>
            <Link to="/learn">Courses</Link>
          </Button>
        </div>
```

**NOTE**: Remove the standalone `className="hidden md:inline-flex"` from the `<Button>` since the parent `<div>` now handles the `hidden md:flex` visibility. The CTA button and toggle are grouped in a flex row.

**Mobile — insert after the nav `map` loop, before the Sheet CTA button:**

**Before:**
```tsx
              ))}
              <SheetClose asChild>
                <Button asChild className="mt-4 w-full">
```

**After:**
```tsx
              ))}
              <div className="mt-4 flex items-center gap-2">
                <ThemeToggle />
                <span className="text-sm text-muted-foreground">Theme</span>
              </div>
              <SheetClose asChild>
                <Button asChild className="mt-4 w-full">
```

**VALIDATE**: `pnpm build`

---

### Task 9: VERIFY — Check dark mode on key sections

**IMPLEMENT**: Visually verify that the dark mode works on sections that use hardcoded colors (not CSS variables). Search for any hardcoded `bg-neutral-900`, `text-white`, `bg-black` etc. that could conflict with dark mode.

**Known hardcoded dark sections:**
- `src/sections/Hero.tsx` — `bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-700 text-white` — This is intentional; Hero is always dark (video background). No change needed.
- `src/sections/CourseBanner.tsx` — `bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-900` — Always dark. No change needed.
- `src/components/layout/Footer.tsx` — `bg-neutral-900 text-neutral-200` — Always dark footer. No change needed.
- `src/components/Section.tsx` — Has a `"dark"` variant with hardcoded dark styles. This is a layout variant, not theme-dependent. No change needed.

These sections are intentionally always dark regardless of theme, so no modifications needed.

**VALIDATE**: `pnpm build && pnpm lint`

---

## TESTING STRATEGY

### No Automated Tests

This project has no test framework. Validation is build + lint + manual testing.

### Manual Testing Matrix

**Light mode (default for OS light preference users):**
| Element | Expected |
|---------|----------|
| Toggle icon | Sun icon visible |
| Background | Warm white (#fff with earthy tones) |
| Text | Dark earthy brown |
| Header | White background, visible borders |
| Cards | White background |
| Footer | Always dark (hardcoded) |
| Hero | Always dark (hardcoded) |

**Dark mode:**
| Element | Expected |
|---------|----------|
| Toggle icon | Moon icon visible |
| Background | Dark warm brown (hue 75, not cold gray) |
| Text | Warm light cream |
| Header | Dark background, subtle warm borders |
| Cards | Slightly lighter dark warm brown |
| Primary buttons | Golden/amber tone |
| Footer | Always dark (unchanged) |
| Hero | Always dark (unchanged) |

**Persistence:**
| Action | Expected |
|--------|----------|
| Set dark → reload | Still dark |
| Set light → reload | Still light |
| Clear localStorage → reload | Defaults to light |

**Flash prevention:**
| Action | Expected |
|--------|----------|
| Set dark → hard reload | No flash of white before dark theme appears |

**Toggle:**
| Current | Click → Next |
|---------|-------------|
| Light (Sun) | Dark (Moon) |
| Dark (Moon) | Light (Sun) |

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

---

## ACCEPTANCE CRITERIA

- [x] Theme toggle button visible in desktop header (between nav and CTA)
- [x] Theme toggle button visible in mobile sidebar menu
- [x] Click toggles between light ↔ dark
- [x] Icons update: Sun (light), Moon (dark)
- [x] Dark mode uses warm earthy palette (hue 75), not cold grays
- [x] Theme persists across page reloads via localStorage
- [x] No flash of wrong theme on initial load (inline script works)
- [x] Always-dark sections (Hero, Footer, CourseBanner) unaffected
- [x] `pnpm build` passes with zero errors
- [x] `pnpm lint` passes with zero errors

---

## NOTES

- **No external library needed.** `next-themes` is the standard for Next.js but adds unnecessary weight for a Vite SPA. Our `ThemeProvider` is ~40 lines and covers all requirements.
- **Two-way toggle (light/dark)** — Simple Sun/Moon toggle. System preference detection was removed to keep the UX straightforward.
- **File split for lint compliance** — The `react-refresh/only-export-components` ESLint rule requires that files exporting React components don't also export non-component values (contexts, hooks). So the context lives in `src/lib/theme-context.ts`, the provider in `src/components/ThemeProvider.tsx`, and the hook in `src/hooks/useTheme.ts`.
- **Dark palette is subjective.** The values in Task 1 are a starting point. After visual testing, specific colors may need tweaking — especially `--primary` and `--accent` which drive button/link appearances. The key principle is hue 75 throughout rather than hue 0.
- **The inline script in index.html must stay in sync with ThemeProvider's logic.** If the localStorage key or resolution logic changes, both must be updated.
- **`Section.tsx` "dark" variant** — This is an unrelated concept (a layout variant for always-dark sections). It doesn't conflict with theme dark mode because it uses hardcoded Tailwind classes, not CSS variables.
