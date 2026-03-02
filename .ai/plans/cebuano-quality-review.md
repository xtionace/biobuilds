# Feature: Cebuano Translation Quality Review

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Conduct a comprehensive native-speaker quality review of all AI-generated Cebuano translations in the Building with Bamboo & Ecocrete course. This is a human-driven review process with tooling support — the AI prepares review materials and applies approved corrections, but a native Cebuano speaker must evaluate translation quality.

**Prerequisite**: This plan should be executed AFTER `complete-cebuano-translations.md` is done (all 522 `text_ceb` fields filled).

## User Story

As a **Cebuano-speaking learner**
I want to **read natural, accurate Cebuano translations that sound like a native speaker wrote them**
So that I can **trust the educational content and not be distracted by awkward phrasing or incorrect usage**

## Problem Statement

All Cebuano translations in the building course are AI-generated. While the AI follows patterns from bilingual references, AI-generated Cebuano may have issues:
- **Unnaturalness**: Correct grammar but awkward phrasing a native speaker wouldn't use
- **Inconsistent register**: Mixing formal and informal Cebuano styles
- **Wrong dialect variants**: Using terms from different Visayan dialects (Ilonggo, Waray) instead of standard Cebuano
- **Over-literal translation**: Translating English idioms word-for-word instead of using natural Cebuano equivalents
- **Technical term inconsistency**: Using different Cebuano words for the same English term across modules
- **Missing Filipino/Cebuano construction terminology**: Philippine construction has its own Cebuano vocabulary that AI may not know

The PRD explicitly states: "AI-generated Cebuano translations will need native speaker review before launch."

## Solution Statement

Create a structured review process:
1. **Extract** all Cebuano translations into review-friendly format (side-by-side English/Cebuano)
2. **Provide to native reviewer** with specific quality criteria and a correction template
3. **Collect corrections** and apply them back to the codebase data files
4. **Verify** corrections render correctly in the browser

## Feature Metadata

**Feature Type**: Quality Assurance / Content Review
**Estimated Complexity**: Medium (tooling is simple; the review itself is a human process)
**Primary Systems Affected**: `src/data/lessons/building/module-{1,2,3,4,5,6}.ts`, `src/data/i18n/ceb/ui-strings.ts`
**Dependencies**: Native Cebuano speaker available for review

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

- `src/data/lessons/building/module-1.ts` — Bamboo as a Building Material (6 lessons, ~99 text_ceb fields)
- `src/data/lessons/building/module-2.ts` — Bamboo Structural Systems (6 lessons, ~102 text_ceb fields) — **quality reference** (translated first, most vetted)
- `src/data/lessons/building/module-3.ts` — Ricecrete & Ecocrete (6 lessons, ~120 text_ceb fields)
- `src/data/lessons/building/module-4.ts` — Formwork & Wall Systems (6 lessons, ~92 text_ceb fields)
- `src/data/lessons/building/module-5.ts` — Foundations & Hybrid Systems (6 lessons, ~93 text_ceb fields)
- `src/data/lessons/building/module-6.ts` — Case Studies & Project Planning (3 lessons, ~16 text_ceb fields)
- `src/data/i18n/ceb/ui-strings.ts` — 34 Cebuano UI string translations (buttons, labels, badges)
- `src/data/i18n/en/ui-strings.ts` — English counterparts
- `src/types/course.ts` — `LessonContent` type showing all `_ceb` fields
- `src/lib/lesson-utils.ts` — `getText()` / `getItems()` helpers showing fallback behavior
- `src/data/courses.ts` — Course-level metadata with `title_ceb`, `description_ceb`, `topics_ceb`

### No New Code Files to Create

This plan produces:
- A review document (exported side-by-side translations) for the native reviewer
- Corrections applied back to existing data files
- No new components, types, or features

### Relevant Documentation

