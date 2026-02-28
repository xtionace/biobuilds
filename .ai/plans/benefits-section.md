# Feature: Benefits Section

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Implement the Benefits section for the BioBuilds marketing site — a visual icon grid showcasing 8 key advantages of ricecrete eco blocks over traditional concrete hollow blocks (CHB). This is the first content section visitors see after the Hero, and it must immediately communicate product value through scannable icon cards with brief descriptions.

Inspired by HempBlockUSA's benefits bar, but improved: a static responsive grid with icon + title + 1-sentence description per benefit, rather than a minimal scrolling marquee.

## User Story

As a Philippine builder, contractor, or architect visiting the BioBuilds website
I want to quickly scan the key benefits of eco blocks
So that I can understand why ricecrete is worth considering over traditional CHB

## Problem Statement

The Benefits section is currently a placeholder stub displaying "This section is coming soon." Visitors scrolling past the Hero see no product value propositions, breaking the persuasion flow and reducing credibility.

## Solution Statement

Replace the placeholder with a responsive 4×2 grid (desktop) of benefit cards, each containing a Lucide icon, a short title, and a 1-sentence description. Use the shadcn/ui Card component for consistent styling. Include a section heading, subheading, and a CTA button at the bottom linking to the Product section.

## Feature Metadata

**Feature Type**: New Capability
**Estimated Complexity**: Low
**Primary Systems Affected**: `src/sections/Benefits.tsx` (new), `src/App.tsx` (wire-up)
**Dependencies**: shadcn/ui `card` component (must be installed)

---

## CONTEXT REFERENCES

### Relevant Codebase Files — IMPORTANT: YOU MUST READ THESE FILES BEFORE IMPLEMENTING!

- `src/components/Section.tsx` (lines 1-20) — Why: The reusable section wrapper. Benefits MUST use this component. Provides `scroll-mt-16 py-16 px-4 md:px-8 lg:px-16` defaults and `mx-auto max-w-6xl` inner container.
- `src/sections/Hero.tsx` (lines 1-48) — Why: The only real section implementation. Shows import patterns, Tailwind class conventions, responsive patterns, how shadcn Button is used. Note: Hero does NOT use Section wrapper (full-bleed bg), but Benefits SHOULD use it.
- `src/sections/Placeholder.tsx` (lines 1-22) — Why: The component being replaced. Shows how Section wrapper is used with `id` prop and extra `className`. Also shows heading style: `text-3xl font-bold tracking-tight`.
- `src/App.tsx` (lines 1-24) — Why: Wire-up file. Line 12 has `<PlaceholderSection id="benefits" title="Benefits" />` which must be replaced with `<Benefits />`. The import for `PlaceholderSection` on line 4 must remain (other placeholders still use it).
- `src/index.css` (lines 50-82) — Why: Theme color tokens. Key colors for Benefits: `--primary` (dark green oklch(0.35 0.08 160)), `--secondary` (warm tan oklch(0.92 0.02 80)), `--accent` (gold oklch(0.80 0.12 75)), `--muted-foreground` (gray oklch(0.556 0 0)).
- `src/components/ui/button.tsx` — Why: Button component pattern reference. CTA at bottom of Benefits.
- `src/components/layout/Footer.tsx` (lines 1-10) — Why: Shows how icon data arrays are structured: `{ label, href, icon: IconComponent }` pattern.

### New Files to Create

- `src/sections/Benefits.tsx` — Benefits section with 8 benefit cards in a responsive grid

### Files to Modify

- `src/App.tsx` — Replace Benefits placeholder with real Benefits component

### shadcn Components to Install

- `card` — Required for benefit card styling. Install with: `pnpm dlx shadcn@latest add card`

### Relevant Documentation — YOU SHOULD READ THESE BEFORE IMPLEMENTING!

