# Feature: Why Rice Husks Section

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Build the "Why Rice Husks?" section — a content-rich educational section that tells the story of rice husks as a building material in the Philippine context. This is the fourth section on the single-page marketing site, positioned between Product and About. It explains **why** BioBuilds uses rice husks (not hemp, not other fibers), presents Philippine rice production statistics, and includes a comparison table showing Eco Blocks vs Traditional Concrete Hollow Blocks (CHB).

This section educates visitors who've already seen the product specs (Product section above) and converts their interest into conviction by answering "but why rice husks specifically?"

## User Story

As a **Philippine builder, contractor, or architect** visiting the BioBuilds site,
I want to **understand why rice husks are used and how eco blocks compare to traditional CHB**,
So that **I can make an informed decision about switching to ricecrete for my construction projects**.

## Problem Statement

The current site has a placeholder where the "Why Rice Husks?" section should be. Visitors who scroll past the Product section don't get the critical "why this material?" education that builds conviction. Without the comparison data and Philippine context, the site lacks the persuasive content needed to convert interested visitors into leads.

## Solution Statement

Create a `WhyRice.tsx` section component following the established codebase patterns (Section wrapper, typed data arrays, card grids, Lucide icons). The section will contain:
1. A section header explaining the rice husk opportunity
2. Philippine rice statistics as visual stat cards
3. A comparison table: Eco Blocks vs Traditional CHB
4. An environmental impact statement
5. A CTA linking to the About section

## Feature Metadata

**Feature Type**: New Capability
**Estimated Complexity**: Medium
**Primary Systems Affected**: `src/sections/WhyRice.tsx` (new), `src/App.tsx` (wiring)
**Dependencies**: None — uses existing shadcn/ui components already installed

---

## CONTEXT REFERENCES

### Relevant Codebase Files — IMPORTANT: YOU MUST READ THESE FILES BEFORE IMPLEMENTING!

- `src/sections/Benefits.tsx` (all lines) — Why: Primary pattern reference — section with icon grid, header block, CTA. Mirror this structure closely.
- `src/sections/Product.tsx` (all lines) — Why: Shows multi-block section pattern with sub-headers, multiple data arrays, visual comment separators (`// ─── Types ───`). The spec card pattern and use-case pills are directly relevant for the comparison table and stats.
- `src/components/Section.tsx` (all lines) — Why: Section wrapper component. WhyRice uses `variant="muted"` as established in the placeholder at App.tsx L16.
- `src/App.tsx` (all lines) — Why: Shows the section ordering and how WhyRice replaces the `PlaceholderSection` at line 16. Also shows the import pattern.
- `src/sections/Placeholder.tsx` (all lines) — Why: The component being replaced — note `id="why-rice"` and `variant="muted"`.
- `src/components/ui/card.tsx` (all lines) — Why: Card, CardHeader, CardTitle, CardDescription, CardContent patterns available.
- `src/components/ui/badge.tsx` (all lines) — Why: Badge used for section label above h2 (see Product.tsx L126-131).
- `src/components/ui/button.tsx` (all lines) — Why: Button CTA pattern with `size="lg" asChild`.
- `src/assets/index.ts` (all lines) — Why: Available images for potential use; check which photos could illustrate rice husks or eco blocks.
- `src/index.css` (all lines) — Why: Theme colors, especially `--primary` (warm gold at oklch 0.50 0.12 75), `--muted` background, text color tokens.
- `src/lib/utils.ts` (all lines) — Why: `cn()` utility for className merging.
- `.claude/PRD.md` (Section 5, item 4: "Why Rice Husks? Section") — Why: Authoritative content requirements.

### New Files to Create

- `src/sections/WhyRice.tsx` — The "Why Rice Husks?" section component

### Files to Modify

- `src/App.tsx` — Replace `PlaceholderSection` for why-rice with the new `WhyRice` component

### Relevant Documentation

