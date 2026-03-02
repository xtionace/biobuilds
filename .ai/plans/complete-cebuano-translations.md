# Feature: Complete Remaining Cebuano Translations — Building Course

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Fill in the ~269 bare `text_ceb` stubs across Building course modules 1, 3, 4, 5, and 6 with actual Cebuano (Bisaya) translations. These fields have the `text_ceb:` key present but no value assigned — they silently fall back to English at runtime. Module 2 is already 100% translated and serves as the reference standard.

## User Story

As a **Cebuano-speaking learner taking the Building with Bamboo & Ecocrete course**
I want to **read all lesson content in Cebuano, not just some sections**
So that I can **learn comfortably in my native language without unexpected English-only paragraphs breaking the experience**

## Problem Statement

The Cebuano language infrastructure is fully built (context, provider, dialog, switcher, `getText()` fallback). The PRD Phase 6 plans (`cebuano-module-1` through `cebuano-module-6`) were filed as completed, but only module 2 was actually fully translated. Modules 1, 3, 4, 5, and 6 have `text_ceb:` keys present but empty — 269 out of 522 total `text` fields across the building course have no Cebuano value. When a Cebuano-speaking learner selects "Cebuano" as their language, 52% of paragraphs silently fall back to English, creating a jarring mixed-language experience.

### Per-Module Breakdown

| Module | File | text_ceb filled | text_ceb total | % complete | Gap |
|--------|------|----------------|----------------|------------|-----|
| 1 — Bamboo as Building Material | `building/module-1.ts` | 35 | 99 | 35% | 64 fields |
| 2 — Bamboo Structural Systems | `building/module-2.ts` | 102 | 102 | **100%** ✅ | 0 |
| 3 — Ricecrete & Ecocrete | `building/module-3.ts` | 45 | 120 | 38% | 75 fields |
| 4 — Formwork & Wall Systems | `building/module-4.ts` | 30 | 92 | 33% | 62 fields |
| 5 — Foundations & Hybrid Systems | `building/module-5.ts` | 34 | 93 | 37% | 59 fields |
| 6 — Case Studies & Project Planning | `building/module-6.ts` | 7 | 16 | 44% | 9 fields |
| **TOTAL** | | **253** | **522** | **48%** | **269 fields** |

Note: All `items_ceb` arrays are fully populated across all modules. The gap is exclusively in `text_ceb` fields.

## Solution Statement

For each module (1, 3, 4, 5, 6), read the English `text` values for all bare `text_ceb:` stubs and generate high-quality Cebuano translations following the same style established in Module 2. Process one module at a time to keep changes reviewable. Use the Module 2 translation as the style reference for tone, technical term handling, and sentence structure.

## Feature Metadata

**Feature Type**: Enhancement (content completion)
**Estimated Complexity**: High (269 individual translations across 5 files, each requiring contextual accuracy)
**Primary Systems Affected**: `src/data/lessons/building/module-{1,3,4,5,6}.ts`
**Dependencies**: None (data-only change; language infrastructure already complete)

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

- `src/data/lessons/building/module-2.ts` — **REFERENCE STANDARD**: The only 100% translated module. Read this first to understand translation style, tone, and technical term handling. Every translation in other modules should match this quality.
- `src/data/lessons/building/module-1.ts` (1129 lines) — 64 bare `text_ceb:` stubs to fill
- `src/data/lessons/building/module-3.ts` (1235 lines) — 75 bare `text_ceb:` stubs to fill
- `src/data/lessons/building/module-4.ts` (918 lines) — 62 bare `text_ceb:` stubs to fill
- `src/data/lessons/building/module-5.ts` (1028 lines) — 59 bare `text_ceb:` stubs to fill
- `src/data/lessons/building/module-6.ts` (236 lines) — 9 bare `text_ceb:` stubs to fill
- `src/types/course.ts` (lines 22-42) — `LessonContent` type showing `text_ceb`, `items_ceb`, `title_ceb`, `caption_ceb`, `alt_ceb` optional fields
- `src/lib/lesson-utils.ts` — `getText()` helper: checks `lang === "ceb"`, then tries `{field}_ceb`, falls back to English if value is falsy (empty string or undefined)
- `src/data/i18n/ceb/ui-strings.ts` — Reference for Cebuano UI string translations (34 keys)
- `src/data/i18n/en/ui-strings.ts` — English counterparts

