# Feature: Finish Phase 1.5 — Look & Feel Polish

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Complete the remaining Phase 1.5 items from the PRD to fully establish BioBuilds' brand identity and visual foundation. Most of the heavy lifting (hero video background, Logo component, favicon, meta tags, Section variants, asset pipeline) was already done in prior work. What remains is **color palette correction**, **section background rhythm verification**, **CTA button audit**, and a final consistency pass — ensuring the visual foundation is solid before building the remaining Phase 2 content sections.

## User Story

As a visitor to the BioBuilds website
I want to see a polished, brand-consistent site with warm gold accents, professional typography, and clear visual hierarchy
So that I immediately perceive BioBuilds as a credible, established building materials company

## Problem Statement

Phase 1.5 is ~70% complete. The hero video, Logo component, favicon, meta tags, Inter font, Section variant system, and .gitignore updates are all done. However:

1. **Color palette misalignment** — `--primary` is `oklch(0.50 0.12 75)` ≈ #8A5700 (too dark, too saturated) instead of brand gold #9E7A38 ≈ `oklch(0.60 0.095 80)`. `--foreground` is `oklch(0.20 0.005 75)` ≈ #171614 (near-black) instead of brand charcoal #3C3C3C ≈ `oklch(0.356 0.000 90)`.
2. **Section rhythm incomplete** — Benefits uses `variant="default"` (white bg), Product uses `variant="muted"`, but the alternating pattern isn't fully realized. MediaShowcase exists but isn't wired into App.tsx.
3. **CTA buttons may not match corrected palette** — After fixing `--primary`, buttons using `bg-primary` will automatically update, but hover/focus states and the Hero outline button need verification.
4. **Footer email mismatch** — Footer shows `info@biobuilds.ph` but PRD specifies `sales@biobuildsystems.com`.

## Solution Statement

1. Correct the CSS custom properties in `src/index.css` to match brand colors: `--primary` → `oklch(0.60 0.095 80)` for warm gold, `--foreground` → charcoal-appropriate value, and recalibrate derived tokens (ring, accent, secondary, muted)
2. Verify and fix section variant rhythm in `App.tsx` — ensure alternating default/muted/dark pattern
3. Audit all CTA buttons across Hero, Benefits, Product, Header for consistent styling after palette fix
4. Fix Footer contact email to match PRD
5. Final build + lint verification

## Feature Metadata

**Feature Type**: Enhancement
**Estimated Complexity**: Low
**Primary Systems Affected**: `src/index.css`, `src/App.tsx`, `src/components/layout/Footer.tsx`, `src/sections/Hero.tsx`
**Dependencies**: None — all assets, components, and fonts already exist

---

## CONTEXT REFERENCES

### Relevant Codebase Files — IMPORTANT: YOU MUST READ THESE FILES BEFORE IMPLEMENTING!

