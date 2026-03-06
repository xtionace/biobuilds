# Feature: Content Enhancement — Full Service Messaging

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to exact string matching when editing inline JSX text. Use `replace_string_in_file` with enough surrounding context to make matches unambiguous.

## Feature Description

Update all marketing copy across the BioBuilds site to reflect the company's full scope as a **natural building systems company** — not just an eco block manufacturer. The current copy focuses narrowly on ricecrete blocks. The reality is much broader: complete home builds, bamboo structural framing, cast-in-place ecocrete, Bingo Roof insulation systems, Cool Rain luxury lime plaster, treated bamboo sales, training, and future kenafcrete/US export plans.

## User Story

As a **visitor to biobuildsystems.com**
I want to **understand the full range of what BioBuilds offers**
So that I can **contact them about complete builds, materials, training, or partnerships — not just blocks**

## Problem Statement

The current site copy positions BioBuilds as "a company that makes eco blocks." The Hero says "Sustainable Building Blocks," Benefits asks "Why Choose Eco Blocks?", Product covers only "The Eco Block," and Contact invites inquiries about "eco blocks for your next project." This significantly undersells BioBuilds' actual capabilities and limits the types of leads the site generates.

## Solution Statement

Update text content across 5 marketing sections (Hero, Benefits, Product, About, Contact) to reframe BioBuilds around its tagline "Natural Home Building Systems." Position eco blocks as one component of a complete building system that includes bamboo framing, ecocrete walls, insulation, luxury finishes, and turnkey construction services. This is a **copy-only update** — no new sections, pages, or structural changes.

## Feature Metadata

**Feature Type**: Enhancement (content)
**Estimated Complexity**: Medium
**Primary Systems Affected**: `src/sections/Hero.tsx`, `src/sections/Benefits.tsx`, `src/sections/Product.tsx`, `src/sections/About.tsx`, `src/sections/Contact.tsx`
**Dependencies**: None — all text is hardcoded inline in JSX. No data files, no i18n fields affected (marketing sections have no `_ceb` translations).

---

## CONTEXT REFERENCES

### Business Context — MUST READ BEFORE IMPLEMENTING

- `.ai/reference/business-context.md` — **Full service catalog, target customers, differentiators, and content implications.** This is the canonical source for what BioBuilds does. Read the entire document before writing any copy.

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

- `src/sections/Hero.tsx` (lines 76-100) — Hero badge, h1, description, CTAs. All inline JSX.
- `src/sections/Benefits.tsx` (lines 29-82, 88-118) — Benefits data array (8 items) at module level + heading/description in JSX.
- `src/sections/Product.tsx` (lines 42-93, 126-239) — Manufacturing steps array, dry-fit advantages array, heading/description/CTA in JSX.
- `src/sections/About.tsx` (lines 21-83) — Badge, heading, description, mission, vision, "why we exist" paragraphs. All inline.
- `src/sections/Contact.tsx` (lines 71-77) — Badge, heading, description. All inline.

### Files NOT to Change

These files already convey the broader scope well enough, or have Cebuano translations that would need parallel updates:

- `src/sections/CourseBanner.tsx` — Already says "Design & Build with Natural Materials" — good as-is.
- `src/pages/CourseSelectionPage.tsx` — Course-level copy is already accurate.
- `src/data/courses.ts` — Course/module titles and descriptions are accurate. Changing these would require updating `_ceb` fields on all building modules/lessons, which is out of scope.
- `src/data/i18n/ceb/ui-strings.ts` — No changes needed.

### Design & Style References

- `.ai/docs/style-guide.md` — Brand voice: "Professional but approachable, confident, sustainability-focused without being preachy, Philippine-proud"
- `.ai/docs/design-principles.md` — Section V (Marketing Page Patterns), Section I (Core Design Philosophy)
- `.ai/PRD.md` (Section 6: Content Strategy) — Key messages priority order, tone of voice guidelines

### Patterns to Follow

**Tone:** Professional but approachable. Lead with practical benefits (comfort, cost, durability). Sustainability is the bonus, not the pitch.