### New Files to Create

None — this is a data-only change filling values in existing files.

### Relevant Documentation

- [Cebuano Wikipedia](https://ceb.wikipedia.org/) — Reference for standard Cebuano spelling and grammar conventions
  - Why: Useful for verifying natural Cebuano phrasing when uncertain about word order or particle usage
- [Binisaya.com Dictionary](https://www.binisaya.com/cebuano-dictionary) — Cebuano-English dictionary
  - Why: Look up Cebuano equivalents for common construction and building terms
- [Philippine Construction Terms](https://www.dpwh.gov.ph/) — DPWH (Department of Public Works and Highways) — context for Filipino/Cebuano construction vocabulary
  - Why: Philippine construction has established Cebuano-borrowed terminology

### Patterns to Follow

**Translation style** (established in module-2.ts):

```typescript
// Heading: Natural Cebuano, keep structure short
text: "Post-and-Beam Construction Basics",
text_ceb: "Mga Pundasyon sa Post-and-Beam nga Konstruksyon",

// Paragraph: Sentence-for-sentence translation, retain English technical terms
text: "Post-and-beam structures transfer all gravity loads through vertical posts down to the foundation...",
text_ceb: "Ang post-and-beam nga istruktura nagtransfer sa tanang gravity loads pinaagi sa bertikal nga mga poste paubos sa pundasyon...",

// Key conventions:
// - Retain English technical terms inline: "post-and-beam", "compression", "tension", "load path"
// - Use Cebuano grammar and sentence structure
// - Filipino-borrowed words acceptable where natural: "pundasyon", "konstruksyon"
// - Match the formality level of the English — professional but approachable
// - Cebuano measurement terms: retain metric (mm, m, kg, MPa) — don't convert
```

**Identifying bare stubs** — look for this pattern in the files:
```typescript
        text_ceb:
          // ← value missing, line continues directly to next property
```
vs filled translations:
```typescript
        text_ceb:
          "Ang kawayan naglihok isip...",
```

**Do NOT translate**:
- YouTube `title_ceb` / `caption_ceb` — these are already filled for all YouTube blocks
- `items_ceb` arrays — these are already complete
- `alt_ceb` for image blocks — translate if the image block also has a bare `alt_ceb` stub, but most image blocks don't have Cebuano alt text
- Course-level metadata (`title_ceb`, `description_ceb`, `topics_ceb` in `courses.ts`) — already complete

---

## IMPLEMENTATION PLAN

### Phase 1: Study Reference Module

Read `building/module-2.ts` thoroughly to internalize the Cebuano translation style, tone, and technical term handling patterns.

### Phase 2: Translate Module by Module

Process one module at a time. For each module:
1. Read the full file to understand context
2. Identify all bare `text_ceb:` stubs
3. Read the corresponding English `text` value
4. Write the Cebuano translation following Module 2's established style
5. Fill in the `text_ceb:` value
6. Build to verify no syntax errors

### Phase 3: Cross-Module Consistency Check

After all modules are translated, verify consistent terminology across modules (e.g., the same English term should have the same Cebuano translation everywhere).

### Phase 4: Validation

Build, lint, and manually spot-check translations in the browser.

---

## STEP-BY-STEP TASKS

### Task 1: READ module-2 as reference standard

- **IMPLEMENT**: Read `src/data/lessons/building/module-2.ts` end-to-end. Note translation patterns for: headings, paragraphs, tips, warnings, callouts, steps. Note which English terms are retained vs. translated.
- **VALIDATE**: Can articulate the translation style rules before proceeding

### Task 2: TRANSLATE building/module-6.ts (9 fields — warmup)

- **IMPLEMENT**: Start with the smallest module (9 bare stubs) as a warmup. Read each bare `text_ceb:` stub, find the corresponding `text:` value, write Cebuano translation.
- **PATTERN**: Match Module 2 style exactly
- **GOTCHA**: Some `text_ceb:` lines may look filled but have trailing whitespace only — check carefully
- **VALIDATE**: `pnpm build` passes; `Select-String -Path "src/data/lessons/building/module-6.ts" -Pattern "text_ceb:\s*$" | Measure-Object` returns 0

### Task 3: TRANSLATE building/module-1.ts (64 fields)

- **IMPLEMENT**: Fill 64 bare `text_ceb:` stubs. This module covers bamboo species, structural properties, treatment, and grading — use consistent terminology for bamboo-specific terms.
- **GOTCHA**: This module has some `text_ceb:` values that ARE filled (35 of 99). Do NOT overwrite existing translations — only fill bare stubs.
- **VALIDATE**: `pnpm build` passes; `Select-String -Path "src/data/lessons/building/module-1.ts" -Pattern "text_ceb:\s*$" | Measure-Object` returns 0

### Task 4: TRANSLATE building/module-5.ts (59 fields)

- **IMPLEMENT**: Fill 59 bare `text_ceb:` stubs. Topics: foundations, bamboo+concrete hybrid systems, steel connections.
- **VALIDATE**: `pnpm build` passes; `Select-String -Path "src/data/lessons/building/module-5.ts" -Pattern "text_ceb:\s*$" | Measure-Object` returns 0

### Task 5: TRANSLATE building/module-4.ts (62 fields)

- **IMPLEMENT**: Fill 62 bare `text_ceb:` stubs. Topics: formwork design, wall openings, doors/windows, reinforcement.
- **VALIDATE**: `pnpm build` passes; `Select-String -Path "src/data/lessons/building/module-4.ts" -Pattern "text_ceb:\s*$" | Measure-Object` returns 0

### Task 6: TRANSLATE building/module-3.ts (75 fields)

- **IMPLEMENT**: Fill 75 bare `text_ceb:` stubs. Topics: ricecrete mix design, curing, casting, material properties. This is the largest gap.
- **VALIDATE**: `pnpm build` passes; `Select-String -Path "src/data/lessons/building/module-3.ts" -Pattern "text_ceb:\s*$" | Measure-Object` returns 0

### Task 7: CROSS-MODULE consistency check

- **IMPLEMENT**: Search for key technical terms and verify consistent Cebuano translations across all 6 modules:
  - "bamboo" → "kawayan"
  - "ricecrete" / "ecocrete" → verify consistent term
  - "formwork" → verify consistent term
  - "foundation" → "pundasyon" (verify)
  - "compressive strength" → verify consistent term
  - "load path" → verify consistent term
  - "post-and-beam" → verify consistent term
- **VALIDATE**: Grep for each Cebuano term across all building modules to confirm consistency

### Task 8: FINAL build and spot-check

- **VALIDATE**: `pnpm build` — exit 0
- **VALIDATE**: `pnpm dev` → Navigate to `/learn/building` → Select Cebuano → Read through random lessons from each module to verify translations read naturally and no English-only paragraphs remain
- **VALIDATE**: `Select-String -Path "src/data/lessons/building/*.ts" -Pattern "text_ceb:\s*$" | Measure-Object` returns 0 across ALL modules

---

## TESTING STRATEGY

### Automated Checks

```powershell
# Count bare text_ceb stubs per module (should all be 0 after completion)
Get-ChildItem "src/data/lessons/building/module-*.ts" | ForEach-Object {
  $count = (Select-String -Path $_.FullName -Pattern "text_ceb:\s*$").Count
  "$($_.Name): $count bare stubs"
}
```

### Manual Validation

1. Start dev server: `pnpm dev`
2. Navigate to `/learn/building`
3. Select Cebuano language in the language dialog
4. Read through at least 1 lesson per module — verify:
   - No English-only paragraphs (everything should be translated)
   - Technical terms are consistent across lessons
   - Translations read naturally (not machine-translation-obvious)
   - Headings are properly translated
   - Tips, warnings, and callouts are translated
5. Switch to English and back to Cebuano — verify language toggle works correctly

### Edge Cases

- Content blocks with both `text` and `items` — verify both `text_ceb` and `items_ceb` are present
- YouTube blocks with `title_ceb` / `caption_ceb` — these should already be filled; verify not overwritten
- Image blocks — these may or may not have `alt_ceb` / `caption_ceb`; check but don't block on these
- `overview` content blocks — these have `text` but may not have `text_ceb`; check and fill if present

---

## VALIDATION COMMANDS

### Level 1: Syntax & Build

```bash
pnpm build
```

### Level 2: Bare Stub Count

```powershell
# Must return 0 for each module
Get-ChildItem "src/data/lessons/building/module-*.ts" | ForEach-Object {
  $count = (Select-String -Path $_.FullName -Pattern "text_ceb:\s*$").Count
  "$($_.Name): $count bare stubs remaining"
}
```

### Level 3: Total Translation Coverage

```powershell
# Count all text_ceb fields (filled + bare)
Get-ChildItem "src/data/lessons/building/module-*.ts" | ForEach-Object {
  $total = (Select-String -Path $_.FullName -Pattern "text_ceb").Count
  $bare = (Select-String -Path $_.FullName -Pattern "text_ceb:\s*$").Count
  $filled = $total - $bare
  "$($_.Name): $filled / $total filled ($([math]::Round($filled/$total*100))%)"
}
```

### Level 4: Manual Validation

```
1. pnpm dev
2. Visit /learn/building → Select Cebuano
3. Read 1 lesson per module
4. Verify no English fallback paragraphs
```

---

## ACCEPTANCE CRITERIA

- [ ] All 269 bare `text_ceb:` stubs filled with meaningful Cebuano translations
- [ ] Module 1: 99/99 text_ceb fields filled (was 35, added 64)
- [ ] Module 3: 120/120 text_ceb fields filled (was 45, added 75)
- [ ] Module 4: 92/92 text_ceb fields filled (was 30, added 62)
- [ ] Module 5: 93/93 text_ceb fields filled (was 34, added 59)
- [ ] Module 6: 16/16 text_ceb fields filled (was 7, added 9)
- [ ] Translation style matches Module 2 reference standard
- [ ] Technical terms are consistent across all 6 modules
- [ ] No existing translations overwritten (only bare stubs filled)
- [ ] `pnpm build` passes with exit 0
- [ ] Zero bare `text_ceb:` stubs remain across all building modules
- [ ] Manual spot-check: Cebuano mode shows no English-only paragraphs
- [ ] Commit per module: `feat: complete Cebuano translations for building module {N}`

---

## COMPLETION CHECKLIST

- [ ] Module 2 reference studied
- [ ] Module 6 translated (9 fields) and validated
- [ ] Module 1 translated (64 fields) and validated
- [ ] Module 5 translated (59 fields) and validated
- [ ] Module 4 translated (62 fields) and validated
- [ ] Module 3 translated (75 fields) and validated
- [ ] Cross-module terminology consistency verified
- [ ] Final build passes
- [ ] Manual spot-check in browser complete
- [ ] All commits made

---

## NOTES

- **Execution order**: Start with Module 6 (smallest, 9 fields) as a warmup to calibrate translation style, then work through the larger modules.
- **One module per commit**: This allows incremental review and rollback if needed.
- **AI-generated translations**: All translations in this pass will be AI-generated. The separate `cebuano-quality-review.md` plan covers native speaker validation as a follow-up step. Don't delay this step waiting for native review — get full coverage first, then refine.
- **The `getText()` fallback is a feature, not a bug**: If a `text_ceb` value is empty or missing, the English `text` is shown. This is intentional safety behavior. But it creates a bad UX when a learner has selected Cebuano and sees random English paragraphs.
- **Mixed-language blocks**: Some paragraphs naturally include English technical terms inline (e.g., "ang compressive strength sa kawayan"). This is correct Cebuano practice — technical/construction terms are commonly used in English even in Cebuano speech.
- **Do NOT translate the shared `module-{1-6}.ts` files**: These are used by the Design course which is English-only. Only translate the `building/module-{1-6}.ts` files which are building-course-specific.

---

## REPORT

- **Summary**: Fill 269 bare `text_ceb:` stubs across building modules 1, 3, 4, 5, 6 with Cebuano translations matching the Module 2 reference standard. Data-only changes, one module at a time, with incremental build validation.
- **Plan file**: `.ai/plans/complete-cebuano-translations.md`
- **Complexity**: High — 269 individual translations requiring contextual accuracy and cross-module terminology consistency
- **Key risks**: (1) AI-generated Cebuano may have unnatural phrasing (mitigated by follow-up quality review plan), (2) Technical construction terms may not have established Cebuano equivalents, (3) Large file edits risk accidental overwriting of existing translations
- **Confidence score**: 7/10 — Translation pattern is well-established in Module 2. Volume is the main challenge. Follow-up native speaker review will catch quality issues.
