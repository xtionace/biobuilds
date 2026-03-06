# Feature: Phase 8 — Content Enhancement (Full Service Messaging)

The following plan should be complete, but validate documentation and codebase patterns before implementing.

Pay special attention to exact string matching when editing inline JSX text. Use `replace_string_in_file` with at least 3-5 lines of surrounding context to make matches unambiguous. Use `multi_replace_string_in_file` for independent edits within the same task.

## Feature Description

Update all marketing copy across the BioBuilds site to reposition the company from "eco block manufacturer" to "natural home building systems company." The current copy narrowly focuses on ricecrete blocks. The business reality is broader: complete turnkey home builds, bamboo structural framing, cast-in-place ecocrete, Bingo Roof insulation, Cool Rain luxury lime plaster, treated bamboo, and training courses.

This is a **copy-only update** — no new sections, pages, components, or structural changes. Only text strings in existing JSX are modified.

## User Story

As a **visitor to biobuildsystems.com**
I want to **understand the full range of what BioBuilds offers**
So that I can **contact them about complete builds, materials, training, or partnerships — not just blocks**

## Problem Statement

The current site copy positions BioBuilds as "a company that makes eco blocks." The Hero says "Sustainable Building Blocks," Benefits asks "Why Choose Eco Blocks?", Product section is titled "The Eco Block," and the Product CTA says "Contact for Pricing." This undersells BioBuilds' actual capabilities (turnkey home construction, bamboo, ecocrete, insulation, plaster, training) and limits the types of leads the site generates.

## Solution Statement

Update text content across 5 marketing sections (Hero, Benefits, Product, About, Contact) to reframe BioBuilds around its tagline **"Natural Home Building Systems."** Eco blocks become one component of a complete system that includes bamboo framing, ecocrete walls, insulation, and construction services.

## Feature Metadata

**Feature Type**: Enhancement (content)
**Estimated Complexity**: Medium
**Primary Systems Affected**: 5 section files in `src/sections/`
**Dependencies**: None — all text is hardcoded inline in JSX. Marketing sections have no `_ceb` translations.

---

## CONTEXT REFERENCES

### Business Context — MUST READ BEFORE IMPLEMENTING

- `.ai/reference/business-context.md` — **Full service catalog, target customers, differentiators, and content implications.** Canonical source for what BioBuilds does. Read the entire document.

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

| File | Lines of Interest | What to Look For |
|------|-------------------|------------------|
| `src/sections/Hero.tsx` | Full file (107 lines) | Badge (L76), h1 (L81-82), description (L85-88), CTAs (L91-100) |
| `src/sections/Benefits.tsx` | Full file (133 lines) | `benefits` array (L30-82), h2 (L89), description (L92-95), CTA (L119-122) |
| `src/sections/Product.tsx` | Full file (263 lines) | Badge (L143), h2 (L146), description (L149-151), CTA (L258) |
| `src/sections/About.tsx` | Full file (~107 lines) | Description (L33-35), Mission (L51-53), "Why We Exist" P2 (L91-95) |
| `src/sections/Contact.tsx` | Lines 24-31 | Description paragraph (L27-29) |

### Files NOT to Change

- `src/sections/CourseBanner.tsx` — Already says "Design & Build with Natural Materials" — good as-is.
- `src/sections/WhyRice.tsx` — The "Why Rice Husks?" content is still accurate and important. No changes needed.
- `src/sections/MediaShowcase.tsx` — Video showcase, no copy changes needed.
- `src/pages/CourseSelectionPage.tsx` — Course-level copy is accurate.
- `src/data/courses.ts` — Changing course titles would require updating `_ceb` fields across all building modules — out of scope.
- `src/data/i18n/` — No changes needed. Marketing sections have no Cebuano translations.

### Design & Style References

- `.ai/docs/style-guide.md` — Brand voice: "Professional but approachable, confident, sustainability-focused without being preachy, Philippine-proud"
- `.ai/docs/design-principles.md` — Section V (Marketing Page Patterns), Section I (Core Design Philosophy)
- `.ai/PRD.md` (Section 6: Content Strategy) — Key messages and tone of voice

### Patterns to Follow

