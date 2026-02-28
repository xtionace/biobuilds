# Feature: Phase 1.5 — Look & Feel Polish + Wire Up Optimized Assets

The following plan should be complete, but its important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils types and models. Import from the right files etc.

## Feature Description

Apply the BioBuilds brand identity across the site: swap the hero video to the optimized fire-test-demo asset, gold-style CTA buttons, consistent section rhythm with alternating variants, and wire up the optimized WebP/MP4 assets so they're actually used. This brings the site from "scaffolded skeleton" to "polished look & feel" — completing PRD Phase 1.5 and preparing the ground for Phase 2 content sections.

## User Story

As a **visitor to the BioBuilds website**
I want to **see a professional, polished marketing site with dramatic fire-test hero video, branded colors, and consistent visual rhythm**
So that **BioBuilds is perceived as a credible, innovative building materials company**

## Problem Statement

The site scaffolding is complete (Phase 1) but:
1. The hero video (`/video/hero-bg.mp4`) is a placeholder — the PRD calls for the **fire test demo** as the hero background
2. Optimized assets (31 WebP images, 14 MP4 videos, VideoCard component) exist but are **not used anywhere**
3. CTA buttons use default shadcn styling — PRD specifies gold/primary branded CTAs
4. The `public/video/` (singular) and `public/videos/` (plural) directories are inconsistent
5. Section rhythm (alternating light/muted/dark backgrounds) needs fine-tuning
6. No favicon or meta tags for social sharing

## Solution Statement

1. Consolidate video directories → single `public/videos/`
2. Update Hero to use `fire-test-demo.mp4` from the optimized pipeline with proper poster frame
3. Apply gold CTA styling globally (primary color is already configured as warm gold in CSS)
4. Verify section variant rhythm matches PRD design intent
5. Add a "Media Showcase" area using `VideoCard` to surface the video clips
6. Add favicon and basic OG meta tags
7. Clean up unused hero-bg.mp4 placeholder

## Feature Metadata

**Feature Type**: Enhancement
**Estimated Complexity**: Medium
**Primary Systems Affected**: Hero section, CTA buttons, asset pipeline, meta/head, Section variants
**Dependencies**: None — all assets and components already exist

---

## CONTEXT REFERENCES

### Relevant Codebase Files IMPORTANT: YOU MUST READ THESE FILES BEFORE IMPLEMENTING!

- `src/sections/Hero.tsx` (all 59 lines) - Why: Must update video src/poster paths, CTA button styling
- `src/sections/Benefits.tsx` (all 98 lines) - Why: Has CTA button to update, uses Section wrapper pattern
- `src/sections/Placeholder.tsx` (all 33 lines) - Why: Template for new sections, uses Section + variant pattern
- `src/components/Section.tsx` (all 34 lines) - Why: SectionVariant type and wrapper — verify spacing/rhythm
- `src/components/ui/video-card.tsx` (all 115 lines) - Why: Unused component to wire into a showcase section
- `src/components/ui/button.tsx` (all lines) - Why: Button variants — may need a "gold" or "brand" variant
- `src/assets/index.ts` (all 67 lines) - Why: Asset barrel exports — import from here, not direct paths
- `src/App.tsx` (all 22 lines) - Why: Section assembly order and variant assignments
- `src/index.css` (all 123 lines) - Why: Brand color tokens (--primary is already gold oklch)
- `src/components/layout/Header.tsx` (all 90 lines) - Why: CTA button in header to match new gold style
- `src/components/layout/Footer.tsx` (all 92 lines) - Why: May need updating if section rhythm changes affect adjacency
- `index.html` (all lines) - Why: Add favicon, OG meta tags, page title
- `.claude/PRD.md` (§7 Design Direction, §11 Phase 1.5 checklist) - Why: Acceptance criteria source

### New Files to Create

- `src/sections/MediaShowcase.tsx` - Grid of VideoCards showing product/construction clips
- `public/favicon.ico` OR `public/favicon.svg` - Brand favicon (generated from logo colors)

### Files to Delete

- `public/video/hero-bg.mp4` - Replaced by `public/videos/fire-test-demo.mp4`
- `public/video/hero-poster.jpg` - Replaced by `src/assets/images/fire-test-demo-poster.webp`
- `public/video/` directory - Consolidated into `public/videos/`

### Relevant Documentation YOU SHOULD READ THESE BEFORE IMPLEMENTING!

