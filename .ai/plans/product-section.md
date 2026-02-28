# Feature: Product Section — The Eco Block

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Build the "Product" section of the BioBuilds marketing site — the core content area that educates visitors on what eco blocks / ricecrete blocks are, how they're made, their specifications, and where they're used. This replaces the current `<PlaceholderSection id="product" ... />` in App.tsx. The section should be professional, scannable, and credibility-building — inspired by HempBlockUSA's product page patterns.

## User Story

As a Philippine builder, contractor, or architect visiting the BioBuilds website,
I want to see clear product details — what eco blocks are, how they're made, their specs, and where they can be used —
So that I can assess whether ricecrete blocks are a viable alternative to traditional concrete hollow blocks for my projects.

## Problem Statement

The product section is currently a placeholder with no content. Visitors who scroll past the Hero and Benefits sections hit a dead end — there's no product detail to convert interest into inquiry. The PRD requires: product explanation, manufacturing process, specifications, block types, use cases, and product imagery.

## Solution Statement

Build a visually rich Product section with four content blocks:

1. **Hero intro** — "What are Eco Blocks?" with a compelling one-liner and product photo
2. **How They're Made** — Simple 3-step visual showing rice husks + lime + water → eco blocks (alternating text/image layout)
3. **Product Specifications** — Scannable spec cards or key-value pairs (dimensions, weight, compressive strength, R-value, fire rating)
4. **Use Cases** — Grid or list of applications (homes, commercial, partitions, insulation walls) with icons

Bottom CTA drives to contact section.

The section uses the `muted` variant (light neutral background) to contrast with the default-bg Benefits section above and the default/dark sections below.

## Feature Metadata

**Feature Type**: New Capability
**Estimated Complexity**: Medium
**Primary Systems Affected**: `src/sections/Product.tsx` (new), `src/App.tsx`
**Dependencies**: Existing — Section, Card, Badge, Button, lucide-react icons. No new packages.

---

## CONTEXT REFERENCES

### Relevant Codebase Files — IMPORTANT: YOU MUST READ THESE FILES BEFORE IMPLEMENTING!

- `CLAUDE.md` (full file) — Why: Project conventions, code style, folder structure, naming rules
- `.claude/PRD.md` (lines 103-113) — Why: Product section content requirements (what are eco blocks, how made, specs, block types, use cases, photo gallery)
- `.claude/PRD.md` (lines 200-230) — Why: Design direction — earth tones, architectural minimalism, Canva mood, alternating content patterns
- `.claude/PRD.md` (lines 320-380) — Why: Phase 2 checklist — "Product section with specs and placeholder images"
- `.claude/reference/react-frontend-best-practices.md` (full file) — Why: Component patterns, Section wrapper, responsive styling, image handling
- `src/sections/Benefits.tsx` (full file) — Why: The section immediately above Product — follow same heading/subheading/grid/CTA pattern for visual consistency
- `src/sections/MediaShowcase.tsx` (full file) — Why: Shows how images/videos are used with the asset barrel export pattern
- `src/components/Section.tsx` (full file) — Why: Section wrapper with variants (`default`, `muted`, `dark`) — Product uses `muted`
- `src/components/ui/card.tsx` (full file) — Why: Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter — available for spec cards
- `src/components/ui/badge.tsx` (full file) — Why: Badge component for "use case" tags or "coming soon" labels
- `src/components/ui/button.tsx` (full file) — Why: Button variants and sizes for CTA
- `src/assets/index.ts` (full file) — Why: Available photos and how they're exported — import from `@/assets`
- `src/App.tsx` (full file) — Why: Must replace `PlaceholderSection id="product"` with `<Product />`

### New Files to Create

- `src/sections/Product.tsx` — The complete Product section component

### Files to Modify

- `src/App.tsx` — Replace `<PlaceholderSection id="product" ... />` with `<Product />`; add import

### Relevant Documentation — YOU SHOULD READ THESE BEFORE IMPLEMENTING!