- [Lucide Icons Search](https://lucide.dev/icons/) — For selecting appropriate icons for stats and comparison items
- [Tailwind CSS v4 Docs](https://tailwindcss.com/docs) — For responsive grid and table utilities
- [shadcn/ui Card](https://ui.shadcn.com/docs/components/card) — Card composition patterns

### Patterns to Follow

**File Organization:** Use visual comment separators (from Product.tsx):
```tsx
// ─── Types ──────────────────────────────────────────────────────────────────
// ─── Data ───────────────────────────────────────────────────────────────────
// ─── Component ──────────────────────────────────────────────────────────────
```

**Section Header Pattern** (from Benefits.tsx L83-91):
```tsx
<div className="text-center">
  <Badge variant="secondary" className="mb-4">Label Text</Badge>
  <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Title</h2>
  <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">Description</p>
</div>
```

**Card Grid Pattern** (from Benefits.tsx L93-103):
```tsx
<div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
  {items.map((item) => (
    <Card key={item.title}>
      <CardHeader>
        <item.icon className="mb-2 size-8 text-primary" />
        <CardTitle>{item.title}</CardTitle>
        <CardDescription>{item.description}</CardDescription>
      </CardHeader>
    </Card>
  ))}
</div>
```

**CTA Pattern** (from Benefits.tsx L105-109):
```tsx
<div className="mt-12 text-center">
  <Button size="lg" asChild>
    <a href="#about">Learn About BioBuilds</a>
  </Button>
</div>
```

**Sub-section Header Pattern** (from Product.tsx L148-149):
```tsx
<div className="mt-16">
  <h3 className="text-center text-2xl font-bold tracking-tight">Sub Title</h3>
  <div className="mt-8 grid ...">...</div>
</div>
```

**Data Modeling Pattern:**
```tsx
interface TypeName {
  icon: LucideIcon
  title: string
  description: string
}
const items: TypeName[] = [...]
```

**Named Export Convention:** `export function WhyRice()` — no default export.

**Import Alias:** All imports use `@/` path alias.

---

## IMPLEMENTATION PLAN

### Phase 1: Create WhyRice Section Component

Build the `WhyRice.tsx` file with all content blocks following established patterns.

**Content Blocks (in order):**

1. **Section Header** — Badge ("Philippine Innovation") + h2 ("Why Rice Husks?") + description paragraph explaining the rice husk opportunity
2. **Rice Stats Grid** — 3-4 stat cards with Philippine rice production numbers using Card components with large stat values (similar to Product spec cards pattern)
3. **Comparison Table** — Eco Blocks vs Traditional CHB side-by-side comparison using a responsive card-based or table layout with ~6-8 comparison points
4. **Environmental Impact Statement** — A callout/highlight block with key environmental benefits
5. **CTA** — Button linking to `#about`

### Phase 2: Wire Into App

Replace the `PlaceholderSection` in App.tsx with the new `WhyRice` component.

### Phase 3: Validate

Ensure build passes, lint passes, and visual output looks correct.

---

## STEP-BY-STEP TASKS

IMPORTANT: Execute every task in order, top to bottom. Each task is atomic and independently testable.

### Task 1: CREATE `src/sections/WhyRice.tsx`

Create the complete "Why Rice Husks?" section component.

**IMPLEMENT** the following structure:

#### Imports
```tsx
import type { LucideIcon } from "lucide-react"
import { <icons> } from "lucide-react"
import { Section } from "@/components/Section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
```

#### Types (with visual comment separator)
Define these interfaces:
- `RiceStat` — `{ icon: LucideIcon; value: string; label: string; description: string }` — for the Philippine rice statistics cards
- `ComparisonRow` — `{ property: string; ecoBlock: string; chb: string; winner: "eco" | "chb" | "tie" }` — for the comparison table

#### Data Arrays

**`riceStats` array** — Philippine rice husk statistics. Use these facts from the PRD:
- ~19 million tons of rice produced annually in the Philippines
- ~4 million tons of rice husks generated (waste product)
- Currently burned or dumped — environmental problem turned into building material
- Key stat: percentage of agricultural waste repurposed / carbon impact

Suggested 3-4 stat cards:
1. **19M+ Tons** — "Annual Philippine rice production — one of the world's largest rice producers"
2. **4M+ Tons** — "Rice husks generated yearly — currently burned or dumped as waste"
3. **~33% Lighter** — "Than traditional concrete hollow blocks, reducing transport and labor costs"
4. **Net Negative CO₂** — "Each block sequesters carbon during the curing process"

Pick appropriate Lucide icons: `Wheat`, `Recycle`, `Feather`/`Scale`, `TreeDeciduous`/`Leaf`, `Factory`, `TrendingDown`, `BarChart3` etc.

**`comparisonData` array** — Eco Blocks vs Traditional CHB. Use these comparison points from the PRD:
1. **Cost per unit** — Eco: "Lower" / CHB: "Standard" (winner: eco)
2. **Weight** — Eco: "~8 kg" / CHB: "~12 kg" (winner: eco)
3. **Thermal Insulation** — Eco: "R-value 2.4" / CHB: "R-value 0.5" (winner: eco)
4. **Carbon Footprint** — Eco: "Net negative" / CHB: "High emissions" (winner: eco)
5. **Termite Resistance** — Eco: "Naturally resistant" / CHB: "Vulnerable" (winner: eco)
6. **Fire Rating** — Eco: "Non-combustible" / CHB: "Non-combustible" (winner: tie)
7. **Compressive Strength** — Eco: "3.5–5.0 MPa" / CHB: "5.0–7.0 MPa" (winner: chb — be honest)
8. **Raw Material** — Eco: "Agricultural waste" / CHB: "Mined aggregate + cement" (winner: eco)

#### Component Structure

```tsx
export function WhyRice() {
  return (
    <Section id="why-rice" variant="muted">
      {/* Block 1 — Section Header */}
      <div className="text-center">
        <Badge variant="secondary" className="mb-4">Philippine Innovation</Badge>
        <h2 ...>Why Rice Husks?</h2>
        <p ...>The Philippines produces millions of tons of rice annually — and with it, 
        millions of tons of rice husks that are typically burned or discarded. BioBuilds 
        transforms this abundant agricultural waste into high-performance building blocks.</p>
      </div>

      {/* Block 2 — Rice Stats Grid */}
      {/* 4 stat cards using Card + CardHeader + CardContent */}
      {/* Grid: grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 */}
      {/* Each card: icon (size-8 text-primary), large value text (text-3xl font-bold), label, description */}

      {/* Block 3 — "Why Not Hemp?" callout */}
      {/* A brief explanation: hemp is illegal in the Philippines, but rice husks are abundant, local, and equally effective */}
      {/* Could be a simple centered prose block or a highlighted Card */}

      {/* Block 4 — Comparison Table: Eco Blocks vs CHB */}
      {/* Sub-section header: "Eco Blocks vs Concrete Hollow Blocks" */}
      {/* Responsive comparison using a styled table or card-based layout */}
      {/* On desktop: proper table with columns */}
      {/* On mobile: stacked card view or scrollable table */}
      {/* Color coding: winner row gets subtle text-primary or bg-primary/5 highlight */}

      {/* Block 5 — Environmental Impact Statement */}
      {/* Brief impactful statement about the environmental benefit */}
      {/* "Every eco block built is agricultural waste diverted from burning and carbon removed from the atmosphere." */}

      {/* Block 6 — CTA */}
      <div className="mt-12 text-center">
        <Button size="lg" asChild>
          <a href="#about">Learn About BioBuilds</a>
        </Button>
      </div>
    </Section>
  )
}
```

**PATTERN**: Mirror Benefits.tsx structure (imports → interfaces → const arrays → single export function using Section wrapper)
**PATTERN**: Use Product.tsx visual comment separators for file organization
**PATTERN**: Use Product.tsx sub-section `<h3>` + `mt-16` spacing pattern for Comparison Table sub-block
**IMPORTS**: `@/components/Section`, `@/components/ui/card`, `@/components/ui/badge`, `@/components/ui/button`, `lucide-react`
**GOTCHA**: The section uses `variant="muted"` which sets `bg-muted text-foreground`. Do NOT use dark-variant text classes (`text-neutral-400`). Use `text-muted-foreground` for secondary text.
**GOTCHA**: Do not introduce any new dependencies. All needed components (Card, Badge, Button, Section) are already installed.
**GOTCHA**: Use `cn()` from `@/lib/utils` if you need conditional className merging.
**GOTCHA**: Keep comparison table honest — CHB wins on compressive strength. Credibility matters per PRD content strategy.
**GOTCHA**: For the comparison table, prefer a styled HTML `<table>` with Tailwind classes for semantic correctness and accessibility. Use `<thead>` and `<tbody>`. Make it responsive with `overflow-x-auto` wrapper on mobile. Alternatively, use a card-based layout that works well on mobile — either is acceptable but must be fully responsive.

**VALIDATE**: `pnpm build` (should compile without errors even before wiring into App.tsx, since the file just needs to export correctly)

### Task 2: UPDATE `src/App.tsx` — Wire WhyRice into App

- **ADD** import: `import { WhyRice } from "@/sections/WhyRice"`
- **REPLACE** `<PlaceholderSection id="why-rice" title="Why Rice Husks?" variant="muted" />` with `<WhyRice />`
- **KEEP** the PlaceholderSection import since it's still used by About and Contact
- **PATTERN**: Follow existing import ordering — section imports grouped together (see App.tsx L1-6)
- **VALIDATE**: `pnpm build && pnpm lint`

### Task 3: VALIDATE — Visual and build check

- **VALIDATE**: `pnpm build` — zero TypeScript errors, zero build warnings
- **VALIDATE**: `pnpm lint` — zero ESLint errors
- **VALIDATE**: `pnpm dev` — open in browser, scroll to #why-rice section, verify:
  - Section has muted background (light warm gray)
  - Stats cards render in 4-column grid on desktop, 2-column on tablet, 1-column on mobile  
  - Comparison table is readable on all breakpoints
  - CTA button links to #about and smooth-scrolls
  - Typography matches other sections (h2 size, paragraph spacing, muted-foreground colors)
  - No horizontal overflow from table on mobile

---

## TESTING STRATEGY

### Unit Tests

No unit test framework is configured in this project. Skip unit tests.

### Integration Tests

No integration test framework is configured. Skip integration tests.

### Visual / Manual Testing

This is a static marketing site — validation is visual and build-based:
1. Build must pass cleanly
2. Lint must pass cleanly
3. Visual inspection at mobile (375px), tablet (768px), and desktop (1280px) widths
4. Anchor navigation from Product CTA and header nav both scroll to the section correctly
5. Content is readable, professional, and factually accurate per PRD

---

## VALIDATION COMMANDS

### Level 1: Syntax & Style

```bash
pnpm lint
```

### Level 2: Type Safety & Build

```bash
pnpm build
```

### Level 3: Manual Validation

```bash
pnpm dev
```

Then verify in browser:
- Navigate to `http://localhost:5173/#why-rice`
- Check responsive layouts at 375px, 768px, 1280px
- Verify smooth scroll from header nav "Why Rice Husks" link
- Verify CTA button scrolls to #about

---

## ACCEPTANCE CRITERIA

- [x] `WhyRice.tsx` created in `src/sections/` following established patterns
- [x] Section uses `<Section id="why-rice" variant="muted">` wrapper
- [x] Section header with Badge + h2 + description paragraph
- [x] Philippine rice statistics displayed as visual stat cards (3-4 cards)
- [x] Comparison table: Eco Blocks vs CHB with 6-8 comparison points
- [x] Comparison is honest (CHB wins on compressive strength)
- [x] "Why not hemp?" explanation included (hemp illegal in PH, rice husks abundant)
- [x] Environmental impact statement present
- [x] CTA button links to `#about`
- [x] Wired into App.tsx replacing the PlaceholderSection
- [x] `pnpm build` passes with zero errors
- [x] `pnpm lint` passes with zero errors
- [x] Fully responsive: mobile, tablet, desktop
- [x] No new dependencies added
- [x] Named export (no default export)
- [x] Code follows existing naming, import, and styling conventions

---

## COMPLETION CHECKLIST

- [ ] WhyRice.tsx created with all content blocks
- [ ] App.tsx updated to use WhyRice instead of PlaceholderSection
- [ ] `pnpm build` passes
- [ ] `pnpm lint` passes
- [ ] Visual verification at 3 breakpoints
- [ ] Anchor navigation works correctly
- [ ] Content matches PRD requirements

---

## NOTES

### Content Sources
All content in this section comes from the PRD (Section 5, item 4: "Why Rice Husks? Section"):
- Philippines produces ~19M tons of rice annually → ~4M tons of rice husks
- Currently burned or dumped — environmental problem turned into building material
- Comparison table: Eco Blocks vs Traditional CHB (cost, weight, thermal, carbon, termite, fire)
- "Why we use rice, not hemp" — hemp is illegal in PH; rice husks are abundant, local, effective

### Design Decisions
1. **Stat cards over prose**: Stats are more impactful than paragraphs for conveying the rice husk opportunity. Cards match the visual language of Benefits and Product sections.
2. **HTML table for comparison**: A semantic `<table>` is better for the comparison data than a card grid — it's more scannable and accessible. Wrapped in `overflow-x-auto` for mobile.
3. **Muted variant maintained**: The placeholder used `variant="muted"` which provides a light background that visually alternates from the default-variant Product section above. Keeping this maintains the section rhythm.
4. **Honest comparison**: The PRD's content strategy emphasizes credibility. The comparison table should show CHB winning on compressive strength — this builds trust and positions eco blocks as a "better for most use cases" option rather than overpromising.
5. **"Why not hemp?" as callout**: This is a unique differentiator from HempBlockUSA. A brief callout block explains the Philippine context without being preachy.

### Suggested Lucide Icons for Stats
- `Wheat` — rice production
- `Recycle` or `Trash2` — waste diverted
- `Feather` or `Scale` — lightweight
- `TreeDeciduous` or `Leaf` — carbon negative
- `BarChart3` or `TrendingUp` — statistics
- `MapPin` — Philippine context
- `Factory` — rice mills

### Section Order Context
The section sits at position 4 in the page flow:
1. Hero → 2. Benefits → 3. Product → **4. Why Rice Husks** → 5. About → 6. Contact

The CTA should link forward to `#about` (the next section), which is the current convention.