- [shadcn/ui Button docs](https://ui.shadcn.com/docs/components/button)
  - Specific section: Variants
  - Why: Understanding default/destructive/outline/secondary/ghost/link variants before adding brand styling
- [Vite Static Asset Handling](https://vite.dev/guide/assets.html)
  - Specific section: The `public` Directory
  - Why: Understanding how `public/videos/` files are served (no hash, direct URL path)
- [Open Graph Protocol](https://ogp.me/)
  - Why: Minimal OG meta tags for social sharing

### Patterns to Follow

**Component Pattern — Sections:**
```tsx
// Every section is a named export function in src/sections/
// Uses <Section> wrapper with id and variant props
// Example from Benefits.tsx:
export function Benefits() {
  return (
    <Section id="benefits" variant="default">
      {/* content */}
    </Section>
  )
}
```

**Asset Import Pattern:**
```tsx
// Images: import from barrel file (Vite hashes them)
import { fireTestPoster, photo01 } from "@/assets";

// Videos: use URL path string (served from public/)
import { videos } from "@/assets";
// videos.fireTestDemo === "/videos/fire-test-demo.mp4"
```

**Button CTA Pattern (current):**
```tsx
<Button size="lg" asChild>
  <a href="#contact">Contact Us</a>
</Button>
```

**Naming Conventions:**
- Components: PascalCase named exports
- Section files: PascalCase in `src/sections/`
- CSS: Tailwind utilities only, mobile-first (`base → sm: → md: → lg:`)
- `cn()` for conditional class merging

**Section Variant Rhythm:**
- PRD design: alternating backgrounds to create visual sections
- Current App.tsx: default → default → muted → default → dark → default
- Pattern: vary backgrounds so adjacent sections never share the same bg

---

## IMPLEMENTATION PLAN

### Phase 1: Foundation — Consolidate Assets & Clean Up

**Tasks:**
- Move `public/video/hero-poster.jpg` content is now replaced by poster in images dir
- Delete `public/video/` directory entirely (hero-bg.mp4 is a placeholder)
- Verify `public/videos/fire-test-demo.mp4` and `src/assets/images/fire-test-demo-poster.webp` exist

### Phase 2: Core Implementation — Hero, CTAs, Section Rhythm

**Tasks:**
- Update Hero.tsx to use `/videos/fire-test-demo.mp4` and import poster from assets barrel
- Style CTA buttons with the primary (gold) color — the CSS already defines `--primary` as warm gold, so `variant="default"` should already render gold. Verify and adjust if needed.
- Audit section variant rhythm in App.tsx for visual alternation
- Update header CTA button to match

### Phase 3: Integration — Media Showcase Section

**Tasks:**
- Create `MediaShowcase.tsx` using `VideoCard` component + grid layout
- Pick 3-4 best video clips to feature (fire-test-demo, plus 2-3 clips with smaller file sizes)
- Add to App.tsx in correct position (after Product placeholder, before About)
- Import poster images from asset barrel

### Phase 4: Polish — Meta, Favicon, Final QA

**Tasks:**
- Update `index.html` with proper `<title>`, OG meta tags, and favicon
- Generate simple favicon (can be an SVG with brand colors)
- Verify `pnpm build` succeeds
- Verify no lint errors
- Visual check of section rhythm and CTA styling

---

## STEP-BY-STEP TASKS

IMPORTANT: Execute every task in order, top to bottom. Each task is atomic and independently testable.

### 1. REMOVE `public/video/` directory

- **IMPLEMENT**: Delete `public/video/hero-bg.mp4` and `public/video/hero-poster.jpg` and the `public/video/` folder
- **GOTCHA**: This is the SINGULAR `/video/` dir — do NOT delete `public/videos/` (PLURAL) which has the optimized clips
- **VALIDATE**: `if (Test-Path "public/video") { Write-Host "FAIL: public/video still exists" } else { Write-Host "OK" }`

### 2. UPDATE `src/sections/Hero.tsx` — swap video source

- **IMPLEMENT**: 
  - Change video `src` from `/video/hero-bg.mp4` to `/videos/fire-test-demo.mp4`
  - Import `fireTestPoster` from `@/assets` and use it as the `poster` attribute
  - Remove the old `/video/hero-poster.jpg` reference
- **PATTERN**: `src/assets/index.ts` exports `fireTestPoster` as a WebP image
- **IMPORTS**: `import { fireTestPoster } from "@/assets"`
- **GOTCHA**: The poster is a Vite-processed import (hashed URL), not a `public/` path — use the import, not a string literal
- **VALIDATE**: `pnpm build` — should compile with no errors; the old `/video/` paths should not appear in output

### 3. UPDATE `src/sections/Hero.tsx` — style CTA buttons gold

- **IMPLEMENT**: 
  - The primary CTA ("Contact Us") should use `variant="default"` which renders with the primary color (already gold in the CSS theme)
  - The secondary CTA ("Learn More") should use `variant="outline"` for visual hierarchy
  - Add `size="lg"` to both for prominence
  - Ensure the primary CTA has a slight hover effect — Tailwind's default transition should handle this
- **PATTERN**: Check current button variants in `src/components/ui/button.tsx` — the `default` variant uses `bg-primary text-primary-foreground` which maps to the gold color
- **GOTCHA**: If buttons don't look gold, the issue is in `index.css` color tokens, not the button component. Check `--primary` value.
- **VALIDATE**: `pnpm dev` — visually inspect hero buttons are gold/warm

### 4. UPDATE `src/components/layout/Header.tsx` — match CTA style

- **IMPLEMENT**: Ensure the header "Contact Us" CTA button uses the same `variant="default"` + `size="sm"` pattern for brand consistency
- **PATTERN**: Mirror the Hero CTA styling approach
- **VALIDATE**: `pnpm lint`

### 5. UPDATE `src/App.tsx` — verify section variant rhythm

- **IMPLEMENT**: Review and adjust the `variant` props on PlaceholderSections to create clear visual alternation:
  ```
  Hero (full-bleed dark with video overlay)
  Benefits → variant="default" (light bg)
  Product → variant="muted" (slightly different bg) ← already set
  MediaShowcase → variant="default" (light bg) — NEW, will add in task 7
  WhyRice → variant="muted"  
  About → variant="dark"
  Contact → variant="default"
  ```
- **GOTCHA**: Adjacent sections must NOT share the same variant — creates a visual "wall" effect
- **VALIDATE**: `pnpm build`

### 6. CREATE `src/sections/MediaShowcase.tsx`

- **IMPLEMENT**: 
  - New section with `<Section id="media" variant="default">`
  - Title: "See It In Action" with descriptive subtitle
  - Grid of 4 `<VideoCard>` components (responsive: 1-col mobile, 2-col md, 4-col lg)
  - Feature these clips (smallest file sizes for best UX):
    1. `fire-test-demo` (9 MB) — fire resistance test — `aspectRatio="video"`
    2. `clip-11` (1.4 MB) — short clip — `aspectRatio="video"`
    3. `clip-08` (3.5 MB) — medium clip — `aspectRatio="video"`
    4. `clip-10` (4 MB) — medium clip — `aspectRatio="video"`
  - Import poster images from `@/assets` barrel: `fireTestPoster`, `clip11Poster`, `clip08Poster`, `clip10Poster`
  - Import video URLs from `@/assets` barrel: `videos.fireTestDemo`, `videos.clip11`, `videos.clip08`, `videos.clip10`
  - Add captions: generic descriptions for now ("Fire Resistance Test", "Construction Progress", "Product Demo", "Building Process")
- **PATTERN**: Mirror Benefits.tsx structure: Section wrapper → heading → grid → cards
- **IMPORTS**: 
  ```tsx
  import { Section } from "@/components/Section"
  import { VideoCard } from "@/components/ui/video-card"
  import { fireTestPoster, clip11Poster, clip08Poster, clip10Poster, videos } from "@/assets"
  ```
- **GOTCHA**: Videos are URL strings from `videos.*`, NOT imports. Posters ARE imports.
- **VALIDATE**: `pnpm lint && pnpm build`

### 7. UPDATE `src/App.tsx` — add MediaShowcase section

- **IMPLEMENT**: 
  - Import `MediaShowcase` from `@/sections/MediaShowcase`
  - Insert `<MediaShowcase />` between the Product placeholder and the WhyRice placeholder
  - Adjust WhyRice variant to `"muted"` if not already (to maintain alternation after the new section)
- **IMPORTS**: `import { MediaShowcase } from "@/sections/MediaShowcase"`
- **VALIDATE**: `pnpm build`

### 8. UPDATE `index.html` — meta tags, title, favicon

- **IMPLEMENT**:
  - Update `<title>` to: `BioBuilds — Sustainable Building Blocks from Philippine Rice Husks`
  - Add meta description: `<meta name="description" content="BioBuilds produces sustainable, affordable eco blocks from rice husks and lime. Fire resistant, termite proof, and carbon negative building materials for the Philippines.">`
  - Add OG tags:
    ```html
    <meta property="og:title" content="BioBuilds — Sustainable Eco Blocks" />
    <meta property="og:description" content="Building blocks made from Philippine rice husks. Affordable, sustainable, fire-resistant." />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://biobuildsystems.com" />
    ```
  - Add favicon link: `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`
- **GOTCHA**: The existing index.html may have a Vite default favicon — replace it, don't duplicate
- **VALIDATE**: `pnpm build` — verify dist/index.html contains new meta tags

### 9. CREATE `public/favicon.svg` — brand favicon

- **IMPLEMENT**: Simple SVG favicon — two overlapping rectangles in brand colors (charcoal #3C3C3C and gold #9E7A38) suggesting building blocks. Keep it minimal (< 1KB).
- **GOTCHA**: Must be valid SVG. Test by opening in browser.
- **VALIDATE**: `Test-Path "public/favicon.svg"` and `pnpm build`

### 10. VALIDATE — full build and lint

- **IMPLEMENT**: Final validation pass
- **VALIDATE**: 
  ```powershell
  pnpm lint
  pnpm build
  ```
  Both must exit with code 0.

---

## TESTING STRATEGY

This project has no test framework configured (no jest/vitest). Validation is via:
1. TypeScript compilation (`tsc -b` via `pnpm build`)
2. ESLint (`pnpm lint`)
3. Manual visual inspection (`pnpm dev`)

### Manual Validation Checklist

- [ ] Hero shows fire-test-demo video autoplaying muted on loop
- [ ] Hero poster frame shows while video loads
- [ ] Gold CTA buttons visible in Hero and Header
- [ ] Benefits section renders correctly (8 cards, icons, CTA)
- [ ] MediaShowcase shows 4 video cards in a responsive grid
- [ ] VideoCards autoplay when scrolled into view, pause when scrolled away
- [ ] Click/tap toggles play/pause on video cards
- [ ] Section backgrounds alternate (no two adjacent sections same color)
- [ ] Favicon shows in browser tab
- [ ] Page title is "BioBuilds — Sustainable Building Blocks from Philippine Rice Husks"
- [ ] Mobile responsive: header hamburger, stacked layouts, readable text

### Edge Cases

- Slow network: poster frame should display before video loads (Hero + VideoCards)
- Autoplay policy: some browsers block autoplay — video should show poster, user can tap to play
- Mobile Safari: `playsInline` attribute required for inline video (already in VideoCard)

---

## VALIDATION COMMANDS

Execute every command to ensure zero regressions and 100% feature correctness.

### Level 1: Syntax & Style

```powershell
pnpm lint
```

### Level 2: Type Checking + Build

```powershell
pnpm build
```

### Level 3: Asset Verification

```powershell
# Verify old video dir is gone
if (Test-Path "public/video") { throw "public/video still exists" }

# Verify required assets exist
Test-Path "public/videos/fire-test-demo.mp4"
Test-Path "src/assets/images/fire-test-demo-poster.webp"
Test-Path "public/favicon.svg"

# Verify no references to old /video/ paths
Select-String -Path "src/**/*.tsx" -Pattern "/video/" -Recurse
# Should return NO results
```

### Level 4: Manual Validation

```powershell
pnpm dev
# Open http://localhost:5173 and verify visual checklist above
```

---

## ACCEPTANCE CRITERIA

- [ ] Hero background video is fire-test-demo.mp4 from `public/videos/`
- [ ] Hero poster frame is the WebP from the optimized asset pipeline
- [ ] `public/video/` (singular) directory no longer exists
- [ ] CTA buttons render in gold/primary brand color
- [ ] MediaShowcase section displays 4 VideoCards in a responsive grid
- [ ] VideoCards autoplay on scroll, muted, looping
- [ ] Section backgrounds alternate correctly (no adjacent duplicates)
- [ ] Page has proper title, meta description, and OG tags
- [ ] Favicon is present and displays in browser tab
- [ ] `pnpm lint` exits with code 0
- [ ] `pnpm build` exits with code 0
- [ ] No TypeScript errors
- [ ] Mobile responsive layout works (Header, Hero, grid collapses)

---

## COMPLETION CHECKLIST

- [ ] All 10 tasks completed in order
- [ ] Each task validation passed immediately
- [ ] `pnpm lint` — zero errors
- [ ] `pnpm build` — zero errors
- [ ] Manual testing confirms feature works
- [ ] Acceptance criteria all met
- [ ] No references to old `/video/` paths remain
- [ ] Assets imported from `@/assets` barrel, not direct paths

---

## NOTES

**Design Decisions:**
- Chose 4 smallest video clips for MediaShowcase to keep page weight manageable (~18 MB vs ~162 MB if all were shown)
- Videos stay in `public/` (not `src/assets/`) because Vite would try to inline/hash them causing massive bundle bloat
- Images go through `src/assets/` for Vite hashing (cache busting on deploy)
- No new npm dependencies needed — everything uses existing shadcn/ui, Lucide, and custom VideoCard

**Trade-offs:**
- Generic video captions for now ("Construction Progress") — user needs to review clips and provide real descriptions in Phase 2
- Favicon is a simple SVG — can be upgraded to proper multi-size ICO/PNG set later
- No dark mode optimization for brand colors — deferred to Phase 3

**Risks:**
- Large video files (clip-03 at 44 MB) are in `public/videos/` but NOT shown in MediaShowcase — if user adds them later, page weight will spike. Recommend trimming to 5-10s loops first.
- HEIC-originated photos (photo-heic-*) may have quality variations — user should visually review
