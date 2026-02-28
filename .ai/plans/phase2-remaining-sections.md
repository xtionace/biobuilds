# Feature: Phase 2 Remaining Sections — Why Rice Husks, About, Contact + Footer Fixes

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Build the three remaining content sections that are currently placeholders (Why Rice Husks, About, Contact), update the Footer with real contact info, and update App.tsx to wire everything together. This completes Phase 2 of the PRD, leaving only Phase 3 (Polish & Launch) remaining.

**User-provided contact info:**
- **Phone**: +1 (206) 595-7831
- **Email**: sales@biobuildsystems.com
- **Location**: San Carlos City, Negros Occidental, Philippines
- **Social media**: None for now (remove Facebook/Instagram placeholders)
- **Tone note**: Reduce excessive "Philippines" repetition throughout copy

## User Story

As a visitor to the BioBuilds website
I want to see complete, informative content across all sections — understanding the product, the material science behind it, the company, and how to get in touch
So that I have enough information and confidence to contact BioBuilds about purchasing eco blocks

## Problem Statement

Three sections are still placeholders showing "This section is coming soon." The Footer has placeholder contact info (wrong phone, generic location, dead social links). Visitors who scroll past the Product section hit dead ends, undermining credibility.

## Solution Statement

1. Create `WhyRice.tsx` — rice stats, comparison table (Eco Blocks vs CHB), "why not hemp?" callout, environmental impact
2. Create `About.tsx` — company story, mission, vision, and "why rice not hemp" context
3. Create `Contact.tsx` — phone, email, location with map context, CTA
4. Update `Footer.tsx` — real contact info, remove social link placeholders
5. Update `App.tsx` — replace all three PlaceholderSections, remove unused import
6. Reduce "Philippines" repetition in existing copy (Hero, Benefits, Logo tagline)

## Feature Metadata

**Feature Type**: New Capability
**Estimated Complexity**: Medium
**Primary Systems Affected**: `src/sections/WhyRice.tsx`, `src/sections/About.tsx`, `src/sections/Contact.tsx`, `src/components/layout/Footer.tsx`, `src/App.tsx`
**Dependencies**: None — all needed shadcn/ui components already installed

---

## CONTEXT REFERENCES

### Relevant Codebase Files — IMPORTANT: YOU MUST READ THESE FILES BEFORE IMPLEMENTING!

- `src/sections/Benefits.tsx` (all 112 lines) — Why: PRIMARY pattern reference for section structure — icon card grid, header block, CTA. Mirror this.
- `src/sections/Product.tsx` (all 268 lines) — Why: Multi-block section pattern — visual comment separators (`// ─── Types ───`), sub-headers with `<h3>`, typed data arrays, Card grids, image carousel.
- `src/components/Section.tsx` (all 37 lines) — Why: Section wrapper with `variant` prop (default/muted/dark). Exports `SectionVariant` type.
- `src/App.tsx` (all 28 lines) — Why: Section composition order. Three PlaceholderSections to replace.
- `src/components/layout/Footer.tsx` (all 96 lines) — Why: Must update phone (+63 placeholder), location ("Philippines"), remove social links array/rendering.
- `src/sections/Hero.tsx` (all 97 lines) — Why: Copy has "Philippine" 2x — reduce to 1 for tone.
- `src/sections/Placeholder.tsx` (all 33 lines) — Why: Being replaced. Can be deleted once all three sections are built.
- `src/components/Logo.tsx` (all 40 lines) — Why: Tagline says "Sustainable building blocks from Philippine rice husks." — may want to shorten.
- `src/components/ui/card.tsx` (all 96 lines) — Why: Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter exports.
- `src/components/ui/badge.tsx` — Why: Badge used for section labels above h2.
- `src/components/ui/button.tsx` (all 69 lines) — Why: Button with `size="lg" asChild` for CTAs.
- `src/components/ui/separator.tsx` — Why: Available for visual breaks if needed.
- `src/assets/index.ts` (all 74 lines) — Why: Available photos for About section imagery. Available: photo01-photo17, photoHeic* variants.
- `src/index.css` (all 142 lines) — Why: Theme tokens. `--primary` is `oklch(0.588 0.103 80)` (brand gold). `--muted` is section bg for WhyRice.
- `src/lib/utils.ts` (all 7 lines) — Why: `cn()` utility for className merging.
- `.claude/PRD.md` — §5 items 4-6 (WhyRice, About, Contact content specs), §6 (content strategy, tone), §7 (design direction)
- `CLAUDE.md` — Project conventions: named exports, TypeScript, Tailwind classes, import aliases

