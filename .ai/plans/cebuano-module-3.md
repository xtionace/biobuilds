# Feature: Cebuano Translation — Building Module 3

The following plan should be complete, but validate codebase patterns and task sanity before implementing.

Pay special attention to naming of existing types. Import from the right files.

## Feature Description

Add Cebuano (Bisaya) translations to all 6 lessons in Building Module 3: **Ricecrete & Ecocrete**. This module has ~143 content blocks across 6 lessons (the densest module — lesson 2 alone has 41 blocks). All lessons are defined inline (no shared imports).

## User Story

As a **Visayan builder**
I want to **read Module 3 lessons in Cebuano**
So that **I can learn ricecrete science and mix design in my native language**

## Problem Statement

Module 3 lesson content is English-only. The language infrastructure is complete but lesson content blocks lack `_ceb` translation fields.

## Solution Statement

Add `text_ceb`, `items_ceb`, `title_ceb`, `caption_ceb`, and `alt_ceb` fields to every translatable content block in all 6 lessons.

## Feature Metadata

**Feature Type**: Content Translation
**Estimated Complexity**: High (highest content volume of all modules)
**Primary Systems Affected**: `src/data/lessons/building/module-3.ts`
**Dependencies**: None — all infrastructure already exists

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

- `src/data/lessons/building/module-3.ts` (all 837 lines) — **Why**: The file to modify. All 6 lessons inline. This is the densest module. Read entire file.
- `src/types/course.ts` — **Why**: Defines `LessonContent` with `_ceb` optional fields: `text_ceb`, `items_ceb`, `title_ceb`, `caption_ceb`, `alt_ceb`. Also `Lesson` with `title_ceb`.
- `src/components/LessonRenderer.tsx` (lines 1-30) — **Why**: Shows how `getText()` and `getItems()` resolve `_ceb` fields.

### Patterns to Follow

**Translation field pattern** (from `src/types/course.ts`):
```typescript
{ type: "paragraph", text: "English text", text_ceb: "Cebuano text" }
{ type: "list", items: ["Item 1"], items_ceb: ["Aytem 1"] }
{ type: "heading", text: "English heading", text_ceb: "Cebuano heading" }
{ type: "image", src: "/path.jpg", alt: "English alt", alt_ceb: "Cebuano alt", caption: "English cap", caption_ceb: "Cebuano cap" }
{ type: "overview", items: ["Learn X"], items_ceb: ["Tun-i ang X"] }
```

**Translation quality guidelines**:
- Natural conversational Cebuano (Bisaya)
- Keep English for: "ricecrete", "limecrete", "ecocrete", "pH", "MPa", "PSI", "formwork", "curing", "slump test", chemical names (borax, boric acid, calcium hydroxide), measurement units
- `src`, `videoId`, `level`, `duration` fields do NOT get translated

---

## STEP-BY-STEP TASKS

### Task 1: UPDATE `src/data/lessons/building/module-3.ts` — Add Cebuano translations to all 6 lessons

Read the entire file first, then add `_ceb` fields to every translatable content block and `title_ceb` to every lesson object.

**Lesson b-lesson-1: "Introduction to Ricecrete and Limecrete"** (~28 blocks)
**Lesson b-lesson-2: "Ricecrete as a Building System"** (~41 blocks) ← largest single lesson
**Lesson b-lesson-3: "Ricecrete Mix Design and Testing"** (~17 blocks)
**Lesson b-lesson-4: "Curing, Drying, and Finishing Ricecrete"** (~18 blocks)
**Lesson b-lesson-5: "Ricecrete Performance and Testing"** (~15 blocks)
**Lesson b-lesson-6: "Module Project: Plan a Ricecrete Wall"** (~24 blocks)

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

- **GOTCHA**: Lesson 2 has 41 blocks — this is the single largest lesson. Take care to translate all blocks without skipping any.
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

- [ ] All 6 Module 3 lessons have `title_ceb`
- [ ] All ~143 content blocks have appropriate `_ceb` fields
- [ ] `pnpm build` passes with zero errors
- [ ] `pnpm lint` passes with zero errors
- [ ] Switching to Cebuano on any Module 3 lesson shows translated content

---

## COMPLETION CHECKLIST

- [ ] All 6 lessons translated
- [ ] Build passes
- [ ] Lint passes

---

## NOTES

### File Size Impact

Adding `_ceb` fields roughly doubles file length from ~837 to ~1,700+ lines. Expected and acceptable.

### Confidence Score: 9/10

All inline content, no shared lesson complications. Pure data-level field additions. Volume is high but pattern is repetitive.