- [shadcn/ui Card component](https://ui.shadcn.com/docs/components/card)
  - Section: Card with header, content, and footer slots
  - Why: Product spec cards and use-case cards use Card components
- [Lucide React Icons](https://lucide.dev/icons/)
  - Why: Icons for use cases (Home, Building2, Layers, Wall, Warehouse, etc.) and manufacturing steps
  - Suggested icons:
    - Use cases: `Home`, `Building2`, `Layers`, `BrickWall`, `Warehouse`, `School`, `Boxes`
    - Manufacturing: `Wheat`, `Droplets`, `Factory`
    - Specs: `Ruler`, `Scale`, `Flame`, `Thermometer`, `Shield`

### Patterns to Follow

**Section structure pattern (from Benefits.tsx):**
```tsx
<Section id="product" variant="muted">
  {/* Centered heading block */}
  <div className="text-center">
    <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
      Section Title
    </h2>
    <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
      Section description text.
    </p>
  </div>

  {/* Content grid */}
  <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
    {/* Cards */}
  </div>

  {/* Bottom CTA */}
  <div className="mt-12 text-center">
    <Button size="lg" asChild>
      <a href="#contact">Contact for Pricing</a>
    </Button>
  </div>
</Section>
```

**Asset import pattern (from MediaShowcase.tsx and Hero.tsx):**
```tsx
import { photo01, photo04 } from "@/assets"
```

**Icon usage in cards (from Benefits.tsx):**
```tsx
<benefit.icon className="mb-2 size-8 text-primary" />
```

**Naming conventions:**
- Named export: `export function Product()`
- PascalCase component, kebab-case file is NOT used — file is PascalCase: `Product.tsx`
- Interface types defined in-file above the data arrays
- Data arrays like `benefits[]` defined as typed constants above the component

**Mobile-first responsive:**
- Base: single column (`grid-cols-1`)
- Tablet: 2 columns (`sm:grid-cols-2`)
- Desktop: 3 or 4 columns (`lg:grid-cols-3` or `lg:grid-cols-4`)

---

## IMPLEMENTATION PLAN

### Phase 1: Create Product Section Component

Build the `Product.tsx` section file with all four content blocks. The section uses `variant="muted"` for the light neutral background.

**Tasks:**
- Create `src/sections/Product.tsx` with full content
- Define typed data arrays for specs, use cases, and manufacturing steps
- Use existing UI components (Section, Card, Badge, Button)
- Import product photos from `@/assets`

### Phase 2: Integration

Wire the Product section into the app layout.

**Tasks:**
- Replace the PlaceholderSection in App.tsx with the Product component
- Verify navigation anchor `#product` still works correctly

### Phase 3: Validation

Ensure build, lint, and visual correctness.

**Tasks:**
- Run `pnpm lint` — zero errors
- Run `pnpm build` — clean build
- Visual check: section renders correctly at mobile, tablet, and desktop widths
- Smooth-scroll from Benefits CTA ("See Our Product") lands on #product

---

## STEP-BY-STEP TASKS

### Task 1: CREATE `src/sections/Product.tsx`

Build the complete Product section. Structure it as four visual blocks within a single `<Section>`:

**Block 1 — Section Header (centered)**
- `<h2>` heading: "The Eco Block"
- Subtitle: Brief explanation of what ricecrete blocks are — "High-performance building blocks made from rice husks and lime — a sustainable, affordable alternative to traditional concrete hollow blocks."
- Optional: Badge reading "Ricecrete Technology" or similar above the heading

**Block 2 — How It's Made (3-step visual)**
- Title: "How They're Made"
- Three-step horizontal layout (column on mobile, row on desktop):
  1. **Rice Husks** — icon (Wheat), text: "Abundant agricultural waste from Philippine rice mills — 4 million tons available annually"
  2. **Natural Lime Binder** — icon (Droplets), text: "Mixed with natural lime and water to create a strong, carbon-absorbing composite"
  3. **Eco Blocks** — icon (Boxes or Package), text: "Pressed and cured into precision building blocks ready for construction"
- Use numbered steps or connecting arrows between them
- Layout: `grid grid-cols-1 md:grid-cols-3 gap-8`

**Block 3 — Product Specifications (key-value cards)**
- Title: "Product Specifications"
- Display 6 key specifications in a responsive grid of cards:
  1. **Dimensions** — 400mm × 200mm × 200mm (icon: Ruler)
  2. **Weight** — ~8 kg per block (icon: Scale)
  3. **Compressive Strength** — 3.5–5.0 MPa (icon: Shield)
  4. **Fire Rating** — Non-combustible (icon: Flame)
  5. **Thermal Resistance** — R-value 2.4 per 200mm (icon: Thermometer)
  6. **Carbon Impact** — Net-negative CO₂ (icon: TreeDeciduous)
- Layout: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`
- Each spec: Card with icon, label, value, and optional note

**Block 4 — Use Cases (icon + label grid)**
- Title: "Where To Use Eco Blocks"
- Grid of use case badges or mini-cards:
  1. Residential Homes (Home)
  2. Commercial Buildings (Building2)
  3. Partition Walls (Layers)
  4. Insulation Walls (Thermometer)
  5. Schools & Public Buildings (School)
  6. Warehouse & Industrial (Warehouse)
- Layout: `grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4`
- Each: centered icon + label text, simple and compact

**Block 5 — Product Image**
- Full-width or large product photo using one of the available photos from `@/assets`
- Use `photo01` or another appropriate block photo
- Rounded corners, `loading="lazy"`, descriptive `alt` text
- Can be placed between Block 1 and Block 2 as a visual break, or after Block 2

**Block 6 — CTA**
- Centered "Contact for Pricing" button linking to `#contact`
- Match the pattern from Benefits section bottom CTA

**IMPLEMENT**: Full component with typed interfaces, data constants, and JSX
**PATTERN**: Mirror Benefits.tsx structure — Section header → content grid → CTA
**IMPORTS**:
  - `{ Section }` from `@/components/Section`
  - `{ Card, CardHeader, CardTitle, CardDescription, CardContent }` from `@/components/ui/card`
  - `{ Badge }` from `@/components/ui/badge`
  - `{ Button }` from `@/components/ui/button`
  - Icons from `lucide-react`: `Ruler, Scale, Shield, Flame, Thermometer, TreeDeciduous, Wheat, Droplets, Boxes, Home, Building2, Layers, School, Warehouse`
  - Photos from `@/assets`: select appropriate product images
  - `type { LucideIcon }` from `lucide-react`
**GOTCHA**: Use `variant="muted"` on Section — this section sits between default-bg sections. The PRD specifies alternating section backgrounds.
**GOTCHA**: Keep specs realistic but note they are indicative — actual specs will be updated with real test data. Use common ricecrete performance ranges.
**GOTCHA**: Do NOT add `Separator` components for visual dividers — use whitespace and section titles instead (per Canva minimalist mood).
**VALIDATE**: `pnpm lint`

### Task 2: UPDATE `src/App.tsx`

- **REMOVE**: The `<PlaceholderSection id="product" title="The Product" variant="muted" />` line
- **ADD**: Import `{ Product }` from `@/sections/Product`
- **ADD**: `<Product />` in the same position (after Benefits, before MediaShowcase)
- **IMPORTS**: `import { Product } from "@/sections/Product"`
- **GOTCHA**: Keep all other imports and sections untouched. The PlaceholderSection import may still be needed for other placeholder sections (why-rice, about, contact).
- **VALIDATE**: `pnpm lint`

### Task 3: VALIDATE full build

- **VALIDATE**: `pnpm build` — must succeed with zero errors
- **VALIDATE**: `pnpm lint` — must pass clean
- **VALIDATE**: Open dev server and verify:
  - Section renders at `#product` scroll position
  - "See Our Product" button in Benefits scrolls to Product section
  - All four content blocks are visible and properly laid out
  - Responsive: check mobile (single column), tablet (2 col), desktop (3+ col)
  - Product photos load correctly with alt text
  - "Contact for Pricing" CTA links to `#contact`
  - Section background is muted (light neutral), contrasting with adjacent sections

---

## TESTING STRATEGY

### Unit Tests

No unit testing framework is set up in this project (no test runner in package.json). Skip unit tests.

### Integration Tests

No integration test framework. Skip.

### Manual Validation

- Visual review at 375px (mobile), 768px (tablet), 1280px (desktop)
- Verify anchor navigation from Benefits CTA → Product section
- Verify Product CTA → Contact section
- Check image loading and alt text
- Verify no layout shifts or overflow issues
- Confirm muted background variant is applied

---

## VALIDATION COMMANDS

### Level 1: Syntax & Style

```bash
pnpm lint
```

### Level 2: Type Checking & Build

```bash
pnpm build
```

### Level 3: Manual Validation

1. Start dev server: `pnpm dev`
2. Navigate to `http://localhost:5173/` (or whichever port)
3. Scroll to Product section — verify all 4 content blocks render
4. Click "See Our Product" in Benefits — verify smooth scroll to #product
5. Click "Contact for Pricing" in Product — verify smooth scroll to #contact
6. Resize browser: mobile (375px) → tablet (768px) → desktop (1280px)
7. Verify product images load and have descriptive alt text

---

## ACCEPTANCE CRITERIA

- [x] Product section replaces the placeholder at `#product`
- [ ] Section contains: intro heading, how it's made, specs, use cases, CTA
- [ ] Uses `Section` wrapper with `variant="muted"` for consistent alternating backgrounds
- [ ] Follows existing patterns (Benefits.tsx structure: heading → grid → CTA)
- [ ] Product specifications are displayed in scannable card format
- [ ] Use cases are shown with icons in a responsive grid
- [ ] Manufacturing process is shown as a simple 3-step visual
- [ ] At least one product photo is displayed with proper alt text and lazy loading
- [ ] "Contact for Pricing" CTA links to `#contact`
- [ ] Responsive layout: single column mobile → multi-column desktop
- [ ] `pnpm lint` passes with zero errors
- [ ] `pnpm build` succeeds with zero errors
- [ ] Smooth scroll from Benefits "See Our Product" CTA lands on Product section
- [ ] Code follows project conventions: named exports, TypeScript, Tailwind utilities, no `any`

---

## COMPLETION CHECKLIST

- [ ] `src/sections/Product.tsx` created with full content
- [ ] `src/App.tsx` updated to use Product instead of PlaceholderSection
- [ ] `pnpm lint` passes
- [ ] `pnpm build` passes
- [ ] Manual visual check at mobile, tablet, desktop
- [ ] Anchor navigation works (Benefits → Product → Contact)
- [ ] No regressions in existing sections

---

## NOTES

### Content Accuracy
- Product specifications are based on common ricecrete/limecrete performance ranges. These are **indicative values** and should be updated when real test data from BioBuilds production is available:
  - Dimensions: Standard CMU-compatible sizes (400×200×200mm is common)
  - Compressive strength: 3.5–5.0 MPa is typical for non-load-bearing lime-based blocks
  - R-value: ~2.4 per 200mm is typical for hempcrete/ricecrete composites
  - Weight: ~8 kg for a 200mm block (significantly lighter than ~12 kg CHB)
  - Fire rating: lime-based composites are inherently non-combustible

### Design Decisions
- **Muted section background**: PRD specifies alternating section backgrounds. Benefits is default (white), Product is muted (light neutral), MediaShowcase is default — this creates visual rhythm.
- **No comparison table here**: The "vs CHB" comparison table belongs in the "Why Rice Husks" section per PRD. Product section focuses on what eco blocks ARE, not how they compare.
- **No downloadable PDFs in MVP**: PRD explicitly marks technical data sheet downloads as out-of-scope for MVP.
- **Spec values are metric**: Philippine construction uses metric. Show mm, kg, MPa.
- **3-step manufacturing**: Keep it extremely simple — rice husks → mix with lime/water → press into blocks. Detailed process documentation is future scope.
- **Available product photos**: `photo-01.webp` through `photo-17.webp` and HEIC-converted photos are available. The implementing agent should visually review them and pick the most appropriate one showing the actual eco block product. If unsure, `photo01` is a safe default.

### HempBlockUSA Inspiration Applied
- Bold inline specs (not dense tables) — scannable key-value pairs in cards
- Use case list with icons — simple and scannable
- Material/manufacturing story section — builds trust through transparency
- CTA after every major content block (adapted to single bottom CTA for cleaner MVP)
- No PDF downloads in MVP — specs are on-page

### Risk: Content Placeholder Quality
All text content is educated guesses based on ricecrete research. The client will need to review and update specs with real product data before launch. The component should be structured so swapping text values is trivial.