- `src/index.css` (full file, ~133 lines) — Why: CSS custom properties to correct; all oklch color tokens live here in `:root` block
- `src/App.tsx` (full file, ~26 lines) — Why: Section composition order and variant assignments; MediaShowcase may need wiring
- `src/sections/Hero.tsx` (full file, ~97 lines) — Why: Hero CTA buttons — outline button has hardcoded `border-white/30` classes; verify after palette fix
- `src/components/layout/Footer.tsx` (full file, ~96 lines) — Why: Contact email needs fix; verify dark footer styling compatibility with new palette
- `src/components/layout/Header.tsx` (full file, ~91 lines) — Why: Header CTA "Contact Us" button uses default variant; verify gold works on white header bg
- `src/sections/Benefits.tsx` (full file, ~112 lines) — Why: CTA button "See Our Product"; verify section variant assignment
- `src/sections/Product.tsx` (full file, ~234 lines) — Why: Uses `variant="muted"`, has CTA button, uses `bg-primary/10` for icons; verify after palette fix
- `src/sections/MediaShowcase.tsx` (full file, ~63 lines) — Why: Exists but NOT imported/rendered in App.tsx — decide whether to include
- `src/sections/Placeholder.tsx` (full file, ~33 lines) — Why: Placeholder sections accept variant prop; verify rhythm
- `src/components/Section.tsx` (full file, ~34 lines) — Why: Section variant styles — `dark` uses `bg-neutral-900`; verify this still works
- `src/components/Logo.tsx` (full file, ~38 lines) — Why: Uses `text-primary` for "bio" — will change color with palette fix; verify it looks right
- `src/components/ui/button.tsx` (full file, ~69 lines) — Why: Default variant is `bg-primary text-primary-foreground`; secondary is `bg-secondary`; all cascade from CSS tokens
- `.claude/PRD.md` (§7, lines ~200-270) — Why: Brand colors (#3C3C3C, #9E7A38), design direction, visual style spec
- `.claude/PRD.md` (§11, lines ~340-380) — Why: Phase 1.5 checklist — the acceptance criteria source
- `CLAUDE.md` (full file) — Why: Project conventions, code style

### New Files to Create

None — all components, assets, and structure already exist.

### Files to Modify

- `src/index.css` — Correct oklch color tokens in `:root` block
- `src/App.tsx` — Potentially add MediaShowcase import/render; verify section variant rhythm
- `src/components/layout/Footer.tsx` — Fix email from `info@biobuilds.ph` → `sales@biobuildsystems.com`
- `src/sections/Hero.tsx` — Possibly adjust outline button classes if needed after palette fix

### Relevant Documentation

- [oklch Color Picker](https://oklch.com/) — For verifying oklch ↔ hex conversions
- [Tailwind CSS 4 Theming](https://tailwindcss.com/docs/theme) — How `@theme inline` maps CSS vars to Tailwind utilities
- [shadcn/ui Theming](https://ui.shadcn.com/docs/theming) — How shadcn components consume CSS custom properties

### Patterns to Follow

**Color Token System:**
All colors in `src/index.css` use oklch format. The `@theme inline` block maps CSS vars (`--primary`, etc.) to Tailwind color utilities (`bg-primary`, `text-primary`, etc.). Changing a CSS var automatically updates all components using the corresponding Tailwind class.

**Section Variant Pattern:**
```tsx
// From src/components/Section.tsx
const variantStyles: Record<SectionVariant, string> = {
  default: "bg-background text-foreground",
  muted: "bg-muted text-foreground",
  dark: "bg-neutral-900 text-neutral-100",
}
```
Sections in `App.tsx` should alternate: `default` → `muted` → `default` → `dark` etc. for visual rhythm.

**CTA Pattern:**
All main CTA buttons use `<Button size="lg" asChild>` with default variant (which renders as `bg-primary text-primary-foreground`). The gold brand color should be the button color.

---

## IMPLEMENTATION PLAN

### Phase 1: Color Palette Correction

Fix the core CSS custom properties to match brand identity. This is the highest-impact change — it cascades to every component.

**Tasks:**
- Update `--primary` to match warm gold #9E7A38
- Adjust `--foreground` for proper reading contrast (not near-black, more like dark charcoal)
- Recalibrate derived tokens (ring, accent, secondary, muted) for harmony
- Verify dark mode tokens don't break (though dark mode is unused)

### Phase 2: Section Rhythm & Composition

Ensure section backgrounds alternate properly for visual interest.

**Tasks:**
- Audit App.tsx section variant assignments
- Decide on MediaShowcase inclusion
- Verify placeholder sections have correct variants

### Phase 3: CTA & Contact Fixes

Small targeted fixes for button styling and contact info accuracy.

**Tasks:**
- Verify CTA buttons render correctly with new gold primary
- Fix Footer email address
- Verify Hero outline button contrast

### Phase 4: Validation

Build, lint, and visual check.

---

## STEP-BY-STEP TASKS

IMPORTANT: Execute every task in order, top to bottom. Each task is atomic and independently testable.

### 1. UPDATE `src/index.css` — Correct brand color palette

Fix the `:root` CSS custom properties to align with PRD brand colors.

**Target hex values:**
- Brand gold: #9E7A38 → oklch(0.588 0.103 80) (primary — CTAs, accents, logo "bio" text)
- Brand charcoal: #3C3C3C → oklch(0.356 0.000 0) (dark headings — but for body text, keep darker for readability)

**IMPLEMENT**: Replace the following `:root` variables:

```css
/* BEFORE (current) */
--primary: oklch(0.50 0.12 75);
--primary-foreground: oklch(0.98 0 0);

/* AFTER (brand-aligned) */
--primary: oklch(0.588 0.103 80);
--primary-foreground: oklch(0.98 0 0);
```

**ALSO UPDATE** these derived tokens for palette harmony:

| Token | Current | New | Rationale |
|-------|---------|-----|-----------|
| `--primary` | `oklch(0.50 0.12 75)` | `oklch(0.588 0.103 80)` | Match #9E7A38 brand gold |
| `--ring` | `oklch(0.60 0.10 75)` | `oklch(0.588 0.103 80)` | Ring should match primary |
| `--accent` | `oklch(0.85 0.10 75)` | `oklch(0.88 0.06 80)` | Lighter gold tint for hover backgrounds |
| `--accent-foreground` | `oklch(0.25 0.04 75)` | `oklch(0.30 0.03 80)` | Dark brown text on accent bg |

**KEEP** these as-is (they're already reasonable):
- `--foreground: oklch(0.20 0.005 75)` — Near-black is actually better for body text readability than #3C3C3C charcoal
- `--secondary`, `--muted`, `--muted-foreground` — Warm neutrals are fine
- `--primary-foreground` — White text on gold buttons is correct

**GOTCHA**: The `--foreground` value at oklch(0.20 ...) is darker than the PRD's #3C3C3C, but for body text readability (especially on mobile in Philippine conditions), darker is better. The charcoal #3C3C3C is the LOGO/brand color, not necessarily the text color. Keep foreground dark.

**GOTCHA**: `--border` and `--input` should stay warmly tinted (hue 75-80) to harmonize — don't make them neutral gray.

- **VALIDATE**: `pnpm build` (no errors); visually check that buttons render warm gold, not burnt orange

### 2. UPDATE `src/App.tsx` — Verify section variant rhythm

Audit the current section composition and ensure visual rhythm.

**Current state:**
```tsx
<Hero />                               {/* dark (own bg) */}
<Benefits />                           {/* default (white) */}
<Product />                            {/* muted (via variant="muted") */}
<PlaceholderSection ... variant="muted" />  {/* muted */}
<PlaceholderSection ... variant="dark" />   {/* dark */}
<PlaceholderSection ... />                  {/* default (white) */}
```

**Problem**: Benefits has no variant (defaults to "default"/white), then Product is muted — that's good alternation. But the WhyRice placeholder is also muted, creating muted→muted stacking.

**IMPLEMENT**: Fix section variant assignments for proper alternation:
```tsx
<Hero />                                                        {/* dark (self-styled) */}
<Benefits />                                                    {/* default (white) — OK */}
<Product />                                                     {/* muted — already set */}
<PlaceholderSection id="why-rice" title="Why Rice Husks?" />    {/* default (white) */}
<PlaceholderSection id="about" title="About BioBuilds" variant="dark" /> {/* dark — OK */}
<PlaceholderSection id="contact" title="Contact Us" />          {/* default (white) */}
```

The key change is removing `variant="muted"` from the WhyRice placeholder so it's white, creating: dark → white → muted → white → dark → white.

**DECISION — MediaShowcase**: The `MediaShowcase.tsx` component exists and works (renders 4 VideoCards in a grid). It's imported nowhere. Options:
- **Include it** between Benefits and Product for a dramatic "See it in action" moment
- **Skip it** — it's content for Phase 2 and adds complexity

**RECOMMENDATION**: Skip for now. It uses video autoplay on scroll which could hurt mobile page weight. Can be wired in during Phase 2 when we build real content sections. The PRD lists "Video content / embedded media" as out of scope for MVP, though MediaShowcase already exists.

- **VALIDATE**: `pnpm build` succeeds; section order in browser shows clear alternating bg colors

### 3. UPDATE `src/components/layout/Footer.tsx` — Fix contact email

**IMPLEMENT**: Change the email address from placeholder to PRD-specified value:

```tsx
/* BEFORE */
<a href="mailto:info@biobuilds.ph" ...>
  info@biobuilds.ph
</a>

/* AFTER */
<a href="mailto:sales@biobuildsystems.com" ...>
  sales@biobuildsystems.com
</a>
```

- **VALIDATE**: `pnpm build`; verify in browser that footer email link is correct

### 4. VERIFY `src/sections/Hero.tsx` — Outline button contrast

After palette fix, the Hero outline button uses:
```tsx
className="border-white/30 text-white hover:bg-white/10 hover:text-white"
```

These are hardcoded white classes (not theme tokens) because the Hero has a dark video background. This is **correct and should NOT change** — the Hero is its own dark context regardless of theme tokens.

The primary CTA (`<Button size="lg">`) will pick up the new gold `--primary` automatically. Verify it looks good against the dark overlay.

- **VALIDATE**: Visual check — gold "Contact Us" button + white-bordered "Learn More" button on dark hero video

### 5. VERIFY `src/components/Logo.tsx` — Gold "bio" text

The Logo component uses `text-primary` for the "bio" portion:
```tsx
<span className="text-primary">bio</span>
<span>builds</span>
```

After palette fix, "bio" will render in the corrected warm gold. "builds" renders in `text-foreground` (dark). This matches the PRD: "bio" in warm gold, "builds" in dark.

The `inverted` variant uses `text-white` for the whole wordmark, which is correct for the dark footer.

- **VALIDATE**: Visual check — Logo in Header shows gold "bio" + dark "builds"; Footer shows all-white

### 6. VERIFY `src/sections/Benefits.tsx` + `src/sections/Product.tsx` — Icon and card colors

Both sections use `text-primary` for icons:
- Benefits: `<benefit.icon className="mb-2 size-8 text-primary" />`
- Product: `<step.icon className="size-8 text-primary" />` and `bg-primary/10` for icon circles

After palette fix, icons will render in warm gold. The `bg-primary/10` will be a very light gold tint. This should look good.

Both sections have CTA buttons using default `<Button size="lg">` which will be gold.

- **VALIDATE**: Visual check — icons are warm gold, not burnt orange; CTA buttons look professional

### 7. RUN final validation suite

- **VALIDATE**: `pnpm lint` (zero errors)
- **VALIDATE**: `pnpm build` (succeeds, no warnings)
- **VALIDATE**: `pnpm preview` — visual inspection:
  - [ ] Hero: gold "Contact Us" button, white outline "Learn More", fire test video plays
  - [ ] Header: gold "bio" in logo, gold "Contact Us" button
  - [ ] Benefits: gold icons, gold "See Our Product" button, white background
  - [ ] Product: gold icons on light gold circles, gold "Contact for Pricing" button, muted background
  - [ ] Placeholders: alternating backgrounds (white → dark → white)
  - [ ] Footer: all-white logo, correct email (sales@biobuildsystems.com), dark background
  - [ ] Mobile: hamburger menu works, all sections readable, CTAs tappable

---

## TESTING STRATEGY

### Unit Tests

No test framework is set up for this project (static marketing site) — skip unit tests.

### Visual Testing

All validation is visual. Use `pnpm preview` to check each section after changes.

### Edge Cases

- **Mobile viewport**: Verify gold buttons have sufficient contrast on both white and dark backgrounds
- **Logo legibility**: Gold "bio" text on white header bg — needs sufficient contrast (oklch L=0.588 on white is ~4.1:1 contrast ratio for large text — acceptable per WCAG AA for large text ≥18px)
- **Muted section card borders**: Verify card borders are visible on muted background (both use warm neutrals)

---

## VALIDATION COMMANDS

### Level 1: Syntax & Style
```bash
pnpm lint
```

### Level 2: Build
```bash
pnpm build
```

### Level 3: Visual Validation
```bash
pnpm preview
```
Then check each section in browser at mobile (375px) and desktop (1280px) widths.

---

## ACCEPTANCE CRITERIA

Per PRD §11 Phase 1.5 checklist:

- [x] **Logo integration** — Logo component exists, used in Header + Footer (already done)
- [ ] **Color palette update** — CSS custom properties match brand gold #9E7A38 and earth tones ← THIS TASK
- [x] **Typography selection** — Inter Variable font installed and configured (already done)
- [x] **Hero video background** — Fire test video with dark overlay (already done)
- [x] **Dark hero aesthetic** — Full-viewport dark section with white text (already done)
- [ ] **Section visual rhythm** — Alternating section backgrounds verified ← THIS TASK
- [ ] **CTA styling** — Primary buttons use warm gold accent ← THIS TASK (cascades from palette fix)
- [x] **Favicon & meta** — BioBuilds SVG favicon + OG meta tags (already done)

Additional acceptance:
- [ ] All CTAs render in warm gold (#9E7A38) not burnt orange
- [ ] Footer email is sales@biobuildsystems.com
- [ ] `pnpm lint` passes with zero errors
- [ ] `pnpm build` succeeds
- [ ] No visual regressions in Hero, Benefits, or Product sections

---

## COMPLETION CHECKLIST

- [ ] Task 1: Color palette corrected in index.css
- [ ] Task 2: Section rhythm verified/fixed in App.tsx
- [ ] Task 3: Footer email fixed
- [ ] Task 4: Hero buttons verified
- [ ] Task 5: Logo color verified
- [ ] Task 6: Icons and cards verified
- [ ] Task 7: Final lint + build + visual check passed
- [ ] All acceptance criteria met

---

## NOTES

### What's Already Done (No Action Needed)
These Phase 1.5 items were completed in prior uncommitted work:
- ✅ Inter Variable font via `@fontsource-variable/inter` — imported in index.css, configured in `@theme inline`
- ✅ Logo component (`src/components/Logo.tsx`) — two-tone wordmark with `text-primary` for "bio"
- ✅ Logo wired into Header + Footer (replaces plain text)
- ✅ Hero video background with fire test footage, dark overlay, dot-grid texture
- ✅ Section component has `variant` prop (default/muted/dark)
- ✅ Favicon SVG at `public/favicon.svg` — charcoal square with gold "B"
- ✅ Meta tags in `index.html` — description, OG tags, theme-color
- ✅ .gitignore updated for raw media exclusion
- ✅ Asset optimization pipeline (`scripts/optimize-assets.mjs`)

### Design Decision: --foreground Stays Dark
The PRD says brand charcoal is #3C3C3C, but that's the LOGO color, not body text color. For readability (especially on mobile/Philippine networks with varying screen quality), body text should be near-black. The current `--foreground: oklch(0.20 0.005 75)` ≈ #171614 provides excellent readability. The charcoal brand identity is expressed through the logo, not body text.

### Risk: Gold Contrast on White
The brand gold #9E7A38 has a ~4.1:1 contrast ratio against white. This passes WCAG AA for large text (≥18px or 14px bold) but NOT for normal body text. This is fine because gold is used for:
- Buttons (large, bold text on gold bg with white foreground — `--primary-foreground` is near-white)
- Icons (decorative, not text)
- Logo "bio" text (large, bold)
- Link accents (large enough)

Gold should NOT be used for small body text — that's what `--foreground` (dark) is for.

### Uncommitted Work Note
All of this work builds on ~30 uncommitted files from prior sessions. Ideally, commit all current work first, then apply these changes as a separate commit. But the plan works either way.