- [Cebuano Wikipedia — Grammar](https://ceb.wikipedia.org/wiki/Gramatika_sa_Sinugboanon) — Standard Cebuano grammar reference
  - Why: Provides grammatical rules the reviewer can reference when evaluating AI translations
- [Komisyon sa Wikang Filipino](https://kwf.gov.ph/) — Official Philippine language commission
  - Why: Authoritative source for Filipino/Cebuano orthography and standardization
- [Binisaya.com Dictionary](https://www.binisaya.com/cebuano-dictionary) — Cebuano-English dictionary
  - Why: Reviewer can cross-reference term choices against standard dictionary entries

### Patterns to Follow

**Translation style guide for reviewer** (derived from Module 2):

1. **Tone**: Professional but approachable — like a knowledgeable instructor talking to a builder
2. **Technical terms**: Retain English for: structural engineering terms (compression, tension, load path, MPa), tool names (SketchUp, Blender), material science terms (compressive strength, thermal conductivity). Use Cebuano for: common construction words (pundasyon, bungbong, atop, poste)
3. **Measurements**: Keep metric units in English/numerals (50 mm, 3 m, 10 MPa)
4. **Sentence structure**: Follow natural Cebuano word order — do NOT mirror English sentence structure word-for-word
5. **Register**: Standard Cebuano (not overly formal, not street slang). Appropriate for educational materials aimed at builders and tradespeople in Visayas/Mindanao.
6. **Dialect**: Standard Cebuano (as spoken in Cebu City / Metro Cebu). Avoid Boholano, Ilonggo, or Waray-specific terms unless they're widely understood.

---

## IMPLEMENTATION PLAN

### Phase 1: Extract Review Materials

Generate side-by-side English/Cebuano review documents, one per module. Include line numbers for easy reference back to source files.

### Phase 2: Prepare Reviewer Brief

Create a one-page brief for the native reviewer covering: what this is, what to look for, how to mark corrections, the style guide, and the expected effort.

### Phase 3: Reviewer Executes Review

The native Cebuano speaker reviews all 6 modules and marks corrections. This is done outside the codebase — on paper, in Google Docs, or in a spreadsheet.

### Phase 4: Apply Corrections

Take the reviewer's corrections and apply them to the data files. One module at a time, build after each.

### Phase 5: Verification

Build, run dev server, and have the reviewer do a final spot-check in the browser.

---

## STEP-BY-STEP TASKS

### Task 1: EXTRACT side-by-side translations for Module 1

- **IMPLEMENT**: Read `src/data/lessons/building/module-1.ts`. For every content block with `text_ceb`, output:
  ```
  [Line NNN] Lesson: {lesson title}
  EN: {text value}
  CEB: {text_ceb value}
  ---
  ```
- **OUTPUT**: Save as `.ai/review/cebuano-review-module-1.txt` (or similar)
- **VALIDATE**: Document contains all ~99 text pairs

### Task 2: EXTRACT for Modules 2-6

- **IMPLEMENT**: Same extraction for modules 2-6
- **OUTPUT**: `.ai/review/cebuano-review-module-{2,3,4,5,6}.txt`
- **VALIDATE**: Each document contains the expected number of text pairs

### Task 3: EXTRACT UI strings

- **IMPLEMENT**: Create side-by-side extraction of all 34 UI strings from `src/data/i18n/en/ui-strings.ts` and `src/data/i18n/ceb/ui-strings.ts`
- **OUTPUT**: `.ai/review/cebuano-review-ui-strings.txt`
- **VALIDATE**: Contains 34 string pairs

### Task 4: EXTRACT course metadata

- **IMPLEMENT**: Extract course-level and module-level Cebuano metadata from `src/data/courses.ts` (titles, descriptions, topics)
- **OUTPUT**: `.ai/review/cebuano-review-course-metadata.txt`
- **VALIDATE**: Contains all course + module title/description/topic translations

### Task 5: CREATE reviewer brief

- **IMPLEMENT**: Write a one-page reviewer brief covering:
  - What: Cebuano translations for an online building course
  - Scope: ~522 text blocks + 34 UI strings + course metadata
  - Quality criteria: naturalness, consistency, technical accuracy, register
  - Style guide: (the 6 rules from Patterns to Follow above)
  - How to mark corrections: [Line NNN] → "corrected text here"
  - Expected effort: ~4-8 hours for full review, or ~1-2 hours for spot-check of 2-3 modules
- **OUTPUT**: `.ai/review/cebuano-reviewer-brief.md`
- **VALIDATE**: Brief is clear, actionable, and self-contained

### Task 6: PROVIDE materials to native reviewer

- **IMPLEMENT**: Share the review documents and brief with the native Cebuano speaker
- **VALIDATE**: Reviewer confirms receipt and understanding of the task

### Task 7: COLLECT corrections from reviewer

- **IMPLEMENT**: Receive corrected documents from reviewer. Parse corrections into a structured format: `{file, line, old_ceb, new_ceb}`
- **VALIDATE**: All corrections are paired with source file and line number

### Task 8: APPLY corrections to building/module-1.ts

- **IMPLEMENT**: Apply reviewer corrections to `src/data/lessons/building/module-1.ts`
- **VALIDATE**: `pnpm build` passes

### Task 9: APPLY corrections to building/module-2.ts

- **IMPLEMENT**: Apply reviewer corrections
- **VALIDATE**: `pnpm build` passes

### Task 10: APPLY corrections to building/module-3.ts

- **IMPLEMENT**: Apply reviewer corrections
- **VALIDATE**: `pnpm build` passes

### Task 11: APPLY corrections to building/module-4.ts

- **IMPLEMENT**: Apply reviewer corrections
- **VALIDATE**: `pnpm build` passes

### Task 12: APPLY corrections to building/module-5.ts

- **IMPLEMENT**: Apply reviewer corrections
- **VALIDATE**: `pnpm build` passes

### Task 13: APPLY corrections to building/module-6.ts

- **IMPLEMENT**: Apply reviewer corrections
- **VALIDATE**: `pnpm build` passes

### Task 14: APPLY corrections to UI strings and course metadata

- **IMPLEMENT**: Apply reviewer corrections to `src/data/i18n/ceb/ui-strings.ts` and `src/data/courses.ts`
- **VALIDATE**: `pnpm build` passes

### Task 15: FINAL reviewer spot-check

- **IMPLEMENT**: Start dev server, have reviewer browse the live site in Cebuano mode and confirm corrections are applied and read naturally
- **VALIDATE**: Reviewer signs off on quality

---

## TESTING STRATEGY

### Automated

```bash
# Build must pass after each batch of corrections
pnpm build

# Lint must pass
pnpm lint
```

### Manual Validation

1. `pnpm dev`
2. Navigate to `/learn/building` → Select Cebuano
3. Reviewer reads through corrected lessons
4. Verify corrections render correctly
5. Switch EN/CEB to verify fallback still works
6. Check that no `title_ceb`, `caption_ceb`, or `items_ceb` were accidentally broken

### Edge Cases

- Corrections that change string length significantly — verify no layout issues
- Corrections containing special characters (quotes, apostrophes) — ensure proper TypeScript string escaping
- Empty corrections (reviewer says "OK as-is") — skip, no change needed

---

## VALIDATION COMMANDS

### Level 1: Build

```bash
pnpm build
```

### Level 2: Lint

```bash
pnpm lint
```

### Level 3: No Regressions

```powershell
# Verify all text_ceb fields still have values (no accidental deletion)
Get-ChildItem "src/data/lessons/building/module-*.ts" | ForEach-Object {
  $total = (Select-String -Path $_.FullName -Pattern "text_ceb").Count
  $bare = (Select-String -Path $_.FullName -Pattern "text_ceb:\s*$").Count
  "$($_.Name): $($total - $bare) / $total filled"
}
```

### Level 4: Manual Validation

```
1. pnpm dev
2. /learn/building → Cebuano mode
3. Reviewer spot-checks 2+ lessons per module
4. Reviewer confirms sign-off
```

---

## ACCEPTANCE CRITERIA

- [ ] Review materials extracted for all 6 modules + UI strings + course metadata
- [ ] Reviewer brief created and provided to native speaker
- [ ] Native Cebuano speaker has reviewed all translations
- [ ] All reviewer corrections applied to source files
- [ ] `pnpm build` passes after all corrections
- [ ] Reviewer confirms corrected translations read naturally
- [ ] No existing functionality broken (language toggle, fallback behavior, UI strings)
- [ ] Commit: `fix: apply native speaker corrections to Cebuano translations`

---

## COMPLETION CHECKLIST

- [ ] Review materials extracted (Tasks 1-4)
- [ ] Reviewer brief created (Task 5)
- [ ] Materials provided to reviewer (Task 6)
- [ ] Corrections received (Task 7)
- [ ] Corrections applied to all modules (Tasks 8-14)
- [ ] Final spot-check passed (Task 15)
- [ ] Build passes
- [ ] Commit made

---

## NOTES

- **This is a human-in-the-loop process**: The AI cannot evaluate Cebuano translation quality. A native speaker is essential.
- **Reviewer profile**: Ideally a Cebuano native speaker with some construction/building knowledge. A general Cebuano speaker is acceptable — construction terms in Cebuano are often borrowed from English anyway.
- **Partial review is acceptable**: If a full review is infeasible, prioritize Module 1 (first module learners see) and Module 2 (reference standard — even a quick confirmation helps).
- **This plan depends on `complete-cebuano-translations.md`**: All 522 `text_ceb` fields must be filled before review begins. Running this on a 48%-complete translation would waste the reviewer's time on placeholder gaps.
- **The review materials (`.ai/review/`) should NOT be committed** to the repository — they're working documents, not source code. Add `.ai/review/` to `.gitignore` if not already ignored.
- **Timeline**: Allow 1-2 weeks for reviewer turnaround. This is not on the critical path — the site functions fine with AI-generated translations in the meantime.
- **Iterative**: If the reviewer finds systemic issues (e.g., wrong dialect or register), a broader re-translation may be needed. Assess after review.

---

## REPORT

- **Summary**: Conduct a native-speaker quality review of all ~522 AI-generated Cebuano translations. Extract side-by-side review materials, create a reviewer brief, collect corrections, and apply them to the codebase.
- **Plan file**: `.ai/plans/cebuano-quality-review.md`
- **Complexity**: Medium — Tooling is straightforward; the human review process is the time-intensive part
- **Key risks**: (1) Depends on finding a native Cebuano speaker willing to review, (2) Reviewer may identify systemic issues requiring broad re-translation, (3) Corrections may be ambiguous or incomplete, (4) Timeline depends on external reviewer availability (1-2 weeks)
- **Confidence score**: 8/10 — The extraction and application tooling is simple. The only uncertainty is reviewer availability and the scope of corrections needed.