**Tone:** Professional but approachable. Lead with practical benefits (comfort, cost, durability). Sustainability is the bonus, not the pitch.

**Product/Service Names — Use These Exactly:**
- "eco blocks" / "ricecrete blocks" (the block product)
- "ecocrete" / "ricecrete" (cast-in-place wall material)
- "Bingo Roof" (insulation system — brand name, capitalize both words)
- "Cool Rain" (luxury lime plaster — brand name, capitalize both words)
- "bamboo" (structural framing material, lowercase)
- "natural building systems" or "natural home building systems" (the organizing concept)

**North Star Phrase:** "Natural home building systems"

**What NOT to Mention:**
- US export plans (too early)
- Kenaf / kenafcrete (planned, not operational)
- Specific pricing or cost figures
- Treated bamboo sales as a standalone product (too granular)

**What to Soft-Pedal:**
- Cool Rain / luxury lime plaster — mention in About only, still developing
- Bingo Roof — can mention in Benefits thermal card, it's a real product

**What to Emphasize:**
- Complete home builds (key differentiator)
- Eco blocks as ONE component of a system
- Bamboo framing (core structural material)
- Cast-in-place ecocrete (distinguishes from block-only)
- Training / courses (already exist)

---

## IMPLEMENTATION PLAN

### Phase 1: Hero — Reframe the First Impression
The hero is the most important text on the site. Shift from "we make blocks" to "we design and build natural homes."

### Phase 2: Benefits — Broaden Beyond Blocks
Reframe from "Why Choose Eco Blocks?" to "Why Build Naturally?" and update select benefit card descriptions.

### Phase 3: Product — Expand to Building Systems
Keep eco blocks as primary showcase but reframe the section header to encompass the full material palette.

### Phase 4: About — Refine with Specifics
Already has the best framing. Add specific material/product mentions.

### Phase 5: Contact — Open the Door Wider
Broaden the invitation to cover builds, materials, training, and partnerships.

### Phase 6: Validation
Build, lint, visual check.

---

## STEP-BY-STEP TASKS

IMPORTANT: Execute every task in order, top to bottom. Each task is atomic and independently testable.

---

### Task 1: UPDATE `src/sections/Hero.tsx` — Reframe headline and description

**READ FIRST:** `.ai/reference/business-context.md`, then `src/sections/Hero.tsx`

**IMPLEMENT 3 text changes** (use `multi_replace_string_in_file`):

#### 1a. Badge (line ~76)

**Current:**
```
Sustainable · Affordable · Philippine-Made
```

**New:**
```
Natural Building · Complete Homes · Philippine-Made
```

#### 1b. h1 headline (lines ~81-82)

**Current:**
```
Sustainable Building Blocks Made from Philippine Rice Husks
```

**New:**
```
Natural Home Building Systems from the Philippines
```

**RATIONALE:** Leads with the north star concept. Under 10 words. Geographically anchored. No jargon.

#### 1c. Description paragraph (lines ~85-88)

**Current:**
```jsx
          BioBuilds produces eco-friendly ricecrete blocks — turning abundant
          agricultural waste into high-performance, affordable building materials
          for the construction industry.
```

**New:**
```jsx
          BioBuilds designs and builds comfortable, naturally cool homes
          using bamboo, ecocrete, and rice-husk eco blocks — turning
          Philippine agricultural waste into complete, high-performance
          building systems.
```

**RATIONALE:** Mentions all three core materials. Leads with "designs and builds" (service, not just product). "Naturally cool" echoes the About section's cooling message.

**DO NOT CHANGE:** CTA button text ("Courses", "Learn More") or their link targets.

**VALIDATE:** `pnpm build`

---

### Task 2: UPDATE `src/sections/Benefits.tsx` — Broaden section framing

**READ FIRST:** `src/sections/Benefits.tsx`

**IMPLEMENT 6 text changes:**

#### 2a. Section heading h2 (line ~89)

**Current:**
```
Why Choose Eco Blocks?
```

**New:**
```
Why Build Naturally?
```

#### 2b. Section description (lines ~92-95)

**Current:**
```jsx
            Ricecrete building blocks deliver real advantages for builders —
            better performance, lower cost, and a smaller environmental
            footprint.
```