### New Files to Create

- `src/sections/WhyRice.tsx` — "Why Rice Husks?" educational section with stats, comparison table, environmental impact
- `src/sections/About.tsx` — Company story, mission, vision, founder note
- `src/sections/Contact.tsx` — Direct contact info section with phone, email, location, CTA

### Files to Modify

- `src/App.tsx` — Replace 3 PlaceholderSections with WhyRice, About, Contact. Remove PlaceholderSection import.
- `src/components/layout/Footer.tsx` — Update phone, location, email, remove social links
- `src/sections/Hero.tsx` — Reduce "Philippines" repetition in copy (optional, low priority)

### Files to Delete (optional)

- `src/sections/Placeholder.tsx` — No longer needed once all sections are built. Can keep for now and clean up later.

### Relevant Documentation

- [Lucide Icons Search](https://lucide.dev/icons/) — For selecting section icons
- [Tailwind CSS v4 Table Styling](https://tailwindcss.com/docs/border-collapse) — For comparison table
- [shadcn/ui Separator](https://ui.shadcn.com/docs/components/separator) — For visual breaks

### Patterns to Follow

**File Organization (from Product.tsx):**
```tsx
// ─── Types ──────────────────────────────────────────────────────────────────
// ─── Data ───────────────────────────────────────────────────────────────────
// ─── Component ──────────────────────────────────────────────────────────────
```

**Section Header (from Benefits.tsx L83-91):**
```tsx
<div className="text-center">
  <Badge variant="secondary" className="mb-4">Label</Badge>
  <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Title</h2>
  <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">Description</p>
</div>
```

**Card Grid (from Benefits.tsx L93-103):**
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

**Sub-section (from Product.tsx):**
```tsx
<div className="mt-16">
  <h3 className="text-center text-2xl font-bold tracking-tight">Sub Title</h3>
  <div className="mt-8 grid ...">...</div>
</div>
```

**CTA (from Benefits.tsx L105-109):**
```tsx
<div className="mt-12 text-center">
  <Button size="lg" asChild>
    <a href="#next-section">CTA Text</a>
  </Button>
</div>
```

**Named exports only.** No default exports. Import alias `@/`.

---

## IMPLEMENTATION PLAN

### Phase 1: WhyRice Section (largest, most content)
### Phase 2: About Section
### Phase 3: Contact Section
### Phase 4: Footer Fix + App.tsx Wiring
### Phase 5: Copy Tone Pass (reduce "Philippines" repetition)
### Phase 6: Validation

---

## STEP-BY-STEP TASKS

IMPORTANT: Execute every task in order, top to bottom.

---

### Task 1: CREATE `src/sections/WhyRice.tsx`

**IMPLEMENT** a content-rich educational section with these blocks:

#### Types
```tsx
interface RiceStat {
  icon: LucideIcon
  value: string
  label: string
  description: string
}

interface ComparisonRow {
  property: string
  ecoBlock: string
  chb: string
  winner: "eco" | "chb" | "tie"
}
```

#### Data: `riceStats` array (4 cards)

| Icon | Value | Label | Description |
|------|-------|-------|-------------|
| `Wheat` | "19M+ Tons" | "Annual Rice Production" | "One of the world's largest rice producers — an enormous renewable resource base." |
| `Recycle` | "4M+ Tons" | "Rice Husks Generated" | "Agricultural waste currently burned or dumped. We turn it into building material." |
| `Feather` | "~33% Lighter" | "Than Traditional CHB" | "Reduces transportation costs and makes on-site handling significantly easier." |
| `TreeDeciduous` | "Net Negative" | "Carbon Footprint" | "Each block sequesters CO₂ during curing — building that fights climate change." |

#### Data: `comparisonData` array (8 rows)

| Property | Eco Block | CHB | Winner |
|----------|-----------|-----|--------|
| Cost per Unit | Lower | Standard | eco |
| Weight | ~8 kg | ~12 kg | eco |
| Thermal Insulation | Superior (R-2.4) | Low (R-0.5) | eco |
| Carbon Footprint | Net negative | High emissions | eco |
| Termite Resistance | Naturally resistant | Vulnerable | eco |
| Fire Rating | Non-combustible | Non-combustible | tie |
| Compressive Strength | 3.5–5.0 MPa | 5.0–7.0 MPa | chb |
| Raw Material | Agricultural waste | Mined aggregate + cement | eco |

#### Component Structure — 5 blocks:

**Block 1 — Header:**
Badge "Sustainable Innovation" + h2 "Why Rice Husks?" + paragraph explaining the rice husk opportunity. Avoid overusing "Philippines" — mention it once naturally.

**Block 2 — Stats Grid:**
`mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4` using Card components. Each card: icon (`size-8 text-primary` in a `bg-primary/10` circle like Product.tsx), value in `text-3xl font-bold`, label in `CardTitle`, description in `CardDescription`.

**Block 3 — Comparison Table:**
Sub-section header "Eco Blocks vs Concrete Hollow Blocks". Use a styled HTML `<table>` wrapped in `overflow-x-auto` for mobile. Columns: Property, Eco Block, Traditional CHB. Winner rows get subtle `text-primary` on the winning value. Use `<thead>` / `<tbody>` for semantics. Style with:
- `w-full text-left text-sm`
- `border-b border-border` on rows
- `py-3 px-4` cell padding
- Header row: `font-semibold text-muted-foreground`
- Winner value: `font-semibold text-primary`
- CHB winner value (compressive strength): `font-semibold` without gold color

**Block 4 — "Why Not Hemp?" Callout:**
A centered prose block or subtle highlighted card explaining: "Unlike hemp-based alternatives popular in other countries, hemp cultivation is prohibited in the Philippines. Rice husks are an abundant, locally-sourced alternative that delivers comparable performance — with the added benefit of repurposing millions of tons of agricultural waste that would otherwise be burned."

**Block 5 — CTA:**
`<Button size="lg">` linking to `#about`.

**Section variant: default** (white background) — NOT muted. This creates proper rhythm: Product (muted) → WhyRice (default/white) → About (dark) → Contact (default/white).

- **IMPORTS**: `{ Wheat, Recycle, Feather, TreeDeciduous } from "lucide-react"`, `Section`, `Card/CardHeader/CardTitle/CardDescription/CardContent`, `Badge`, `Button`, `cn` from utils
- **GOTCHA**: Use `variant="default"` (or omit variant) — NOT "muted". The section rhythm needs white here between Product (muted) and About (dark).
- **GOTCHA**: Keep comparison honest — CHB wins on compressive strength. PRD emphasizes credibility.
- **GOTCHA**: Don't import unused Lucide icons — only import what you use.
- **VALIDATE**: `pnpm build`

---

### Task 2: CREATE `src/sections/About.tsx`

**IMPLEMENT** the company story section with these blocks:

#### Component Structure — 4 blocks:

**Block 1 — Header:**
Badge "Our Story" + h2 "About BioBuilds" + paragraph: company mission statement. Focus on turning agricultural waste into building materials, improving construction in the region.

**Block 2 — Mission / Vision Cards:**
Two side-by-side cards (grid-cols-1 md:grid-cols-2) or a simple 2-column layout:

Card 1 — **Our Mission**: "To produce affordable, sustainable building blocks from rice husks — proving that agricultural waste can become high-performance construction material. We're making green building accessible, not premium."

Card 2 — **Our Vision**: "A construction industry where sustainable materials are the standard, not the exception. Starting from San Carlos City, Negros Occidental, we're building toward a future where every structure contributes to a healthier environment."

Use icons: `Target` for Mission, `Eye` or `Sparkles` for Vision. Follow the Card + CardHeader + CardContent pattern.

**Block 3 — Company Story / Why We Exist:**
A prose section (not cards) with formatted text. Content:
- BioBuilds was founded on a simple observation: rice mills generate enormous quantities of husks that go to waste
- Combined with lime, these husks become a building material that's fire-resistant, termite-proof, thermally insulating, and carbon-negative
- We're based in San Carlos City, Negros Occidental — in the heart of one of the country's rice-producing regions
- Close to the raw material, close to the builders who need it

Keep this as clean centered prose — `max-w-3xl mx-auto` with `text-muted-foreground` body text, with a possible photo/image to one side on desktop.

**Block 4 — CTA:**
`<Button size="lg">` linking to `#contact`.

**Section variant: "dark"** — `bg-neutral-900 text-neutral-100` for dramatic contrast. This matches the current placeholder's variant.

- **IMPORTS**: `{ Target, Sparkles } from "lucide-react"`, `Section`, `Card/CardContent/CardHeader/CardTitle`, `Badge`, `Button`
- **GOTCHA**: Dark variant means text colors need adjustment. Use `text-neutral-100` for headings (already handled by Section variant), `text-neutral-400` for secondary/muted text (NOT `text-muted-foreground` which is for light backgrounds).
- **GOTCHA**: Don't use `text-primary` for icons on dark bg — gold on dark charcoal might not have enough contrast. Instead, use a lighter variant or keep gold if it reads well (oklch 0.588 is ~#9E7A38 — on dark bg this should be fine, about 5:1 contrast ratio against #171717).
- **GOTCHA**: CTA button on dark section — the default `bg-primary text-primary-foreground` (gold bg, white text) works fine on dark sections.
- **GOTCHA**: Badge on dark background — use `className="bg-white/10 text-white"` like Hero.tsx does (not the default `variant="secondary"` which assumes light bg).
- **VALIDATE**: `pnpm build`

---

### Task 3: CREATE `src/sections/Contact.tsx`

**IMPLEMENT** a clean, focused contact info section:

#### Component Structure — 3 blocks:

**Block 1 — Header:**
Badge "Get In Touch" + h2 "Contact Us" + paragraph: "Ready to explore eco blocks for your next project? We'd love to hear from you."

**Block 2 — Contact Info Grid:**
A centered card or clean layout with contact details. 3 items:

1. **Phone**: `Phone` icon + "+1 (206) 595-7831" as a clickable `tel:` link
2. **Email**: `Mail` icon + "sales@biobuildsystems.com" as a clickable `mailto:` link
3. **Location**: `MapPin` icon + "San Carlos City, Negros Occidental, Philippines"

Layout options (choose one):
- **Option A**: Three cards in a row (`grid-cols-1 sm:grid-cols-3`), each centered with icon + label + value
- **Option B**: A single centered card with the three items listed vertically (cleaner for minimal info)

**Recommendation: Option A** — three cards match the visual language of Benefits and Product sections.

Each card: centered icon in `bg-primary/10` circle + label (CardTitle) + value as clickable link or text. Make links `text-primary hover:underline` for email/phone.

**Block 3 — CTA Statement:**
Instead of a button (there's nowhere to navigate to beyond Contact), use a closing statement:
"We're based in San Carlos City and serve builders across the region. Reach out for pricing, technical specs, or to discuss your project."

This replaces a CTA button since Contact is the last meaningful section.

**Section variant: default** (white background).

- **IMPORTS**: `{ Phone, Mail, MapPin } from "lucide-react"`, `Section`, `Card/CardContent/CardHeader/CardTitle`, `Badge`
- **GOTCHA**: Phone link format: `<a href="tel:+12065957831">+1 (206) 595-7831</a>`
- **GOTCHA**: Email link format: `<a href="mailto:sales@biobuildsystems.com">sales@biobuildsystems.com</a>`
- **GOTCHA**: No social media links — user explicitly said "don't show these"
- **GOTCHA**: No contact form — MVP is direct contact info only per PRD
- **VALIDATE**: `pnpm build`

---

### Task 4: UPDATE `src/App.tsx` — Wire all three sections

**IMPLEMENT**:
1. Add imports for WhyRice, About, Contact
2. Replace all three `<PlaceholderSection>` instances
3. Remove `PlaceholderSection` import (no longer used)
4. Section order with variants:

```tsx
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { Hero } from "@/sections/Hero"
import { Benefits } from "@/sections/Benefits"
import { Product } from "@/sections/Product"
import { WhyRice } from "@/sections/WhyRice"
import { About } from "@/sections/About"
import { Contact } from "@/sections/Contact"

export function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />           {/* dark (self-styled video bg) */}
        <Benefits />       {/* default (white) */}
        <Product />        {/* muted (light warm gray) */}
        <WhyRice />        {/* default (white) */}
        <About />          {/* dark (charcoal) */}
        <Contact />        {/* default (white) */}
      </main>
      <Footer />
    </>
  )
}

export default App
```

**Visual rhythm**: dark → white → muted → white → dark → white → dark footer. Good alternation.

- **GOTCHA**: Keep both the named export `export function App()` AND the `export default App` — main.tsx uses default import.
- **VALIDATE**: `pnpm build && pnpm lint`

---

### Task 5: UPDATE `src/components/layout/Footer.tsx` — Real contact info

**IMPLEMENT** these changes:

1. **Remove social links array and rendering.** Delete the `socialLinks` const and the entire social links `<div>` in the Brand Column.
2. **Update phone**: Replace `+63 (XXX) XXX-XXXX` with `+1 (206) 595-7831` and make it a clickable link: `<a href="tel:+12065957831" className="transition-colors hover:text-white">+1 (206) 595-7831</a>`
3. **Update location**: Replace `Philippines` with `San Carlos City, Negros Occidental`
4. **Verify email**: Already shows `sales@biobuildsystems.com` — confirm it's correct.
5. **Remove unused imports**: `Facebook`, `Instagram` from lucide-react (after removing social links)

- **GOTCHA**: Footer email is already correct (`sales@biobuildsystems.com` with mailto link). Don't change it.
- **GOTCHA**: Remove the entire `socialLinks` const array AND the `<div className="mt-4 flex gap-4">` block that maps over them.
- **VALIDATE**: `pnpm build && pnpm lint`

---

### Task 6: UPDATE copy — Reduce "Philippines" repetition (optional, low priority)

The user noted the site mentions "Philippines" too frequently. Quick scan of current occurrences:

| File | Current Text | Suggested Change |
|------|-------------|------------------|
| `Hero.tsx` L73 | "Sustainable Building Blocks Made from Philippine Rice Husks" | Keep — it's the headline, necessary |
| `Hero.tsx` L78 | "for the Philippine construction industry" | Change to "for the construction industry" |
| `Benefits.tsx` L89 | "real advantages for Philippine builders" | Change to "real advantages for builders" |
| `Benefits.tsx` L43 | "reducing landfill and open burning across the Philippines" | Keep — specific context needed |
| `Product.tsx` L68 | "from Philippine rice mills — 4 million tons" | Change to "from local rice mills — 4 million tons" |
| `Logo.tsx` L31 | "Sustainable building blocks from Philippine rice husks." | Change to "Natural home building systems" (matches logo tagline from PRD §7) |

**GOTCHA**: Don't over-correct. "Philippine" in the main headline is important for SEO and identity. Just remove redundant uses.
- **VALIDATE**: `pnpm build && pnpm lint`

---

### Task 7: VALIDATE — Full build, lint, and visual check

- **VALIDATE**: `pnpm lint` — zero errors
- **VALIDATE**: `pnpm build` — zero errors, successful build
- **VALIDATE**: `pnpm dev` — open in browser and check:

**WhyRice section (#why-rice):**
- [ ] White background (default variant)
- [ ] Stats grid: 4 cards, responsive (1col mobile → 2col tablet → 4col desktop)
- [ ] Comparison table: readable, responsive, honest (CHB wins on strength)
- [ ] "Why not hemp?" callout present
- [ ] CTA links to #about

**About section (#about):**
- [ ] Dark background (charcoal)
- [ ] Mission and Vision cards readable with proper contrast
- [ ] Company story prose is clean and centered
- [ ] CTA links to #contact
- [ ] Gold primary color icons visible on dark bg

**Contact section (#contact):**
- [ ] White background
- [ ] Phone is clickable tel: link
- [ ] Email is clickable mailto: link
- [ ] Location shows "San Carlos City, Negros Occidental"
- [ ] No social media links shown

**Footer:**
- [ ] Phone: +1 (206) 595-7831 (clickable)
- [ ] Email: sales@biobuildsystems.com (clickable)
- [ ] Location: San Carlos City, Negros Occidental
- [ ] No social media icons
- [ ] Quick Links still work

**Section rhythm (scroll full page):**
- [ ] Hero (dark video) → Benefits (white) → Product (muted) → WhyRice (white) → About (dark) → Contact (white) → Footer (dark)
- [ ] Clear visual alternation, no two identical backgrounds adjacent

**Navigation:**
- [ ] All 6 header nav links scroll to correct sections
- [ ] Mobile hamburger menu links work
- [ ] All section CTAs link forward correctly

---

## TESTING STRATEGY

### Unit Tests
No test framework configured. Skip.

### Visual / Manual Testing
All validation is visual + build. Use `pnpm dev` at 375px, 768px, 1280px widths.

### Edge Cases
- [ ] Very long email/phone string doesn't overflow on mobile
- [ ] Comparison table doesn't horizontally overflow on 375px viewport
- [ ] Dark section text is readable (sufficient contrast)
- [ ] Gold primary color readable on both white and dark backgrounds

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
Check all sections at 375px, 768px, 1280px. Verify all navigation links, contact links, and visual rhythm.

---

## ACCEPTANCE CRITERIA

- [ ] `WhyRice.tsx` created with stats grid, comparison table, hemp callout, CTA
- [ ] `About.tsx` created with mission/vision, company story, CTA
- [ ] `Contact.tsx` created with phone, email, location (no social, no form)
- [ ] All three wired into App.tsx replacing PlaceholderSections
- [ ] Footer updated: real phone (+1 206.595.7831), location (San Carlos City), no social links
- [ ] Section variant rhythm correct: dark → white → muted → white → dark → white
- [ ] Comparison table is honest (CHB wins on compressive strength)
- [ ] "Philippines" repetition reduced in supporting copy
- [ ] Phone and email are clickable links (tel:, mailto:)
- [ ] `pnpm build` passes with zero errors
- [ ] `pnpm lint` passes with zero errors
- [ ] Fully responsive: mobile (375px), tablet (768px), desktop (1280px)
- [ ] No new dependencies added
- [ ] Named exports, TypeScript, all conventions followed

---

## COMPLETION CHECKLIST

- [ ] Task 1: WhyRice.tsx created
- [ ] Task 2: About.tsx created
- [ ] Task 3: Contact.tsx created
- [ ] Task 4: App.tsx wired up (PlaceholderSection removed)
- [ ] Task 5: Footer.tsx updated with real contact info
- [ ] Task 6: Copy tone pass (reduce Philippines repetition)
- [ ] Task 7: Full validation (lint + build + visual at 3 breakpoints)

---

## NOTES

### Content Philosophy
Per PRD §6 tone: "Professional but approachable — not academic or overly technical. Confident. Sustainability-focused without being preachy — lead with practical benefits."

All copy should be scannable (short paragraphs, clear headers) and mobile-optimized (most visitors are on mobile).

### Section Rhythm Decision
The current App.tsx had `variant="muted"` on WhyRice placeholder, but this creates muted→muted back-to-back with Product. Changed to `variant="default"` (white) for proper alternation: Product (muted) → WhyRice (white) → About (dark).

### "Philippines" Tone
User said "you don't have to mention the Philippines as much as you do." The headline keeps it (SEO/identity), but supporting copy drops redundant uses. Location specificity moved to San Carlos City, Negros Occidental.

### Why No Contact Form
PRD §5.6 explicitly states: "No form in MVP — just direct contact info." The Contact section is intentionally simple: phone, email, location.

### Image Usage in About Section
Available photos from `src/assets/index.ts` could be used for visual interest in the About section. Consider using one of the construction/block photos as a background or inline image. However, minimal is fine for MVP — clean prose + cards.

### Existing Why Rice Plan
There's an existing plan at `.agents/plans/why-rice-husks-section.md` with detailed content. This plan supersedes it with updated contact info, section rhythm decisions, and all three sections combined.

### Confidence Score: 9/10
All patterns are well-established. Content is clearly specified in PRD. No new dependencies. Main risk is subjective copy quality and visual tuning.
