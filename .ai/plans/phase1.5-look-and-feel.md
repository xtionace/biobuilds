# Feature: Phase 1.5 — Look & Feel (Brand Identity & Visual Polish)

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Apply the BioBuilds brand identity and visual mood across the existing site shell before building out remaining content sections. This ensures every subsequent section (Product, Why Rice Husks, About, Contact) is built on the correct visual foundation instead of retrofitting later. Covers: typography, color palette refinement, logo component, hero video background, section visual rhythm, CTA styling, and favicon/meta tags.

## User Story

As a visitor to the BioBuilds website
I want to see a polished, professional, brand-consistent design with strong visual identity
So that I immediately perceive BioBuilds as a credible, established building materials company

## Problem Statement

Phase 1 delivered a functional layout shell with placeholder styling — the hero uses a generic gradient, the logo is unstyled text, there's no custom font, section backgrounds are uniform white, CTAs use a green primary color that doesn't match the charcoal-and-gold brand identity described in the PRD, and the favicon is still the Vite default. Building content sections on this unfinished visual base would require reworking colors, spacing, and aesthetics later.

## Solution Statement

1. Install and configure Inter Variable font via `@fontsource-variable/inter` for professional typography
2. Update the CSS custom properties color palette to match the BioBuilds brand: warm gold/brown primary (for CTAs), charcoal foreground, warm neutrals
3. Create a reusable `Logo` component with the two-tone wordmark styling (charcoal "bio" + gold "builds") that's easy to swap with a real logo image later
4. Rebuild the Hero section with a looping background video (fire test footage), dark overlay, and cinematic full-viewport treatment
5. Add a `variant` prop to the Section component for alternating backgrounds (default/muted/dark) to create visual rhythm
6. Update CTA buttons to use the warm gold accent color
7. Replace the Vite favicon with a BioBuilds-branded SVG favicon, add Open Graph meta tags
8. Make `.gitignore` exclude raw media files (`.mov`, `.HEIC`, large source assets) from the repo

## Feature Metadata

**Feature Type**: Enhancement
**Estimated Complexity**: Medium
**Primary Systems Affected**: `src/index.css`, `src/sections/Hero.tsx`, `src/components/Section.tsx`, `src/components/layout/Header.tsx`, `src/components/layout/Footer.tsx`, `index.html`
**Dependencies**: `@fontsource-variable/inter` (new), `ffmpeg` (external, for video conversion — optional)

---

## CONTEXT REFERENCES

### Relevant Codebase Files — IMPORTANT: YOU MUST READ THESE FILES BEFORE IMPLEMENTING!

- `CLAUDE.md` (full file) — Why: Project conventions, code style rules, folder structure, all coding standards
- `.claude/PRD.md` (lines 200-270) — Why: Design direction, brand colors, visual style, Canva mood, shadcn config, typography
- `.claude/PRD.md` (lines 95-175) — Why: Section content strategy, section order, hero specs (video background requirement)
- `.claude/PRD.md` (lines 340-400) — Why: Implementation phases, Phase 1.5 checklist items
- `.claude/reference/react-frontend-best-practices.md` (full file) — Why: Component patterns, styling conventions
- `src/index.css` (full file) — Why: Current CSS custom properties to update; theme token structure; oklch color format
- `src/sections/Hero.tsx` (full file) — Why: Current hero implementation to rebuild with video background
- `src/components/Section.tsx` (full file) — Why: Section wrapper to extend with variant prop
- `src/components/layout/Header.tsx` (full file) — Why: Logo text in 2 places (main + Sheet), need to swap to Logo component
- `src/components/layout/Footer.tsx` (full file) — Why: Logo text to swap, verify dark footer color compat with new palette
- `src/sections/Benefits.tsx` (full file) — Why: First content section, will get muted background variant
- `src/sections/Placeholder.tsx` (full file) — Why: Placeholder sections need variant support for visual rhythm
- `src/App.tsx` (full file) — Why: Section composition, will pass variant props
- `src/components/ui/button.tsx` (full file) — Why: Button variant classes use `bg-primary` — color change cascades here
- `index.html` (full file) — Why: Favicon, meta tags, font preload, OG tags
- `package.json` (full file) — Why: Will add @fontsource-variable/inter dependency
- `vite.config.ts` (full file) — Why: Verify static asset handling (public/ directory for video)
- `.gitignore` (full file) — Why: Add media exclusion patterns

### Assets Inventory

The `src/assets/Fiber/` directory contains raw media (NOT web-optimized):

