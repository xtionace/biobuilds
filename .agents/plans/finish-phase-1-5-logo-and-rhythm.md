# Feature: Phase 1.5 Completion — Logo Integration & Section Visual Rhythm

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Complete the two remaining Phase 1.5 (Look & Feel) checklist items from the PRD:

1. **Logo integration** — Replace the text-only `Logo` component with an inline SVG logo that matches the brand identity described in the PRD: two-tone wordmark ("bio" in warm gold #9E7A38, "builds" in dark charcoal #3C3C3C), with a geometric frame motif and optional tagline. Since no raster logo asset exists, we will create an SVG-based logo component directly in React.

2. **Section visual rhythm** — Establish proper alternating section backgrounds throughout the page so sections visually breathe and create a polished, professional rhythm: Hero(dark) → Benefits(white) → Product(muted) → WhyRice(muted/alternate) → About(dark) → Contact(muted).

## User Story

As a visitor to the BioBuilds website
I want to see a polished, branded logo and visually distinct sections
So that the site feels professional and credible, encouraging me to inquire about eco blocks.

## Problem Statement

The site currently uses a text-only styled `<span>` as the logo — it works but lacks the visual weight and brand identity of a proper logo with the geometric frame motif described in the PRD. Additionally, the section backgrounds don't alternate consistently, causing adjacent white-background sections to visually bleed together with no clear separation.

## Solution Statement

1. Replace the text-only `Logo` component with an inline SVG component that renders the BioBuilds brand mark: a geometric overlapping-rectangles frame motif at the top-right, the two-tone wordmark, and an optional tagline. This keeps the logo as a scalable vector within the component — no external image file needed.

2. Update section `variant` props in the sections that currently use the default white background to create a proper alternating visual rhythm.

## Feature Metadata

**Feature Type**: Enhancement
**Estimated Complexity**: Low
**Primary Systems Affected**: `Logo.tsx`, `WhyRice.tsx`, `Contact.tsx`
**Dependencies**: None (no new libraries needed)

---

## CONTEXT REFERENCES

### Relevant Codebase Files — IMPORTANT: YOU MUST READ THESE FILES BEFORE IMPLEMENTING!

- `src/components/Logo.tsx` (lines 1-38) — Why: This is the component to replace. Note the existing props interface (`className`, `showTagline`, `inverted`) which must be preserved.
- `src/components/layout/Header.tsx` (lines 33-35) — Why: Logo usage in header — wraps Logo in `<a href="#hero">`. Must remain compact (fits in h-16 header).
- `src/components/layout/Footer.tsx` (lines 24-26) — Why: Logo usage in footer — `<Logo inverted showTagline />`. Must work with `inverted` prop (white text on dark bg).
- `src/components/Section.tsx` (lines 1-37) — Why: Section component with `variant` prop ("default" | "muted" | "dark"). Understand variant styles.
- `src/App.tsx` (lines 1-29) — Why: Section ordering and current variant usage.
- `src/sections/WhyRice.tsx` (line 108) — Why: Currently `<Section id="why-rice">` with no variant (defaults to white).
- `src/sections/Contact.tsx` (line 15) — Why: Currently `<Section id="contact">` with no variant (defaults to white).
- `src/index.css` (lines 53-73) — Why: CSS custom properties — `--primary` is warm gold oklch, `--foreground` is dark charcoal.
- `public/favicon.svg` (lines 1-4) — Why: Reference for brand colors in use: `#3C3C3C` charcoal, `#9E7A38` gold.
- `.claude/PRD.md` (lines 217-225) — Why: Brand logo description: "two-tone wordmark: 'bio' in dark charcoal (#3C3C3C), 'builds' in warm gold/brown (#9E7A38), tagline 'natural home building systems' beneath in light gray. The logo uses a geometric frame motif (overlapping rectangles) at top-right."

### New Files to Create

None — all changes are to existing files.

### Relevant Documentation

- [Tailwind CSS 4 Docs — Styling](https://tailwindcss.com/docs) — Utility class patterns for sizing, colors, responsive.
- [Lucide React Icons](https://lucide.dev/) — Already used throughout; no new icons needed for this feature.

### Patterns to Follow

**Component Pattern:** Named exports, props interface, `cn()` for conditional classes.

```tsx
// Example from existing Logo.tsx
import { cn } from "@/lib/utils"
interface LogoProps {
  className?: string
  showTagline?: boolean
  inverted?: boolean
}
export function Logo({ className, showTagline = false, inverted = false }: LogoProps) {
  // ...
}
```

**Section Variant Pattern:**
```tsx
// Existing usage examples:
<Section id="benefits">           // default (white bg)
<Section id="product" variant="muted">  // muted (light neutral bg)
<Section id="about" variant="dark">     // dark (neutral-900 bg)
```

**Color Tokens:**
- `text-primary` → warm gold (oklch 0.588 0.103 80 ≈ #9E7A38)
- `text-foreground` → dark charcoal (oklch 0.20 0.005 75 ≈ #3C3C3C)
- `text-muted-foreground` → medium gray for tagline
- `text-white` / `text-neutral-400` → inverted mode colors

---

## IMPLEMENTATION PLAN

### Phase 1: Logo Component Redesign

Replace the text-only Logo with an inline SVG logo component that renders:
- A small geometric motif (two overlapping rounded rectangles) — the brand's "frame" element
- The two-tone wordmark: "bio" in gold, "builds" in charcoal (or white when inverted)
- Optional tagline underneath in muted color

The SVG is inline so it scales properly, respects `currentColor` where appropriate, and needs no external file.

### Phase 2: Section Visual Rhythm

Update the `variant` prop on two sections:
- `WhyRice` — change to `variant="muted"` so the pattern becomes: Benefits(white) → Product(muted) → **WhyRice(white)** → About(dark). Actually, looking at the flow: Benefits is white, Product is muted, so WhyRice should stay white to create the alternation, but then both WhyRice and Contact are white. Better approach: keep WhyRice as default (white) and make Contact `variant="muted"` — this creates the rhythm: Hero(dark) → Benefits(white) → Product(muted) → WhyRice(white) → About(dark) → Contact(muted). Every adjacent pair is different.

### Phase 3: Validation

Verify build passes and visually confirm the logo renders correctly in header and footer at various sizes.

---

## STEP-BY-STEP TASKS

### Task 1: UPDATE `src/components/Logo.tsx` — Redesign logo with inline SVG

- **IMPLEMENT**: Replace the entire `Logo` component body with an inline SVG logo featuring:
  1. A geometric frame motif: two overlapping rounded rectangles (architectural feel, subtle, ~16x16 area) positioned to the left of or above the wordmark
  2. The wordmark "bio" in gold (#9E7A38 → `text-primary`) and "builds" in charcoal (#3C3C3C → `text-foreground`), or white when `inverted`
  3. Optional tagline "natural home building systems" in muted color below
  
  **Design approach**: Use a flex container with a small SVG icon (geometric rectangles) + text span for the wordmark. This keeps it simple, scalable, and consistent with the existing props interface.

- **PRESERVE**: The existing props interface (`className`, `showTagline`, `inverted`) — do not change the API.
- **PATTERN**: Follow the existing component pattern — named export, `cn()` for conditional classes.
- **SIZING**: Header logo fits in `h-16` container. The logo should be approximately `h-8` to `h-10` total height. The geometric motif should be ~20x20px SVG.
- **IMPORTS**: `cn` from `@/lib/utils` (already imported).
- **GOTCHA**: The `inverted` prop is used in Footer (dark background) — the geometric motif SVG colors must also respond to `inverted`. In normal mode: gold + charcoal. In inverted mode: gold + white.
- **GOTCHA**: Don't use `fill="currentColor"` for the gold elements — gold should always be `#9E7A38` regardless of context. Only the charcoal elements flip to white when inverted.
- **VALIDATE**: `pnpm build`

### Task 2: UPDATE `src/sections/Contact.tsx` — Add muted variant

- **IMPLEMENT**: Change `<Section id="contact">` to `<Section id="contact" variant="muted">`.
- **PATTERN**: Same as Product.tsx line 130: `<Section id="product" variant="muted">`
- **IMPORTS**: No new imports needed.
- **GOTCHA**: The Contact section uses `text-muted-foreground`, `text-primary`, `bg-primary/10` — all of these work correctly on both default and muted backgrounds since they reference CSS custom properties that are the same for both variants.
- **VALIDATE**: `pnpm build`

### Task 3: Verify section flow rhythm

After Tasks 1-2, the full section flow should be:

| Section | Variant | Background |
|---------|---------|------------|
| Hero | (custom) | Dark gradient + video |
| Benefits | default | White |
| Product | muted | Light neutral |
| WhyRice | default | White |
| About | dark | Neutral-900 |
| Contact | **muted** | Light neutral |
| Footer | (custom) | Neutral-900 |

Every adjacent section pair has a different background. No two white or muted sections sit next to each other.

- **VALIDATE**: `pnpm build` — then visually inspect in browser with `pnpm dev` that sections alternate cleanly.

---

## TESTING STRATEGY

### Unit Tests

No test framework is configured for this project (static marketing site). Skip.

### Integration Tests

Skip — static marketing site.

### Manual Validation

1. **Logo in Header**: Verify the logo renders with the geometric motif + two-tone wordmark. Check it fits within the h-16 header on both mobile and desktop.
2. **Logo in Footer**: Verify `<Logo inverted showTagline />` renders with white text (except gold stays gold) and includes the tagline.
3. **Logo at `<a>` context**: Ensure clicking the logo in the header scrolls to `#hero`.
4. **Section rhythm**: Scroll through the full page and confirm no two adjacent sections share the same background color.
5. **Mobile responsiveness**: Check logo and sections on a narrow viewport (~375px).

---

## VALIDATION COMMANDS

### Level 1: Syntax & Type Checking

```bash
pnpm build
```

This runs `tsc -b && vite build`, catching both TypeScript errors and build errors.

### Level 2: Linting

```bash
pnpm lint
```

### Level 3: Visual Validation

```bash
pnpm dev
```

Open in browser, check:
- Header logo appearance (desktop + mobile)
- Footer logo appearance (inverted + tagline)
- Section background alternation rhythm

---

## ACCEPTANCE CRITERIA

- [ ] Logo component renders a geometric frame motif (overlapping rectangles SVG) alongside the "biobuilds" wordmark
- [ ] "bio" text renders in warm gold (#9E7A38 / primary color)
- [ ] "builds" text renders in dark charcoal in normal mode, white in inverted mode
- [ ] Tagline "natural home building systems" appears when `showTagline` is true
- [ ] Logo fits properly within the h-16 header bar
- [ ] Logo renders correctly in footer with `inverted showTagline` props
- [ ] `className` prop still works for custom sizing/positioning
- [ ] No two adjacent sections share the same background color
- [ ] Contact section uses `variant="muted"` for proper rhythm
- [ ] `pnpm build` passes with zero errors
- [ ] `pnpm lint` passes with zero errors
- [ ] Site looks professional and branded on mobile (375px) and desktop (1440px)

---

## COMPLETION CHECKLIST

- [ ] All tasks completed in order
- [ ] Each task validation passed immediately
- [ ] All validation commands executed successfully
- [ ] No linting or type checking errors
- [ ] Manual testing confirms logo renders correctly in header and footer
- [ ] Manual testing confirms section rhythm alternates properly
- [ ] Acceptance criteria all met

---

## NOTES

### Design Decision: Inline SVG vs Image File

The PRD references `src/assets/biobuilds-logo.png` but **no such file exists** in the repo. Rather than blocking on obtaining a raster image, we create the logo as an inline SVG React component. This is actually superior because:
- Scales perfectly at any size (header compact vs footer large)
- No network request for an image
- Colors are easily controlled via props (inverted mode)
- Matches the existing favicon.svg design language

If a raster logo file is provided later, the component can be updated to use `<img>` with the SVG as fallback.

### Design Decision: Section Rhythm Strategy

The chosen rhythm — Hero(dark) → Benefits(white) → Product(muted) → WhyRice(white) → About(dark) → Contact(muted) → Footer(dark) — creates maximum contrast between adjacent sections while keeping the About→Contact→Footer transition smooth (dark → muted → dark). WhyRice stays white rather than muted because it follows Product(muted) and precedes About(dark), giving it strong visual separation on both sides.

### Risk: Logo Aesthetic

The geometric motif is being designed from the PRD description ("overlapping rectangles") without a reference image. The implementation should keep the motif simple and subtle — it's a brand accent, not the focal point. If the user dislikes the specific geometry, it's easy to adjust the SVG paths.