**New:**
```jsx
            Natural building systems deliver real advantages — better
            comfort, lower costs, and a smaller environmental footprint
            than conventional construction.
```

#### 2c. "Affordable" card description (line ~34-35)

**Current:**
```
"Lower material and labor costs compared to traditional concrete hollow blocks, making sustainable building accessible."
```

**New:**
```
"Natural homes cost less to build and run — bamboo framing, ecocrete walls, and eco blocks reduce both material and long-term energy costs."
```

#### 2d. "Thermal Insulation" card description (line ~44-45)

**Current:**
```
"Superior thermal performance keeps interiors cooler in tropical heat, cutting energy costs for cooling."
```

**New:**
```
"Rice-husk walls and Bingo Roof insulation keep interiors dramatically cooler in tropical heat — cutting the need for air conditioning."
```

#### 2e. "Fast Assembly" card description (line ~59-60)

**Current:**
```
"Larger block dimensions and lighter weight reduce construction time by up to 30% versus traditional CHB."
```

**New:**
```
"Dry-fit eco blocks and prefabricated bamboo framing cut construction time by up to 30% compared to conventional methods."
```

#### 2f. Benefits CTA button (line ~121)

**Current:**
```
See Our Product
```

**New:**
```
Explore Our Systems
```

**DO NOT CHANGE:** Card titles ("Affordable", "Sustainable", etc.), icons, or card structure. Leave the following 5 card descriptions as-is (they apply to the natural building system broadly enough already):
- "Sustainable" — already about rice husks generally
- "Fire Resistant" — already about lime-based composition
- "Bug Resistant" — already about alkaline materials
- "Lightweight" — already about the blocks (still accurate)
- "Carbon Negative" — already about curing process

**VALIDATE:** `pnpm build`

---

### Task 3: UPDATE `src/sections/Product.tsx` — Expand to building systems

**READ FIRST:** `src/sections/Product.tsx`

**IMPLEMENT 3 text changes:**

#### 3a. Badge (line ~143)

**Current:**
```
Ricecrete Technology
```

**New:**
```
Our Technology
```

#### 3b. h2 heading (line ~146)

**Current:**
```
The Eco Block
```

**New:**
```
Our Building Systems
```

#### 3c. Description paragraph (lines ~149-151)

**Current:**
```jsx
          High-performance building blocks made from rice husks and lime — a
          sustainable, affordable alternative to traditional concrete hollow
          blocks.
```

**New:**
```jsx
          A complete natural building approach — from bamboo structural
          framing and cast-in-place ecocrete walls to interlocking eco
          blocks and Bingo Roof insulation. Every component designed to
          work together.
```

#### 3d. CTA button text (line ~258)

**Current:**
```
Contact for Pricing
```

**New:**
```
Start Your Project
```

**DO NOT CHANGE:**
- `manufacturingSteps` array — describes block manufacturing, still the core product
- `dryFitAdvantages` array — describes block assembly, specific and accurate
- "How They're Made" h3 — correctly scoped to block manufacturing; reads well after broader intro
- "Dry-Fit Construction" h3 and intro text — correctly describes eco block assembly
- Photo gallery images or alt text
- Any structural JSX or layout

**VALIDATE:** `pnpm build`

---

### Task 4: UPDATE `src/sections/About.tsx` — Add material specifics

**READ FIRST:** `src/sections/About.tsx`

**IMPLEMENT 2 text changes:**

#### 4a. Section description (lines ~33-35)

**Current:**
```jsx
            We design and build natural homes that are cooler, healthier, and
            better for the environment — solving a problem most Filipino
            families don't know they have.
```

**New:**
```jsx
            We design and build natural homes using bamboo, ecocrete, and
            eco blocks — homes that are cooler, healthier, and better for
            the environment.
```

**RATIONALE:** Mentions the three core materials by name. Slightly shorter and more direct. Drops "solving a problem most Filipino families don't know they have" — while clever, it's a bit patronizing and the "Why We Exist" section below already covers the problem statement more effectively.

#### 4b. "Why We Exist" paragraph 2 (lines ~91-95)

**Current:**
```jsx
              BioBuilds uses natural bio-fiber materials to create walls
              that insulate ten times better than
              standard CHB. We design and build homes that stay cool
              naturally.
```

