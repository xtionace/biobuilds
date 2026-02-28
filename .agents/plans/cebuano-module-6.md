# Feature: Cebuano Translation — Building Module 6

The following plan should be complete, but validate codebase patterns and task sanity before implementing.

Pay special attention to naming of existing types. Import from the right files.

## Feature Description

Add Cebuano (Bisaya) translations to all 3 lessons in Building Module 6: **Case Studies & Project Planning**. This is the smallest module — only 3 lessons with ~27 content blocks total. Two lessons are spread from the shared `module-6.ts` file and need their content copied inline with `_ceb` fields. One lesson is already inline.

## User Story

As a **Visayan builder**
I want to **read Module 6 case studies in Cebuano**
So that **I can learn from real projects in my native language**

## Problem Statement

Module 6 lesson content is English-only. The language infrastructure is complete but lesson content blocks lack `_ceb` translation fields.

## Solution Statement

Add `_ceb` fields to every translatable content block. For the 2 shared lessons, copy the full content arrays into the building module file with translations. The module file is only ~65 lines currently and will grow to ~200+ with inlined content and translations.

## Feature Metadata

**Feature Type**: Content Translation
**Estimated Complexity**: Low (smallest module, only 27 blocks)
**Primary Systems Affected**: `src/data/lessons/building/module-6.ts`
**Dependencies**: None — all infrastructure already exists

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

- `src/data/lessons/building/module-6.ts` (all ~65 lines) — **Why**: The file to modify. Only 3 lessons — 2 spread from shared, 1 inline. Read entire file.
- `src/data/lessons/module-6.ts` (find `module6Lessons[1]` and `module6Lessons[2]`) — **Why**: Contains the shared lessons. `module6Lessons[1]` = "Case Study: Ricecrete Family Home" (8 blocks), `module6Lessons[2]` = "Case Study: Bamboo Grid-Shell Pavilion" (7 blocks). Read these to copy content.
- `src/types/course.ts` — **Why**: Defines `LessonContent` with `_ceb` optional fields.

### Patterns to Follow

**Translation field pattern**:
```typescript
{ type: "paragraph", text: "English text", text_ceb: "Cebuano text" }
{ type: "list", items: ["Item 1"], items_ceb: ["Aytem 1"] }
```

**Shared lesson override pattern** — Same as Modules 1 and 4. Replace spreads with full inline objects.

**Translation quality guidelines**:
- Natural conversational Cebuano (Bisaya)
- Keep English for: "ricecrete", "grid-shell", "form-finding", "double curvature", "Bamboo U", "IBUKU", "SketchUp", URLs, email addresses
- `src`, `videoId`, `level`, `duration` fields do NOT get translated

---

## STEP-BY-STEP TASKS

### Task 1: UPDATE `src/data/lessons/building/module-6.ts` — Override shared lessons and translate all 3 lessons

**Read first**: `src/data/lessons/module-6.ts` to get the full content of `module6Lessons[1]` (8 blocks) and `module6Lessons[2]` (7 blocks).

- **REMOVE** the import of `module6Lessons` from `"../module-6"`
- **REPLACE** the 2 spread lessons with full inline lesson objects including `_ceb` fields
- **ADD** `_ceb` fields to the existing inline lesson (b-lesson-3, "What to Do Next: Building Knowledge", 12 blocks)
- **ADD** `title_ceb` to all 3 lesson objects

**Lesson b-lesson-1: "Case Study: Ricecrete Family Home"** (8 blocks — from shared):
- 1 overview (items_ceb), 1 paragraph (text_ceb), 1 youtube (title_ceb/caption_ceb if present), 2 headings (text_ceb), 2 lists (items_ceb), 1 tip (text_ceb)

**Lesson b-lesson-2: "Case Study: Bamboo Grid-Shell Pavilion"** (7 blocks — from shared):
- 1 overview (items_ceb), 1 paragraph (text_ceb), 1 youtube (title_ceb/caption_ceb if present), 1 heading (text_ceb), 1 paragraph (text_ceb), 1 list (items_ceb), 1 tip (text_ceb)

**Lesson b-lesson-3: "What to Do Next: Building Knowledge"** (12 blocks — inline):
- 1 overview (items_ceb), 2 paragraph (text_ceb), 1 youtube (title_ceb if present), 4 heading (text_ceb), 2 list (items_ceb), 1 paragraph (text_ceb), 1 tip (text_ceb)

- **VALIDATE**: `pnpm build` — zero errors
- **VALIDATE**: `pnpm lint` — zero errors

---

## VALIDATION COMMANDS

```bash
pnpm build
pnpm lint
```

---

## ACCEPTANCE CRITERIA

- [ ] All 3 Module 6 lessons have `title_ceb`
- [ ] All ~27 content blocks have appropriate `_ceb` fields
- [ ] Shared lessons from `module-6.ts` are NOT modified (design course unaffected)
- [ ] Building module file no longer imports from `../module-6`
- [ ] `pnpm build` passes with zero errors
- [ ] `pnpm lint` passes with zero errors

---

## COMPLETION CHECKLIST

- [ ] Shared lessons overridden with translations
- [ ] Inline lesson translated
- [ ] Export structure verified
- [ ] Build passes
- [ ] Lint passes

---

## NOTES

### Smallest Module

Only 27 blocks total — this is the quickest translation task. Good candidate for doing first as a warm-up.

### Confidence Score: 9/10

Small, straightforward. Two shared lessons to override but very few blocks each.