- [shadcn/ui Card docs](https://ui.shadcn.com/docs/components/card)
  - Shows Card, CardHeader, CardTitle, CardDescription, CardContent sub-components
  - Why: Need to understand Card API for benefit cards
- [Lucide Icons](https://lucide.dev/icons)
  - Icon search for benefit-related icons
  - Why: Verify icon names exist before importing

### Patterns to Follow

**Named Export Convention:**
```tsx
// All section components use named exports
export function Benefits() { ... }
```

**Import Pattern:**
```tsx
// shadcn components from @/components/ui/*
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

// Section wrapper
import { Section } from "@/components/Section"

// Lucide icons — destructured from "lucide-react" (bare module)
import { Coins, Leaf, ThermometerSun, Flame, BugOff, Zap, Feather, TreeDeciduous } from "lucide-react"
```

**Icon Sizing Convention:**
```tsx
// Icons use Tailwind size-* classes
<Leaf className="size-5" />       // 20px — inline with text
<Leaf className="size-8" />       // 32px — standalone/hero icon in card
```

**Icon Data Array Pattern (from Footer.tsx):**
```tsx
const benefits = [
  { icon: Coins, title: "Affordable", description: "..." },
  // ...
] as const

// Rendered with:
{benefits.map((benefit) => (
  <benefit.icon className="size-8" />
))}
```

**Section Wrapper Usage:**
```tsx
<Section id="benefits">
  {/* content here — already wrapped in mx-auto max-w-6xl */}
</Section>
```

**Heading Style (from Placeholder.tsx):**
```tsx
<h2 className="text-3xl font-bold tracking-tight md:text-4xl">Benefits</h2>
```

**Subtext Style:**
```tsx
<p className="text-muted-foreground">...</p>
```

**Responsive Grid Pattern:**
```tsx
// Mobile: 1 col → sm: 2 cols → lg: 4 cols
<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
```

---

## IMPLEMENTATION PLAN

### Phase 1: Foundation — Install Card Component

Install the shadcn/ui Card component which doesn't exist yet in the project.

**Tasks:**
- Run `pnpm dlx shadcn@latest add card` to install Card
- Verify `src/components/ui/card.tsx` is created with expected exports

### Phase 2: Core Implementation — Benefits Section

Create the Benefits section component with 8 benefit cards in a responsive grid.

**Tasks:**
- Create `src/sections/Benefits.tsx`
- Define benefits data array with icon, title, and description for all 8 benefits
- Build responsive grid layout: 1 col (mobile) → 2 cols (sm) → 4 cols (lg)
- Add section heading and subheading
- Add CTA button at bottom linking to `#product`

### Phase 3: Integration — Wire Up in App

Replace the Benefits placeholder in App.tsx with the real Benefits component.

**Tasks:**
- Add Benefits import to App.tsx
- Replace `<PlaceholderSection id="benefits" title="Benefits" />` with `<Benefits />`
- Keep PlaceholderSection import (still used by other sections)

### Phase 4: Validation

**Tasks:**
- Run `pnpm lint` to check for lint errors
- Run `pnpm build` to verify TypeScript compilation
- Visual check in browser (`pnpm dev`)

---

## STEP-BY-STEP TASKS

IMPORTANT: Execute every task in order, top to bottom. Each task is atomic and independently testable.

### 1. ADD shadcn Card component

- **IMPLEMENT**: Run `pnpm dlx shadcn@latest add card`
- **VALIDATE**: Verify file exists: `src/components/ui/card.tsx`
- **VALIDATE**: `pnpm lint`

### 2. CREATE `src/sections/Benefits.tsx`

- **IMPLEMENT**: Create the Benefits section component with:
  - A `benefits` data array (typed with `LucideIcon` from lucide-react) containing 8 items, each with `icon`, `title`, and `description`
  - Benefits data:
    1. **Affordable** (Coins) — "Lower material and labor costs compared to traditional concrete hollow blocks, making sustainable building accessible."
    2. **Sustainable** (Leaf) — "Made from rice husks — abundant agricultural waste — reducing landfill and open burning across the Philippines."
    3. **Thermal Insulation** (ThermometerSun) — "Superior thermal performance keeps interiors cooler in tropical heat, cutting energy costs for cooling."
    4. **Fire Resistant** (Flame) — "Lime-based composition provides natural fire resistance, meeting Philippine building safety standards."
    5. **Termite Resistant** (BugOff) — "Alkaline materials naturally repel termites — no chemical treatment needed for long-lasting protection."
    6. **Fast Assembly** (Zap) — "Larger block dimensions and lighter weight reduce construction time by up to 30% versus traditional CHB."
    7. **Lightweight** (Feather) — "Significantly lighter than concrete blocks, reducing transportation costs and making on-site handling easier."
    8. **Carbon Negative** (TreeDeciduous) — "Sequesters CO₂ during the curing process — every block built is carbon removed from the atmosphere."
  - Section heading: "Why Choose Eco Blocks?"
  - Section subheading: "Ricecrete building blocks deliver real advantages for Philippine builders — better performance, lower cost, and a smaller environmental footprint."
  - Responsive grid: `grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4`
  - Each card uses shadcn Card with icon (size-8, `text-primary`), CardHeader with CardTitle, and CardDescription
  - CTA at bottom: Button linking to `#product` — "See Our Product"
- **PATTERN**: Section wrapper usage from `src/sections/Placeholder.tsx`
- **PATTERN**: Icon data array from `src/components/layout/Footer.tsx` (lines 3-9)
- **PATTERN**: Button CTA from `src/sections/Hero.tsx` (lines 34-36)
- **IMPORTS**:
  ```tsx
  import type { LucideIcon } from "lucide-react"
  import { Coins, Leaf, ThermometerSun, Flame, BugOff, Zap, Feather, TreeDeciduous } from "lucide-react"
  import { Section } from "@/components/Section"
  import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
  import { Button } from "@/components/ui/button"
  ```
- **GOTCHA**: Use `type` import for `LucideIcon` to avoid runtime import of a type. Use `import type { LucideIcon }`.
- **GOTCHA**: The `benefits` array items store icon components as values (not JSX). Render with `<benefit.icon className="..." />`.
- **GOTCHA**: Use `text-primary` on icons to get the green brand color. Don't hardcode colors.
- **GOTCHA**: Use semantic color tokens (`text-primary`, `text-muted-foreground`, `bg-secondary`) — never raw oklch values.
- **VALIDATE**: `pnpm lint`

### 3. UPDATE `src/App.tsx` — Wire up Benefits

- **IMPLEMENT**: 
  - Add import: `import { Benefits } from "@/sections/Benefits"`
  - Replace line 12 `<PlaceholderSection id="benefits" title="Benefits" />` with `<Benefits />`
  - Keep `PlaceholderSection` import on line 4 (still used by product, why-rice, about, contact)
- **PATTERN**: Import style from existing section imports at `src/App.tsx` (lines 1-4)
- **VALIDATE**: `pnpm lint`
- **VALIDATE**: `pnpm build`

### 4. VALIDATE — Full build and visual check

- **VALIDATE**: `pnpm build` — must compile with zero errors
- **VALIDATE**: `pnpm lint` — must pass with zero warnings
- **VALIDATE**: `pnpm dev` — open browser, scroll to Benefits section:
  - Section heading "Why Choose Eco Blocks?" visible
  - 8 cards visible in 4×2 grid on desktop
  - 2×4 grid on tablet, 1×8 stack on mobile
  - Each card has green icon, bold title, description text
  - CTA button at bottom links to #product
  - Smooth scroll from Hero's "Learn More" button lands on Benefits

---

## TESTING STRATEGY

This is a static marketing site with no test framework configured. Validation is through linting, type checking, and manual visual review.

### Type Safety

- `pnpm build` runs `tsc -b` before Vite build — catches all TypeScript errors
- Ensure `LucideIcon` type is used for the icon property in the benefits array

### Lint

- `pnpm lint` runs ESLint 9 with react-hooks and react-refresh plugins

### Visual / Manual Testing

- Responsive behavior at 3 breakpoints (mobile < 640px, sm 640px+, lg 1024px+)
- Icon rendering (all 8 icons load correctly)
- Color tokens applied correctly (green icons, proper card styling)
- Anchor navigation from Header "Benefits" link scrolls to section
- Hero "Learn More" button scrolls to Benefits section
- Benefits CTA "See Our Product" scrolls to Product section

---

## VALIDATION COMMANDS

Execute every command to ensure zero regressions and 100% feature correctness.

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
```

Then verify in browser:
1. Navigate to `http://localhost:5173`
2. Click "Learn More" in Hero → smooth scrolls to Benefits
3. Verify 8 benefit cards render with icons, titles, descriptions
4. Resize browser: 4 cols → 2 cols → 1 col
5. Click "See Our Product" CTA → scrolls to Product section
6. Click "Benefits" in header nav → scrolls to section
7. Check mobile menu → "Benefits" link works

---

## ACCEPTANCE CRITERIA

- [ ] shadcn Card component installed at `src/components/ui/card.tsx`
- [ ] `src/sections/Benefits.tsx` created with named export `Benefits`
- [ ] 8 benefit cards rendered with correct Lucide icons, titles, and descriptions
- [ ] Responsive grid: 1 col mobile → 2 cols sm → 4 cols lg
- [ ] Section heading "Why Choose Eco Blocks?" and subheading present
- [ ] CTA button "See Our Product" links to `#product`
- [ ] Benefits wired into `App.tsx` replacing the placeholder
- [ ] `pnpm lint` passes with zero errors
- [ ] `pnpm build` passes with zero errors
- [ ] Icons use `text-primary` (green brand color)
- [ ] Section uses `Section` wrapper component with `id="benefits"`
- [ ] Anchor navigation from Header and Hero both scroll to Benefits correctly

---

## COMPLETION CHECKLIST

- [ ] All tasks completed in order
- [ ] Each task validation passed immediately
- [ ] All validation commands executed successfully
- [ ] No linting or type checking errors
- [ ] Manual testing confirms feature works at all breakpoints
- [ ] Acceptance criteria all met
- [ ] Code follows project conventions (named exports, Tailwind-only styling, `@/` imports)

---

## NOTES

### Design Decisions

- **Static grid vs scrolling marquee**: HempBlockUSA uses a scrolling carousel with 1-2 word labels. We chose a static grid with descriptions because: (a) better for SEO and accessibility, (b) communicates more value per benefit, (c) simpler to implement, (d) works better on slow Philippine mobile networks (no JS animation overhead).
- **4×2 grid on desktop**: 8 benefits divide evenly into 4 columns × 2 rows. This gives a balanced, symmetrical layout.
- **Using Section wrapper**: Unlike Hero (full-bleed dark bg), Benefits has a standard white background and should use the Section wrapper for consistent max-width and padding.
- **Card component**: Using shadcn Card gives consistent border-radius, padding, and hover states that match the design system. Cards provide visual separation between benefits without custom styling.
- **Icon color**: `text-primary` (green) ties icons to the brand and creates visual consistency. All 8 icons use the same color.
- **CTA placement**: A single "See Our Product" button at the bottom creates a natural flow from benefits → product details, matching the PRD's content strategy.

### Content Source

All benefit titles and descriptions are derived from the PRD Section 5 "Benefits Section" specification. The 8 benefits match exactly: Affordable, Sustainable, Thermal Insulation, Fire Resistant, Termite Resistant, Fast Assembly, Lightweight, Carbon Negative.

---

## PHASE 0 (PRE-REQUISITE): Media Asset Optimization

Real product photos and videos have been added to `src/assets/Fiber/`. These raw source files must be optimized for web before being used in any section. This phase should be executed **before or in parallel with** the Benefits section implementation, as optimized images will be used across the entire site.

### Source Media Inventory (`src/assets/Fiber/`)

| Type | Count | Total Size | Files |
|------|-------|------------|-------|
| `.jpeg` | 3 | ~0.4 MB | `39f3994407d53616125f138b06d65338.jpeg`, `c3446e2519bce1006e92ac70afb478fa.jpeg`, `d6cd67d57c6eb06016d8497d856806c9.jpeg` |
| `.HEIC` | 5 | ~14.6 MB | `IMG_1111.HEIC`, `IMG_1143.HEIC`, `IMG_2245.HEIC`, `IMG_2271.HEIC`, `IMG_2318.HEIC` |
| `.PNG` | 7 | ~25.1 MB | `IMG_1308.PNG`, `IMG_1407.PNG`, `IMG_1532.PNG`, `IMG_1648.PNG`, `IMG_1734.PNG`, `IMG_1736.PNG`, `IMG_1738.PNG` |
| `.mov` / `.MOV` | 14 | ~286 MB | Various UUID-named .mov files + `IMG_2288.MOV`, `IMG_2293.MOV` |
| `.mp4` | 1 | ~2.1 MB | `_users_..._generated_video.mp4` |
| **Total** | **30** | **~328 MB** | |

### Optimization Tasks

#### 1. Organize & Rename Source Files
- Review all images/videos and assign descriptive names (e.g., `eco-block-closeup.jpg`, `production-mixing.mp4`)
- Create organized subdirectories under `src/assets/`:
  - `src/assets/images/` — optimized web images (WebP format)
  - `src/assets/video/` — optimized web videos (if used)
- Keep `src/assets/Fiber/` as raw source archive (add to `.gitignore` to avoid bloating the repo)

#### 2. Convert Images to WebP
- Convert all `.HEIC`, `.PNG`, `.jpeg` to `.webp` format
- Generate multiple sizes per image for responsive `<img srcset>`:
  - **Small**: 640px wide (mobile)
  - **Medium**: 1024px wide (tablet)
  - **Large**: 1920px wide (desktop)
- Target quality: 80-85% for photos, lossless for graphics/screenshots
- Tools: `sharp` (Node.js), `cwebp` (CLI), or Squoosh

#### 3. Optimize Videos (If Embedding)
- Convert `.mov` files to `.mp4` (H.264) for browser compatibility
- Compress with reasonable quality (CRF 23-28)
- Generate poster frames (first frame as `.webp`)
- Consider: videos may be better hosted externally (YouTube/Vimeo) to keep bundle small
- Tool: `ffmpeg`

#### 4. Add to `.gitignore`
```
# Raw source media (large files, not for production)
src/assets/Fiber/
```

#### 5. Image Mapping Reference
After reviewing and optimizing, create a mapping of which images to use where:

| Section | Image Needed | Suggested Source File(s) |
|---------|-------------|--------------------------|
| Hero | Full-width background or product hero shot | TBD after reviewing images |
| Product | Product close-ups, block types | TBD |
| Why Rice Husks | Rice fields, raw materials | TBD |
| About | Team/factory photos | TBD |
| Benefits | Optional background or decorative | May not need images (icon-based) |

### Validation
- All optimized images under 200KB each (target < 100KB for mobile)
- All images in `.webp` format with `.jpg` fallback if needed
- `src/assets/Fiber/` added to `.gitignore`
- `pnpm build` still passes after adding optimized assets
- No raw `.HEIC`, `.PNG`, or `.mov` files referenced in source code
