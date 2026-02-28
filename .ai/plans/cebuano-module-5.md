# Feature: Cebuano Translation — Building Module 5

The following plan should be complete, but validate codebase patterns and task sanity before implementing.

Pay special attention to naming of existing types. Import from the right files.

## Feature Description

Add Cebuano (Bisaya) translations to all 6 lessons in Building Module 5: **Foundations & Hybrid Systems**. This module has ~129 content blocks across 6 lessons. All lessons are defined inline (no shared imports) — the cleanest module to translate.

## User Story

As a **Visayan builder**
I want to **read Module 5 lessons in Cebuano**
So that **I can learn foundation and hybrid construction in my native language**

## Problem Statement

Module 5 lesson content is English-only. The language infrastructure is complete but lesson content blocks lack `_ceb` translation fields.

## Solution Statement

Add `text_ceb`, `items_ceb`, `title_ceb`, `caption_ceb`, and `alt_ceb` fields to every translatable content block in all 6 lessons.

## Feature Metadata

**Feature Type**: Content Translation
**Estimated Complexity**: High (volume)
**Primary Systems Affected**: `src/data/lessons/building/module-5.ts`
**Dependencies**: None — all infrastructure already exists

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

- `src/data/lessons/building/module-5.ts` (all 797 lines) — **Why**: The file to modify. All 6 lessons are directly exported as an array (no `existingLessons`/`placeholderLessons` split). Read entire file.
- `src/types/course.ts` — **Why**: Defines `LessonContent` with `_ceb` optional fields.
- `src/components/LessonRenderer.tsx` (lines 1-30) — **Why**: Shows how `_ceb` fields are resolved.

### Patterns to Follow

**Translation field pattern**:
```typescript
{ type: "paragraph", text: "English text", text_ceb: "Cebuano text" }
{ type: "list", items: ["Item 1"], items_ceb: ["Aytem 1"] }
```

**Export pattern** — Module 5 uses a direct array export (different from modules 1-4):
```typescript
export const buildingModule5Lessons: Lesson[] = [ /* all 6 lessons */ ]
```
Keep this pattern. Just add `_ceb` fields to the existing objects.

**Translation quality guidelines**:
- Natural conversational Cebuano (Bisaya)
- Keep English for: "foundation", "footing", "slab-on-grade", "pier", "rebar", "bamboo-to-concrete", "hybrid", "infill", "PVC", "MEP", species names
- `src`, `videoId`, `level`, `duration` fields do NOT get translated

---

## STEP-BY-STEP TASKS

### Task 1: UPDATE `src/data/lessons/building/module-5.ts` — Add Cebuano translations to all 6 lessons

Read the entire file first, then add `_ceb` fields to every translatable content block and `title_ceb` to every lesson object.

**Lesson b-lesson-1: "Foundation Systems for Bamboo Buildings"** (~22 blocks)
**Lesson b-lesson-2: "Bamboo-to-Concrete Connections"** (~23 blocks)
**Lesson b-lesson-3: "Hybrid Bamboo-Ricecrete Wall Systems"** (~23 blocks)
**Lesson b-lesson-4: "Floor Systems and Slabs"** (~18 blocks)
**Lesson b-lesson-5: "Utilities and Services Integration"** (~23 blocks)
**Lesson b-lesson-6: "Module Project: Design a Hybrid Foundation"** (~20 blocks)

For each block:
- `paragraph` → add `text_ceb`
- `heading` → add `text_ceb`
- `list` → add `items_ceb`
- `overview` → add `items_ceb`
- `tip` → add `text_ceb`
- `warning` → add `text_ceb`
- `step` → add `text_ceb`
- `youtube` → add `title_ceb` and `caption_ceb` if those fields exist
- `image` → add `alt_ceb` and `caption_ceb` if those fields exist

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

- [ ] All 6 Module 5 lessons have `title_ceb`
- [ ] All ~129 content blocks have appropriate `_ceb` fields
- [ ] `pnpm build` passes with zero errors
- [ ] `pnpm lint` passes with zero errors
- [ ] Switching to Cebuano on any Module 5 lesson shows translated content

---

## COMPLETION CHECKLIST

- [ ] All 6 lessons translated
- [ ] Build passes
- [ ] Lint passes

---

## NOTES

### Confidence Score: 9/10

Cleanest module — all inline, direct array export. No shared lesson complications.