**Naming:** Use product/service brand names naturally:
- "Bingo Roof" (insulation system)
- "Cool Rain" (luxury lime plaster)
- "eco blocks" / "ricecrete blocks" (the block product)
- "ecocrete" / "ricecrete" (cast-in-place material)
- "kenafcrete" (when referencing future plans)

**Differentiation language:** "Natural home building systems" — systems, not products. BioBuilds designs, builds, and trains.

**What NOT to do:**
- Don't mention US export plans on the site (too early)
- Don't overstate kenaf farming (planned, not operational)
- Don't make Bingo Roof or Cool Rain sound like they're fully launched if they're still developing
- Don't change any heading hierarchy (`h1`, `h2`, `h3` levels stay the same)
- Don't add new JSX elements — only update existing text strings

---

## IMPLEMENTATION PLAN

### Phase 1: Hero Section — Reframe the First Impression

The hero is the single most important text on the site. Shift from "we make blocks" to "we build natural homes."

### Phase 2: Benefits Section — Broaden Beyond Blocks

Reframe "Why Choose Eco Blocks?" to "Why Choose Natural Building?" and update benefit descriptions to reference the broader system (insulation, bamboo, complete builds) while keeping eco blocks as a key element.

### Phase 3: Product Section — Expand to Building Systems

Keep eco blocks as the primary product showcase but add context about the broader building system: bamboo framing, cast-in-place ecocrete, Bingo Roof insulation. The section heading can evolve from "The Eco Block" to something that encompasses the full material palette.

### Phase 4: About Section — Refine with Specifics

The About section already has the best framing ("We design and build natural homes"). Refine by mentioning specific products/services: treated bamboo, ecocrete, insulation, lime plaster.

### Phase 5: Contact Section — Open the Door Wider

Change the narrow "eco blocks for your next project" to invite inquiries about builds, materials, training, and partnerships.

### Phase 6: Validation

Build, check for errors, verify nothing is broken.

---

## STEP-BY-STEP TASKS

IMPORTANT: Execute every task in order, top to bottom. Each task is atomic and independently testable.

### Task 1: UPDATE `src/sections/Hero.tsx` — Reframe headline and description

**READ FIRST:** `.ai/reference/business-context.md`, `src/sections/Hero.tsx` (lines 76-100)

**IMPLEMENT:** Update these 3 text strings:

1. **Badge** (line ~76): Change from `"Sustainable · Affordable · Philippine-Made"` to something that signals systems/builds, not just blocks. 
   - Suggested: `"Natural Building · Complete Homes · Philippine-Made"`

2. **h1 headline** (line ~80-82): Change from `"Sustainable Building Blocks Made from Philippine Rice Husks"` to a headline that leads with the building systems concept.
   - Suggested: `"Natural Home Building Systems from the Philippines"`
   - Alt: `"Build Naturally — From Foundation to Finish"`

3. **Description paragraph** (line ~85-88): Change from the eco-block-only description to one that captures the full scope.
   - Suggested: `"BioBuilds designs and builds comfortable, naturally cool homes using bamboo, ecocrete, and rice-husk eco blocks — turning Philippine agricultural waste into complete, high-performance building systems."`

**DO NOT CHANGE:** CTA button text ("Courses", "Learn More") or their link targets.

**GOTCHA:** The h1 must remain a single heading element. Keep it concise (under ~12 words for impact).

**VALIDATE:** `pnpm build`

---

### Task 2: UPDATE `src/sections/Benefits.tsx` — Broaden section framing

**READ FIRST:** `src/sections/Benefits.tsx` (lines 29-95, 88-118)

**IMPLEMENT:** Update these text strings:

1. **h2 heading** (line ~90): Change from `"Why Choose Eco Blocks?"` to something encompassing the full building system.
   - Suggested: `"Why Build Naturally?"`

2. **Description paragraph** (line ~92-95): Change from eco-block-specific to system-wide.
   - Suggested: `"Natural building systems deliver real advantages — better comfort, lower costs, and a smaller environmental footprint than conventional construction."`