**Videos (potential hero background):**
- `fire-test.mov` (18.1 MB) — **Primary candidate**: fire resistance test footage. Needs ffmpeg conversion to MP4/WebM (target < 5 MB for web).
- `*_generated_video.mp4` + `*_generated_video(1).mp4` (2.1 MB each) — AI-generated videos, usable as temporary placeholders
- 10+ other `.mov` files (5-78 MB) — UUID-named, contents unknown
- `IMG_2288.MOV`, `IMG_2293.MOV` — iPhone videos

**Images (potential poster/background):**
- `39f3994407d53616125f138b06d65338.jpeg` (0.3 MB)
- `c3446e2519bce1006e92ac70afb478fa.jpeg` (0.1 MB)
- `d6cd67d57c6eb06016d8497d856806c9.jpeg` (0.1 MB)
- `e478e55b7b0c4b82a7bf326e9f2ff3ae.jpeg` (0.2 MB)
- 8 PNG screenshots (2-10 MB each, too large for web — need compression)
- 5 HEIC photos (1-4 MB, Apple format, not browser-compatible)

**No logo file exists.** PRD references `src/assets/biobuilds-logo.png` but it hasn't been created/provided yet.

### New Files to Create

- `src/components/Logo.tsx` — Reusable two-tone wordmark logo component (styled text with easy image swap path)
- `public/favicon.svg` — Simple SVG favicon derived from brand colors
- `public/video/hero-bg.mp4` — Web-optimized hero background video (converted from fire-test.mov or placeholder)

### Files to Modify

- `src/index.css` — Color palette update + font-family configuration
- `src/sections/Hero.tsx` — Replace gradient with video background + dark overlay
- `src/components/Section.tsx` — Add `variant` prop for alternating backgrounds
- `src/components/layout/Header.tsx` — Swap text logo for Logo component
- `src/components/layout/Footer.tsx` — Swap text logo for Logo component
- `src/sections/Benefits.tsx` — Apply muted variant for visual rhythm
- `src/sections/Placeholder.tsx` — Accept and pass variant prop
- `src/App.tsx` — Pass variant props to sections for alternating rhythm
- `index.html` — Favicon, OG meta tags
- `package.json` — (via pnpm add) `@fontsource-variable/inter`
- `.gitignore` — Add raw media patterns

### Relevant Documentation — YOU SHOULD READ THESE BEFORE IMPLEMENTING!