**New:**
```jsx
              BioBuilds uses bamboo framing, cast-in-place ecocrete, and
              rice-husk insulation to create homes that insulate ten times
              better than standard CHB — naturally cool, from walls to
              roof.
```

**RATIONALE:** Replaces vague "natural bio-fiber materials" with the three specific systems. Adds "from walls to roof" to hint at Bingo Roof insulation without a full product pitch.

**DO NOT CHANGE:** Badge ("Our Story"), h2 ("About BioBuilds"), Mission text, Vision text, "Why We Exist" paragraph 1 (the CHB heat problem — it's excellent as-is), or card structure.

**VALIDATE:** `pnpm build`

---

### Task 5: UPDATE `src/sections/Contact.tsx` — Open the door wider

**READ FIRST:** `src/sections/Contact.tsx`

**IMPLEMENT 1 text change:**

#### 5a. Description paragraph (lines ~27-29)

**Current:**
```jsx
              Whether you're planning your first natural home or your next
              construction project, we're here to help you get started.
```

**New:**
```jsx
              Whether you're planning a build, sourcing natural materials,
              or exploring our training courses — we'd love to hear from
              you.
```

**RATIONALE:** Explicitly mentions three inquiry types: builds, materials, training. The current text is decent but doesn't mention training (a real, live product) or materials sourcing. "We'd love to hear from you" is warmer than "we're here to help you get started."

**DO NOT CHANGE:** Badge ("Get In Touch"), h2 ("Let's Build Something Better"), email CTA button, contact info cards, or any form-related elements.

**VALIDATE:** `pnpm build`

---

### Task 6: VALIDATE — Full build and visual verification

**IMPLEMENT:** Run full production build.

```bash
pnpm build
```

If build passes, run lint:

```bash
pnpm lint
```

**MANUAL CHECK (via dev server or Playwright):**
1. Start dev server: `pnpm dev`
2. Navigate to `http://localhost:5173`
3. Scroll through Hero → Benefits → Product → About → Contact
4. Verify all updated text renders correctly
5. Toggle dark mode — verify text remains readable
6. Check mobile viewport (375px) — text wraps cleanly, no overflow
7. Check tablet viewport (768px) — layout still balanced
8. Verify anchor navigation: "Explore Our Systems" button scrolls to `#product`
9. Verify "Start Your Project" button scrolls to `#contact`
10. Check browser console for errors

---

## TESTING STRATEGY

### Unit Tests
Not applicable — copy-only change, no logic modifications.

### Integration Tests
Not applicable — no behavioral changes.

### Visual Verification
| Viewport | Check |
|----------|-------|
| Desktop (1440px) | All sections render with updated copy, proper line breaks |
| Tablet (768px) | Layout balanced, text doesn't overflow containers |
| Mobile (375px) | Text wraps cleanly, no horizontal scroll |
| Dark mode | Text readable on dark backgrounds across all sections |

### Edge Cases
- Hero headline doesn't wrap awkwardly at tablet width (~768px)
- Product description (now 4 lines instead of 3) doesn't overflow its container
- Benefits cards with updated descriptions don't grow taller than siblings
- "Explore Our Systems" CTA still scrolls to `#product` section correctly

---

## VALIDATION COMMANDS

### Level 1: Syntax & Types
```bash
pnpm build
```
Runs `tsc -b && vite build` — catches TypeScript errors and build failures.

### Level 2: Lint
```bash
pnpm lint
```

### Level 3: Manual Validation
1. `pnpm dev` → open `http://localhost:5173`
2. Full scroll-through at desktop, tablet, mobile
3. Dark mode toggle
4. All anchor links functional
5. Browser console clean

---

## ACCEPTANCE CRITERIA

- [ ] Hero headline communicates "natural home building systems" — not just blocks
- [ ] Hero description mentions bamboo, ecocrete, and eco blocks by name
- [ ] Benefits h2 is no longer block-specific ("Why Build Naturally?" not "Why Choose Eco Blocks?")
- [ ] Benefits description references natural building systems broadly
- [ ] 3 benefit cards (Affordable, Thermal, Fast Assembly) updated with broader system references
- [ ] Benefits CTA reads "Explore Our Systems" (still links to `#product`)
- [ ] Product badge and h2 encompass the full material palette
- [ ] Product description mentions bamboo, ecocrete, blocks, and insulation
- [ ] Product CTA reads "Start Your Project" (still links to `#contact`)
- [ ] About description mentions specific materials (bamboo, ecocrete, eco blocks)
- [ ] About "Why We Exist" paragraph mentions specific systems instead of "bio-fiber materials"
- [ ] Contact description mentions builds, materials, and training as inquiry types
- [ ] `pnpm build` passes with zero errors
- [ ] `pnpm lint` passes with zero errors
- [ ] All text renders correctly at desktop (1440px), tablet (768px), and mobile (375px)
- [ ] Dark mode displays all updated text with proper contrast
- [ ] No browser console errors
- [ ] No Cebuano translations broken (marketing sections have none)
- [ ] Brand tone maintained: professional, confident, Philippine-proud, not preachy
- [ ] All anchor navigation links still function correctly

---

## COMPLETION CHECKLIST

- [ ] Task 1: Hero.tsx — 3 text strings updated
- [ ] Task 2: Benefits.tsx — 6 text strings updated
- [ ] Task 3: Product.tsx — 4 text strings updated
- [ ] Task 4: About.tsx — 2 text strings updated
- [ ] Task 5: Contact.tsx — 1 text string updated
- [ ] Task 6: `pnpm build` passes
- [ ] Task 6: `pnpm lint` passes
- [ ] Task 6: Visual verification at 3 viewports + dark mode
- [ ] Task 6: Anchor navigation verified
- [ ] All acceptance criteria met

---

## NOTES

### Copy Guidance — Emphasis vs. Soft-Pedal Matrix

| Topic | Treatment | Where |
|-------|-----------|-------|
| **Complete home builds** | **Emphasize** — key differentiator | Hero description, About |
| **Eco blocks** | Prominent but as ONE component | Hero, Benefits, Product |
| **Bamboo framing** | Mention by name | Hero, Benefits (Affordable, Fast), About, Product |
| **Cast-in-place ecocrete** | Mention — distinguishes from block-only | Hero, About (Why We Exist), Product |
| **Bingo Roof insulation** | Mention in Benefits thermal card + Product intro | Benefits, Product |
| **Cool Rain lime plaster** | Don't mention | — |
| **Kenaf / kenafcrete** | **Do NOT mention** — planned, not operational | — |
| **US export** | **Do NOT mention** — too early | — |
| **Training** | Mention in Contact CTA — courses already exist | Contact |
| **Treated bamboo sales** | Don't mention specifically — too granular | — |

### Tone Reminders
- Lead with comfort, cost, durability → sustainability is the bonus
- "Natural home building systems" is the north star phrase
- Avoid jargon: say "naturally cool homes" not "superior R-value thermal envelope"
- Keep sentences punchy — these are marketing sections, not documentation
- Don't oversell developing products — distinguish current vs. coming soon

### What Changed vs. Existing Plan

This plan supersedes `.ai/plans/content-enhancement.md`. Key differences:
- **Updated to current codebase state** — the Contact section description was already partially improved since the original plan was written
- **Exact current strings provided** for each replacement (verified against live files)
- **Line numbers verified** against current file state (with uncommitted Phase 7 changes)
- **More specific copy** — final recommended text provided, not "suggested" alternatives
- **Benefits CTA update added** — "See Our Product" → "Explore Our Systems" (missed in original plan)
- **Product CTA update added** — "Contact for Pricing" → "Start Your Project" (mentioned but not detailed in original plan)
- **Cool Rain removed from scope** — original plan suggested mentioning in About; too early for marketing copy

### Total Changes Summary

| File | Strings Changed | Type of Change |
|------|----------------|---------------|
| `Hero.tsx` | 3 | Badge, h1, description |
| `Benefits.tsx` | 6 | h2, description, 3 card descriptions, CTA button |
| `Product.tsx` | 4 | Badge, h2, description, CTA button |
| `About.tsx` | 2 | Description, "Why We Exist" P2 |
| `Contact.tsx` | 1 | Description |
| **Total** | **16** | Text-only, no structural JSX changes |