3. **Benefit card descriptions** (lines ~29-82): Update the descriptions to reference the broader system where natural. Key changes:
   - **"Affordable"**: Mention complete builds, not just blocks vs CHB.
   - **"Thermal Insulation"**: Reference Bingo Roof insulation alongside block insulation.
   - **"Fast Assembly"**: Reference dry-fit blocks AND bamboo framing speed.
   - Other cards (Sustainable, Fire Resistant, Bug Resistant, Lightweight, Carbon Negative) can stay mostly the same — they apply to the materials regardless.

**DO NOT CHANGE:** Benefit card titles (keep "Affordable", "Sustainable", etc.), icons, or the CTA button text/target.

**VALIDATE:** `pnpm build`

---

### Task 3: UPDATE `src/sections/Product.tsx` — Expand to building systems

**READ FIRST:** `src/sections/Product.tsx` (lines 42-93, 126-239)

**IMPLEMENT:** Update these text strings:

1. **Badge** (line ~126): Change from `"Ricecrete Technology"` to something broader.
   - Suggested: `"Building Systems"`
   - Alt: `"Our Technology"`

2. **h2 heading** (line ~128): Change from `"The Eco Block"` to something that encompasses the material palette.
   - Suggested: `"Our Building Systems"`
   - Alt: `"The Materials"`

3. **Description paragraph** (line ~130-133): Expand from block-only to system overview.
   - Suggested: `"A complete natural building system — from bamboo structural framing and cast-in-place ecocrete walls to interlocking eco blocks and Bingo Roof insulation. Every component designed to work together."`

4. **"How They're Made" section** (line ~181): This can stay as-is — it specifically describes block manufacturing, which is still the core product. The section title "How They're Made" works fine in context after the broader intro.

5. **"Dry-Fit Construction" intro text** (line ~210-211): This is block-specific content and should stay as-is — it correctly describes the eco block assembly method.

6. **CTA button** (line ~239): Consider changing from `"Contact for Pricing"` to `"Get in Touch"` or `"Start Your Project"` — something less transactional and more inviting.

**DO NOT CHANGE:** Manufacturing steps data, dry-fit advantages data, photo gallery, or any structural JSX.

**VALIDATE:** `pnpm build`

---

### Task 4: UPDATE `src/sections/About.tsx` — Add service specifics

**READ FIRST:** `src/sections/About.tsx` (lines 21-83)

**IMPLEMENT:** The About section already has the best framing. Make targeted refinements:

1. **Description paragraph** (line ~25-28): Currently good. Consider a subtle expansion mentioning bamboo and ecocrete by name.
   - Current: `"We design and build natural homes that are cooler, healthier, and better for the environment — solving a problem most Filipino families don't know they have."`
   - Suggested: Keep as-is or refine to: `"We design and build natural homes using bamboo, ecocrete, and eco blocks — homes that are cooler, healthier, and better for the environment."`

2. **"Why We Exist" paragraph 2** (line ~80-83): Currently says "natural bio-fiber materials." Make it more specific.
   - Current: `"BioBuilds uses natural bio-fiber materials to create walls that insulate ten times better than standard CHB. We design and build homes that stay cool naturally."`
   - Suggested: `"BioBuilds uses bamboo framing, cast-in-place ecocrete, and rice-husk insulation to create homes that insulate ten times better than standard CHB — naturally cool, from walls to roof."`

3. **Mission text** (line ~44-47): Consider mentioning the building systems approach.
   - Current: `"To design and build comfortable, natural homes that keep families cooler — proving that sustainable construction can be affordable, accessible, and better for your health."`
   - Suggested: Keep as-is — it's already excellent and appropriately broad.

**DO NOT CHANGE:** Badge, h2, section structure, mission card title, vision card text (vision is aspirational and should stay abstract).

**VALIDATE:** `pnpm build`

---

### Task 5: UPDATE `src/sections/Contact.tsx` — Open the door wider

**READ FIRST:** `src/sections/Contact.tsx` (lines 71-77)

**IMPLEMENT:** Update the section description only:

1. **Description paragraph** (line ~75-77): Change from eco-block-only framing to broader invitation.
   - Current: `"Ready to explore eco blocks for your next project? We'd love to hear from you."`
   - Suggested: `"Whether you're planning a build, sourcing materials, or want to learn more about natural construction — we'd love to hear from you."`