- [Tailwind CSS 4 — Font Family Customization](https://tailwindcss.com/docs/font-family#customizing-your-theme)
  - Section: `@theme` block `--font-sans` override
  - Why: Configure Inter as the default sans-serif via Tailwind 4's theme system
- [Fontsource — Inter Variable Installation](https://fontsource.org/fonts/inter/install)
  - Section: Variable font install + import
  - Why: Self-hosted font loading (better for Philippine mobile networks vs Google Fonts CDN)
- [MDN — HTML video element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video)
  - Section: autoplay, muted, loop, playsinline, poster attributes
  - Why: Hero background video must autoplay silently on all devices including iOS
- [Vite — Static Asset Handling](https://vitejs.dev/guide/assets.html#the-public-directory)
  - Section: `public/` directory
  - Why: Hero video goes in `public/` for direct serving without Vite bundling

### Patterns to Follow

**Component Pattern (from existing codebase):**
```tsx
// Named exports, interface for props, cn() for conditional classes
import { cn } from "@/lib/utils"

interface ComponentProps {
  children: React.ReactNode
  className?: string
  variant?: "default" | "muted" | "dark"
}

export function Component({ children, className, variant = "default" }: ComponentProps) {
  return (
    <div className={cn("base-classes", variantStyles[variant], className)}>
      {children}
    </div>
  )
}
```

**CSS Variables Pattern (from `src/index.css`):**
All colors use oklch format: `oklch(lightness chroma hue)`. Maintain this format for all palette changes.

**Import Pattern:**
All components use `@/` alias: `import { X } from "@/components/..."`. Font import goes in `src/index.css` at the top.

---

## IMPLEMENTATION PLAN

### Phase 1: Typography Setup

Install Inter Variable font and configure as the default sans-serif.

**Tasks:**
- Install `@fontsource-variable/inter`
- Import in `src/index.css` (before Tailwind import)
- Override `--font-sans` in `@theme` block

### Phase 2: Color Palette Refinement

Update CSS custom properties to match BioBuilds brand identity: warm gold/brown primary, charcoal text, warm neutrals.

**Tasks:**
- Recalculate all `:root` color tokens in oklch to align with brand
- Update `--primary` from green (hue 160) to warm gold/brown (hue ~75)
- Ensure AA contrast ratios for primary-on-white (use darker gold)
- Adjust `--secondary`, `--accent`, `--muted` for warm neutral palette
- Verify `.dark` theme tokens are coherent (dark mode not actively used but should be consistent)

### Phase 3: Logo Component

Create a reusable Logo component replacing inline text logos.

**Tasks:**
- Create `src/components/Logo.tsx` with two-tone styled text
- Replace logo text in Header (2 locations: desktop + Sheet)
- Replace logo text in Footer

### Phase 4: Hero Video Background

Rebuild the Hero section with looping fire-test video, dark overlay, and cinematic feel.

**Tasks:**
- Prepare video asset: convert `fire-test.mov` → `public/video/hero-bg.mp4` (ffmpeg if available, else use existing mp4 placeholder)
- Extract a poster frame image for video fallback
- Rebuild Hero.tsx with `<video>` element (autoplay, muted, loop, playsinline)
- Add dark overlay with `bg-black/60` for text legibility
- Maintain full-viewport height with centered content
- Ensure mobile compatibility (iOS requires playsinline + muted for autoplay)

### Phase 5: Section Visual Rhythm

Add variant system to Section component for alternating backgrounds.

**Tasks:**
- Extend Section component with `variant` prop: `"default" | "muted" | "dark"`
- Define background + text color classes per variant
- Apply variants to sections in App.tsx for visual rhythm:
  - Hero: custom (dark video, standalone)
  - Benefits: `"default"` (white)
  - Product: `"muted"` (light warm neutral)
  - Why Rice Husks: `"default"` (white)
  - About: `"dark"` (charcoal)
  - Contact: `"default"` (white)

### Phase 6: CTA & Button Polish

CTAs automatically inherit new gold primary. Verify and refine.

**Tasks:**
- Verify primary Button renders correctly with new gold color
- Test outline variant on dark hero background
- Ensure hover/focus states are smooth and polished

### Phase 7: Favicon & Meta Tags

Replace Vite favicon, add OG tags for social sharing.

**Tasks:**
- Create `public/favicon.svg` with brand colors
- Update `index.html` with favicon link, OG tags
- Remove default `public/vite.svg`

### Phase 8: Housekeeping

Clean up assets and gitignore.

**Tasks:**
- Add raw media exclusion patterns to `.gitignore`
- Verify build succeeds with `pnpm build`
- Verify lint passes with `pnpm lint`

---

## STEP-BY-STEP TASKS

IMPORTANT: Execute every task in order, top to bottom. Each task is atomic and independently testable.

---

### 1. UPDATE `package.json` — Install Inter Variable font

- **IMPLEMENT**: Run `pnpm add @fontsource-variable/inter`
- **VALIDATE**: `pnpm list @fontsource-variable/inter` shows installed version

---

### 2. UPDATE `src/index.css` — Import Inter font and override font-sans

- **IMPLEMENT**: Add `import '@fontsource-variable/inter';` import. In Tailwind CSS 4, CSS imports are used. Add `@import "@fontsource-variable/inter";` BEFORE the `@import "tailwindcss"` line (browser requires @import statements before all other rules). Then override the font-sans theme variable in the existing `@theme inline` block:
  ```css
  --font-sans: 'Inter Variable', ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji';
  ```
- **PATTERN**: Tailwind CSS 4 font override via `@theme` block — see https://tailwindcss.com/docs/font-family#customizing-your-theme
- **GOTCHA**: The `@import` for fontsource MUST come before `@import "tailwindcss"` because CSS spec requires `@import` statements to precede all other rules, and the Tailwind import is inlined as regular CSS rules.
- **VALIDATE**: `pnpm build` succeeds. Run dev server and confirm Inter renders in browser (check DevTools computed font-family).

---

### 3. UPDATE `src/index.css` — Refine color palette to match brand identity

- **IMPLEMENT**: Update the `:root` block CSS custom properties. Replace the current green-based primary with warm gold/brown brand colors. Use oklch format throughout (matching existing pattern).

  **Target `:root` values to change:**
  ```css
  :root {
    /* Keep: --radius, --background, --foreground (near-black is good) */
    --foreground: oklch(0.20 0.005 75);          /* warm near-black (was neutral 0.145) */
    --card-foreground: oklch(0.20 0.005 75);     /* match foreground */
    --popover-foreground: oklch(0.20 0.005 75);  /* match foreground */

    /* Primary: warm gold/brown — the main CTA / action color */
    --primary: oklch(0.50 0.12 75);              /* dark gold/brown (was green 0.35/160) — passes AA on white */
    --primary-foreground: oklch(0.98 0 0);       /* white text on gold (unchanged) */

    /* Secondary: light warm cream */
    --secondary: oklch(0.94 0.015 80);           /* warm cream (was 0.92/80 — slightly lighter) */
    --secondary-foreground: oklch(0.25 0.02 80); /* dark on cream (unchanged) */

    /* Muted: warm light gray for backgrounds */
    --muted: oklch(0.96 0.008 75);               /* warm gray (was neutral 0.97) */
    --muted-foreground: oklch(0.50 0.01 75);     /* warm mid-gray (was neutral 0.556) */

    /* Accent: lighter warm gold for decorative/hover */
    --accent: oklch(0.85 0.10 75);               /* light gold (was 0.80/75 — slightly lighter) */
    --accent-foreground: oklch(0.25 0.04 75);    /* dark on gold (unchanged) */

    /* Border/Input: warm tinted */
    --border: oklch(0.91 0.01 75);               /* warm border (was neutral 0.922) */
    --input: oklch(0.91 0.01 75);                /* match border */
    --ring: oklch(0.60 0.10 75);                 /* gold ring for focus (was neutral 0.708) */
  }
  ```

  The `.dark` block can remain largely as-is since dark mode is not actively used in MVP. Optionally warm-tint the dark mode tokens similarly, but this is low priority.

- **PATTERN**: All color values use `oklch(L C H)` format per existing codebase convention
- **GOTCHA**: The `--primary` value `oklch(0.50 0.12 75)` == approximately #876525 which gives ~5:1 contrast ratio with white foreground — passes WCAG AA. Do NOT use the raw brand gold #9E7A38 (oklch 0.58 0.11 78) as primary — it only gets ~3.5:1 contrast on white, failing AA.
- **GOTCHA**: Don't touch the `@theme inline` block — it just maps CSS vars to Tailwind. Only change the values in `:root`.
- **VALIDATE**: `pnpm build` succeeds. Buttons should render as warm gold instead of green.

---

### 4. CREATE `src/components/Logo.tsx` — Reusable brand logo component

- **IMPLEMENT**: Create a Logo component with two size variants (header and footer). Uses styled text matching the brand description: "bio" in dark charcoal, "builds" in the brand gold, with optional tagline. Designed for easy future swap to an `<img>` element.

  ```tsx
  import { cn } from "@/lib/utils"

  interface LogoProps {
    className?: string
    showTagline?: boolean
  }

  export function Logo({ className, showTagline = false }: LogoProps) {
    return (
      <div className={cn("flex flex-col", className)}>
        <span className="text-xl font-bold tracking-tight">
          <span className="text-foreground">bio</span>
          <span className="text-primary">builds</span>
        </span>
        {showTagline && (
          <span className="text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
            natural home building systems
          </span>
        )}
      </div>
    )
  }
  ```

- **PATTERN**: Named export, interface props, `cn()` for className merge — mirrors `Section.tsx` pattern
- **GOTCHA**: Logo text casing: PRD says logo has lowercase "bio" and "builds" in the two-tone wordmark. The current code uses "Bio" + "Builds" (capitalized). Follow the brand asset description: lowercase.
- **GOTCHA**: The `text-primary` class now resolves to warm gold (after Task 3), and `text-foreground` is near-black charcoal — matching the PRD brand description.
- **VALIDATE**: No lint errors: `pnpm lint`. Component renders correctly when imported.

---

### 5. UPDATE `src/components/layout/Header.tsx` — Swap text logo for Logo component

- **IMPLEMENT**: Replace the two inline logo texts (desktop header + mobile Sheet title) with the `<Logo />` component.
  - Desktop: Replace `<a href="#hero" className="text-xl font-bold tracking-tight"><span className="text-primary">Bio</span>Builds</a>` with `<a href="#hero"><Logo /></a>`
  - Mobile Sheet: Replace `<SheetTitle className="text-left text-xl font-bold tracking-tight"><span className="text-primary">Bio</span>Builds</SheetTitle>` with `<SheetTitle className="text-left"><Logo /></SheetTitle>`
- **IMPORTS**: Add `import { Logo } from "@/components/Logo"`
- **GOTCHA**: Keep the `<a href="#hero">` wrapper around the desktop logo for navigation. The Logo component renders a `<div>` with `<span>` children — this is valid inside `<a>`.
- **VALIDATE**: `pnpm lint` passes. Logo renders correctly in both desktop nav and mobile sheet.

---

### 6. UPDATE `src/components/layout/Footer.tsx` — Swap text logo for Logo component

- **IMPLEMENT**: Replace the footer brand logo text `<p className="text-xl font-bold tracking-tight"><span className="text-primary">Bio</span>Builds</p>` with `<Logo showTagline />`
- **IMPORTS**: Add `import { Logo } from "@/components/Logo"`
- **GOTCHA**: The footer has `bg-neutral-900 text-neutral-200` — the Logo's `text-foreground` (charcoal) will be invisible on dark background. Override with a className: `<Logo showTagline className="[&_span]:text-neutral-200 [&_.text-primary]:text-primary" />` — OR better: add a `variant` prop to Logo (`"light" | "dark"`) that swaps text colors. **Recommended approach**: add an `inverted` boolean prop to Logo that uses `text-white` / `text-primary` for dark backgrounds.
- **VALIDATE**: `pnpm lint` passes. Footer logo visible on dark background.

---

### 7. PREPARE hero video asset

- **IMPLEMENT**: The hero needs a web-optimized video in `public/video/`. Steps:
  1. Create `public/video/` directory
  2. Check if `ffmpeg` is available: `ffmpeg -version`
  3. **If ffmpeg available**: Convert fire-test.mov to optimized MP4:
     ```bash
     ffmpeg -i "src/assets/Fiber/fire-test.mov" -vcodec libx264 -crf 28 -preset slow -vf "scale=1920:-2" -an -movflags +faststart -t 15 "public/video/hero-bg.mp4"
     ```
     Flags: H.264 codec, CRF 28 (quality/size balance), no audio (`-an`), web-optimized (`+faststart`), 1080p width, first 15 seconds max.
  4. **If ffmpeg NOT available**: Copy one of the existing small mp4 files as temporary placeholder:
     ```bash
     cp "src/assets/Fiber/_users_9de97de6-2a32-4dbe-997c-efdf324efa75_generated_875506d4-bd55-45a0-9329-4caae8b3392a_generated_video.mp4" "public/video/hero-bg.mp4"
     ```
  5. Also extract/copy a poster frame (use one of the JPEGs from Fiber/):
     ```bash
     cp "src/assets/Fiber/39f3994407d53616125f138b06d65338.jpeg" "public/video/hero-poster.jpg"
     ```
     **If ffmpeg available**, extract a frame instead:
     ```bash
     ffmpeg -i "public/video/hero-bg.mp4" -vframes 1 -q:v 2 "public/video/hero-poster.jpg"
     ```
- **GOTCHA**: Files in `public/` are served as-is at the root URL. So `public/video/hero-bg.mp4` → accessible at `/video/hero-bg.mp4`.
- **GOTCHA**: Target video size should be under 5 MB for Philippine mobile networks. If the converted file is too large, increase CRF (e.g., 32) or reduce resolution.
- **GOTCHA**: `.mov` files do NOT play in Chrome/Firefox — only Safari. MP4 (H.264) is universally supported. WebM is a nice-to-have fallback but not strictly necessary.
- **VALIDATE**: File exists at `public/video/hero-bg.mp4`. File size is reasonable (< 5 MB ideal, < 10 MB acceptable).

---

### 8. UPDATE `src/sections/Hero.tsx` — Video background with dark overlay

- **IMPLEMENT**: Rebuild the Hero section to use a `<video>` background with dark overlay. Keep the same content structure (Badge, h1, p, CTAs) but replace the gradient background.

  ```tsx
  import { Button } from "@/components/ui/button"
  import { Badge } from "@/components/ui/badge"

  export function Hero() {
    return (
      <section
        id="hero"
        className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden bg-neutral-900 text-white"
      >
        {/* Background Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/video/hero-poster.jpg"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/video/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center md:px-8">
          <Badge
            variant="secondary"
            className="mb-6 bg-white/10 text-white hover:bg-white/20"
          >
            Sustainable · Affordable · Philippine-Made
          </Badge>

          <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            Sustainable Building Blocks Made from Philippine Rice Husks
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-300 md:text-xl">
            BioBuilds produces eco-friendly ricecrete blocks — turning abundant
            agricultural waste into high-performance, affordable building materials
            for the Philippine construction industry.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" asChild>
              <a href="#contact">Contact Us</a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="border-white/30 text-white hover:bg-white/10 hover:text-white"
            >
              <a href="#benefits">Learn More</a>
            </Button>
          </div>
        </div>
      </section>
    )
  }
  ```

- **PATTERN**: Mirrors existing Hero.tsx structure but adds video layer + overlay
- **GOTCHA**: `playsInline` (camelCase in JSX) is REQUIRED for iOS autoplay — without it, iOS opens fullscreen video player instead of inline background
- **GOTCHA**: `muted` is REQUIRED for autoplay on all modern browsers — browsers block autoplay with audio
- **GOTCHA**: The `poster` attribute provides a fallback for slow connections and browsers that don't autoplay — critical for Philippine mobile users
- **GOTCHA**: `overflow-hidden` on the section prevents video from overflowing on some mobile browsers
- **GOTCHA**: `bg-neutral-900` as fallback background color — shows before video loads (matches dark overlay aesthetic)
- **GOTCHA**: Content needs `relative z-10` to sit above the absolute-positioned video and overlay
- **VALIDATE**: `pnpm build` succeeds. Video autoplays on desktop browsers. Poster image shows as fallback.

---

### 9. UPDATE `src/components/Section.tsx` — Add variant prop for background rhythm

- **IMPLEMENT**: Extend the Section component with a `variant` prop that controls background and text colors:

  ```tsx
  import { cn } from "@/lib/utils"

  type SectionVariant = "default" | "muted" | "dark"

  interface SectionProps {
    id?: string
    children: React.ReactNode
    className?: string
    variant?: SectionVariant
  }

  const variantStyles: Record<SectionVariant, string> = {
    default: "bg-background text-foreground",
    muted: "bg-muted text-foreground",
    dark: "bg-neutral-900 text-neutral-100",
  }

  export function Section({ id, children, className, variant = "default" }: SectionProps) {
    return (
      <section
        id={id}
        className={cn(
          "scroll-mt-16 py-16 px-4 md:px-8 lg:px-16",
          variantStyles[variant],
          className,
        )}
      >
        <div className="mx-auto max-w-6xl">{children}</div>
      </section>
    )
  }
  ```

- **PATTERN**: Extends existing Section component — same export, same interface shape, just adds `variant`
- **GOTCHA**: `SectionVariant` type should be exported if Placeholder.tsx needs it
- **GOTCHA**: The `dark` variant uses hardcoded `bg-neutral-900 text-neutral-100` instead of CSS variables because it's always dark regardless of color mode — mirrors Footer styling
- **VALIDATE**: `pnpm lint` passes. Existing `<Section>` usages (no variant) default to `"default"` — backwards compatible.

---

### 10. UPDATE `src/sections/Placeholder.tsx` — Accept variant prop

- **IMPLEMENT**: Pass the `variant` prop through to Section:

  ```tsx
  import { Section } from "@/components/Section"

  interface PlaceholderSectionProps {
    id: string
    title: string
    variant?: "default" | "muted" | "dark"
  }

  export function PlaceholderSection({ id, title, variant }: PlaceholderSectionProps) {
    return (
      <Section id={id} variant={variant} className="flex min-h-[50vh] items-center">
        <div className="w-full text-center">
          <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
          <p className="mt-4 text-muted-foreground">
            This section is coming soon.
          </p>
        </div>
      </Section>
    )
  }
  ```

- **GOTCHA**: On `"dark"` variant, `text-muted-foreground` resolves to the `:root` value (warm gray) which may be hard to read on dark background. The placeholder "coming soon" text will be replaced by real content in Phase 2 anyway, so this is acceptable. If needed, add conditional: `className={cn("mt-4", variant === "dark" ? "text-neutral-400" : "text-muted-foreground")}`.
- **VALIDATE**: `pnpm lint` passes.

---

### 11. UPDATE `src/App.tsx` — Apply section visual rhythm

- **IMPLEMENT**: Pass `variant` props to create alternating section backgrounds:

  ```tsx
  import { Header } from "@/components/layout/Header"
  import { Footer } from "@/components/layout/Footer"
  import { Hero } from "@/sections/Hero"
  import { Benefits } from "@/sections/Benefits"
  import { PlaceholderSection } from "@/sections/Placeholder"

  export function App() {
    return (
      <>
        <Header />
        <main>
          <Hero />
          <Benefits />
          <PlaceholderSection id="product" title="The Product" variant="muted" />
          <PlaceholderSection id="why-rice" title="Why Rice Husks?" />
          <PlaceholderSection id="about" title="About BioBuilds" variant="dark" />
          <PlaceholderSection id="contact" title="Contact Us" />
        </main>
        <Footer />
      </>
    )
  }

  export default App
  ```

  Visual rhythm: Hero(dark video) → Benefits(white) → Product(muted) → Why Rice(white) → About(dark) → Contact(white) → Footer(dark)

- **VALIDATE**: `pnpm build` succeeds. Sections have visually distinct backgrounds.

---

### 12. CREATE `public/favicon.svg` — Brand-colored SVG favicon

- **IMPLEMENT**: Create a simple SVG favicon using brand initials "B" in gold on a charcoal rounded-rect background:

  ```svg
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
    <rect width="32" height="32" rx="6" fill="#3C3C3C"/>
    <text x="16" y="23" font-family="system-ui,sans-serif" font-size="20" font-weight="700" fill="#9E7A38" text-anchor="middle">B</text>
  </svg>
  ```

- **VALIDATE**: File exists at `public/favicon.svg`. Renders correctly when opened in browser.

---

### 13. UPDATE `index.html` — Favicon and Open Graph meta tags

- **IMPLEMENT**: Replace Vite favicon with BioBuilds favicon. Add Open Graph meta tags for social sharing.

  Replace:
  ```html
  <link rel="icon" type="image/svg+xml" href="/vite.svg" />
  ```

  With:
  ```html
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  ```

  Add after the `<meta name="description">` tag:
  ```html
  <meta property="og:title" content="BioBuilds — Sustainable Eco Blocks from Philippine Rice Husks" />
  <meta property="og:description" content="BioBuilds produces sustainable, affordable building blocks made from Philippine rice husks and lime. Eco-friendly alternative to traditional concrete hollow blocks." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://biobuildsystems.com" />
  <meta property="og:locale" content="en_PH" />
  <meta name="theme-color" content="#3C3C3C" />
  ```

- **GOTCHA**: No OG image yet — will add when real product photos are available. The og:image tag is optional but recommended for future.
- **VALIDATE**: `pnpm build` succeeds. Browser tab shows new favicon.

---

### 14. DELETE `public/vite.svg` — Remove default Vite favicon

- **IMPLEMENT**: Delete `public/vite.svg` (no longer referenced after Task 13)
- **VALIDATE**: `pnpm build` succeeds. No broken references.

---

### 15. UPDATE `.gitignore` — Exclude raw media files

- **IMPLEMENT**: Add the following patterns to `.gitignore` to keep large raw media out of git:

  ```gitignore
  # Raw media files (keep only optimized web assets)
  *.mov
  *.MOV
  *.HEIC
  *.heic
  src/assets/Fiber/
  ```

  Note: Web-ready files in `public/video/` will still be tracked (they are optimized for web).

- **GOTCHA**: The `src/assets/Fiber/` directory contains 300+ MB of raw media. Ignoring the whole directory is appropriate since web-ready assets should go in `public/` or be individually placed in `src/assets/` with descriptive names.
- **VALIDATE**: `git status` should show the gitignore change and the Fiber directory as no longer tracked (if it was previously staged).

---

### 16. VALIDATE — Full build and lint check

- **IMPLEMENT**: Run full validation suite
- **VALIDATE**:
  ```bash
  pnpm lint        # Zero errors
  pnpm build       # Successful build
  ```
- **VALIDATE**: Start dev server (`pnpm dev`) and manually verify:
  - [ ] Inter font loads (check browser DevTools → Computed → font-family)
  - [ ] Header and Footer show styled logo text (charcoal "bio" + gold "builds")
  - [ ] Hero section has video background (or poster image fallback) with dark overlay
  - [ ] Primary CTAs are warm gold (not green)
  - [ ] Benefits section on white background
  - [ ] Product placeholder on muted (warm gray) background
  - [ ] About placeholder on dark background with light text
  - [ ] Favicon is "B" on charcoal (not Vite logo)
  - [ ] Mobile responsive on narrow viewport

---

## TESTING STRATEGY

This is a static marketing site with no test framework configured. Testing is manual + build validation.

### Build Validation
- `pnpm lint` — ESLint with react-hooks + react-refresh plugins
- `pnpm build` — `tsc -b && vite build` — TypeScript type checking + production bundle

### Visual Regression (Manual)
- Compare before/after screenshots at mobile (375px), tablet (768px), desktop (1280px) widths
- Verify color contrast meets WCAG AA (primary gold text on white: target > 4.5:1)
- Verify video plays on Chrome, Firefox, Safari (if available), and iOS Safari (via responsive mode)

### Edge Cases
- Video fails to load → poster image should display, dark overlay still visible
- Video doesn't autoplay (some mobile browsers) → poster image should display
- Slow connection → bg-neutral-900 fallback visible until poster/video loads
- Font fails to load → system-ui fallback renders correctly (no layout shift)

---

## VALIDATION COMMANDS

### Level 1: Syntax & Style
```bash
pnpm lint
```

### Level 2: Type Check & Build
```bash
pnpm build
```

### Level 3: Manual Validation
```bash
pnpm dev
# Open http://localhost:5173 in browser
# Check all items in Task 16 checklist
```

---

## ACCEPTANCE CRITERIA

- [x] Inter Variable font installed and renders as default sans-serif
- [ ] Color palette uses warm gold/brown primary (not green) matching BioBuilds brand
- [ ] Logo component renders two-tone wordmark in Header (desktop + mobile) and Footer
- [ ] Hero section has video background with dark overlay (or graceful fallback to poster image)
- [ ] Section backgrounds alternate: white → muted → white → dark → white for visual rhythm
- [ ] Primary CTA buttons render in warm gold with AA-compliant contrast
- [ ] Favicon shows "B" brand mark (not Vite logo)
- [ ] Open Graph meta tags present in `<head>`
- [ ] `pnpm lint` passes with zero errors
- [ ] `pnpm build` succeeds
- [ ] Site is responsive and readable at mobile, tablet, and desktop widths
- [ ] Raw media files excluded from git via `.gitignore`

---

## COMPLETION CHECKLIST

- [ ] All 16 tasks completed in order
- [ ] Each task validation passed
- [ ] `pnpm lint` — zero errors
- [ ] `pnpm build` — successful
- [ ] Manual visual check at 3 viewport widths
- [ ] Favicon updated in browser tab
- [ ] Video plays (or poster fallback) in hero section
- [ ] No green primary color remaining anywhere on site

---

## NOTES

### Design Decisions

1. **Primary = gold (not charcoal)**: In shadcn convention, `--primary` is the interactive/CTA color. The PRD says gold is for CTAs, so primary = gold. Charcoal is the natural foreground/text color. This gives us gold buttons without custom overrides.

2. **Darker gold for accessibility**: Raw brand gold #9E7A38 (oklch 0.58) only gets ~3.5:1 contrast on white — fails WCAG AA. Using oklch(0.50 0.12 75) ≈ #876525 gives ~5:1 — passes AA. The visual difference is subtle (slightly deeper gold) and looks more professional.

3. **Logo as styled text (not image)**: No logo image file exists in the project. The PRD references `src/assets/biobuilds-logo.png` but it hasn't been provided. A styled text component matches the brand description (two-tone wordmark) and can easily be swapped to `<img>` later. This avoids blocking on an asset.

4. **Video in `public/` not `src/assets/`**: Vite bundles everything in `src/assets/` into the JS bundle with content hashing. Videos should be served as-is from `public/` for streaming — they're too large for bundling and don't benefit from hashing.

5. **Section variant system**: Using a simple string union (`"default" | "muted" | "dark"`) mapped to Tailwind classes. Keeps it simple — no need for a full theme context. The dark variant uses hardcoded neutral-900/100 instead of CSS variables to ensure consistent dark appearance regardless of color mode.

6. **Font: Fontsource over Google Fonts CDN**: Self-hosted font (bundled by Vite) is more reliable for Philippine mobile users who may have spotty connections to Google's CDN. The `@fontsource-variable/inter` package is ~100KB (variable weight) — one-time cost, cached after first load.

### Risks

- **No real logo asset**: Text-based logo looks professional but is less distinctive than a real graphic. The PRD's logo is described with a "geometric frame motif (overlapping rectangles)" that can't be replicated in text. This should be flagged to the stakeholder as a gap.
- **fire-test.mov conversion**: If ffmpeg isn't available on the dev machine, the hero video will use an AI-generated placeholder that may not match the intended "fire resistance test" content. The real video conversion should be done as soon as ffmpeg is available.
- **Video file size**: Even compressed, a 15-second MP4 may be 3-5 MB — significant for Philippine mobile. Consider reducing to 8-10 seconds, lower resolution (720p), or higher CRF if file size is a concern.