**DO NOT CHANGE:** Badge ("Get In Touch"), h2 ("Contact Us"), form labels, placeholders, error/success messages, contact info cards, social links.

**VALIDATE:** `pnpm build`

---

### Task 6: VALIDATE — Full build and verification

**IMPLEMENT:** Run full build to ensure all changes compile cleanly.

**VALIDATE:**
```bash
pnpm build
```

**MANUAL CHECK:**
- Open `http://localhost:5173` (or dev server port)
- Scroll through hero → benefits → product → about → contact
- Verify all updated text renders correctly
- Check dark mode — text should remain readable
- Check mobile (375px) — text should wrap cleanly
- Verify no console errors

---

## TESTING STRATEGY

### Unit Tests
No dedicated unit tests needed — this is a copy-only change with no logic modifications.

### Integration Tests
Not applicable — no behavioral changes.

### Visual Verification
- Desktop (1440px): All sections render with updated copy
- Mobile (375px): Text wraps cleanly, no overflow
- Dark mode: Text remains readable on dark backgrounds
- Tablet (768px): Layout still balanced

### Edge Cases
- Long text doesn't break card layouts in Benefits section
- Hero headline doesn't wrap awkwardly at tablet widths
- Product description doesn't overflow its container

---

## VALIDATION COMMANDS

### Level 1: Syntax & Types
```bash
pnpm build
```
This runs `tsc -b && vite build` — catches TypeScript errors and build failures.

### Level 2: Lint
```bash
pnpm lint
```

### Level 3: Manual Validation
1. Start dev server: `pnpm dev`
2. Navigate to `http://localhost:5173`
3. Scroll through all sections — verify updated copy
4. Toggle dark mode — verify readability
5. Resize to mobile (375px) — verify no overflow
6. Check browser console for errors

---

## ACCEPTANCE CRITERIA

- [ ] Hero headline communicates "natural building systems" not just "blocks"
- [ ] Hero description mentions bamboo, ecocrete, and eco blocks
- [ ] Benefits section heading is no longer block-specific
- [ ] Benefits descriptions reference broader building system where appropriate
- [ ] Product section heading encompasses the full material palette
- [ ] Product description mentions bamboo, ecocrete, blocks, and insulation
- [ ] Contact description invites inquiries about builds, materials, and training
- [ ] About section mentions specific materials/products by name
- [ ] `pnpm build` passes with zero errors
- [ ] All text renders correctly at desktop, tablet, and mobile widths
- [ ] Dark mode displays all updated text with proper contrast
- [ ] No console errors in browser
- [ ] No Cebuano translations broken (marketing sections have none)
- [ ] Brand tone maintained: professional, confident, Philippine-proud, not preachy

---

## COMPLETION CHECKLIST

- [ ] All 5 section files updated
- [ ] Each task validated with `pnpm build`
- [ ] Manual visual verification at 3 viewports (desktop, tablet, mobile)
- [ ] Dark mode verified
- [ ] No regressions in existing functionality
- [ ] Acceptance criteria all met
- [ ] Code reviewed for quality and consistency

---

## NOTES

### Copy Guidance — What To Emphasize vs. Soft-Pedal

| Topic | How to Treat |
|-------|-------------|
| **Complete home builds** | Emphasize — this is the key differentiator |
| **Eco blocks** | Prominent but as ONE component, not the whole story |
| **Bamboo framing** | Mention by name — it's core to the build system |
| **Cast-in-place ecocrete** | Mention — distinguishes from block-only |
| **Bingo Roof insulation** | Can mention in Benefits thermal card — it's a current product |
| **Cool Rain lime plaster** | Optional mention in About — still developing |
| **Treated bamboo sales** | Don't mention specifically — too granular for marketing copy |
| **Kenaf / kenafcrete** | Do NOT mention — planned, not operational |
| **US export** | Do NOT mention — too early |
| **Training** | Mention in Contact CTA — courses already exist |

### Tone Reminders
- Lead with comfort, cost, durability → sustainability is the bonus
- "Natural home building systems" is the north star phrase
- Avoid jargon: say "naturally cool homes" not "superior R-value thermal envelope"
- Keep sentences punchy — these are marketing sections, not documentation
