# Feature: Cebuano Translation — Building Module 4

The following plan should be complete, but validate codebase patterns and task sanity before implementing.

Pay special attention to naming of existing types. Import from the right files.

## Feature Description

Add Cebuano (Bisaya) translations to all 6 lessons in Building Module 4: **Formwork & Wall Systems**. This module has ~118 content blocks across 6 lessons. One lesson (b-lesson-1) is spread from the shared `module-3.ts` file and needs its content copied inline with `_ceb` fields added.

## User Story

As a **Visayan builder**
I want to **read Module 4 lessons in Cebuano**
So that **I can learn formwork construction in my native language**

## Problem Statement

Module 4 lesson content is English-only. The language infrastructure is complete but lesson content blocks lack `_ceb` translation fields.

## Solution Statement

Add `_ceb` fields to every translatable content block. For the 1 shared lesson, copy the full content array into the building module file with translations, so the shared source stays clean for the design course.

## Feature Metadata

**Feature Type**: Content Translation
**Estimated Complexity**: Medium-High
**Primary Systems Affected**: `src/data/lessons/building/module-4.ts`
**Dependencies**: None — all infrastructure already exists

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

- `src/data/lessons/building/module-4.ts` (all 619 lines) — **Why**: The file to modify. Contains 5 inline lessons and 1 spread from shared. Read entire file.
- `src/data/lessons/module-3.ts` (find `module3Lessons[1]`, "Formwork Design Principles") — **Why**: Contains the shared lesson with 15 content blocks. You need to copy its content into the building version.
- `src/types/course.ts` — **Why**: Defines `LessonContent` with `_ceb` optional fields.
- `src/components/LessonRenderer.tsx` (lines 1-30) — **Why**: Shows how `_ceb` fields are resolved.

### Patterns to Follow

**Translation field pattern**:
```typescript
{ type: "paragraph", text: "English text", text_ceb: "Cebuano text" }
{ type: "list", items: ["Item 1"], items_ceb: ["Aytem 1"] }
{ type: "step", text: "Step 1 — Do X", text_ceb: "Lakang 1 — Buhata ang X" }
```

**Shared lesson override pattern** — Instead of:
```typescript
{ ...module3Lessons[1], id: "b-lesson-1" }
```
Expand to a full inline lesson object with its own `content` array + `_ceb` fields.

**Translation quality guidelines**:
- Natural conversational Cebuano (Bisaya)
- Keep English for: "formwork", "plywood", "tie rod", "lintel", "buck", "rebar", "reinforcement", "cast-in-place", "ricecrete"
- `src`, `videoId`, `level`, `duration` fields do NOT get translated

**GOTCHA**: The shared lesson `module3Lessons[1]` ("Formwork Design Principles") ends with a heading "What to Design in SketchUp" and a paragraph about the next SketchUp lesson — this is design-course-oriented text that leaked into the building course through the spread. When you copy and translate it, you may either keep it as-is (it's harmless) or note it for future cleanup. Do NOT modify the shared source file.

---

## STEP-BY-STEP TASKS

### Task 1: UPDATE `src/data/lessons/building/module-4.ts` — Override shared lesson and translate all 6 lessons

**Read first**: `src/data/lessons/module-3.ts` to get the full content of `module3Lessons[1]` (15 blocks).

- **REMOVE** the import of `module3Lessons` from `"../module-3"` 
- **REPLACE** the spread lesson with a full inline lesson object including `title_ceb` and `_ceb` fields on every content block
- **ADD** `_ceb` fields to all 5 remaining inline lessons

**Lesson b-lesson-1: "Formwork Design Principles"** (15 blocks — from shared):
- 1 overview, 2 paragraphs, 2 headings, 1 list, 5 steps, 1 tip, 1 heading, 1 paragraph, 1 youtube
- Title_ceb needed

**Lesson b-lesson-2: "Wall Openings: Doors and Windows"** (~11 blocks)
**Lesson b-lesson-3: "Building Formwork Panels"** (~27 blocks)
**Lesson b-lesson-4: "Reinforcement in Ricecrete Walls"** (~23 blocks)
**Lesson b-lesson-5: "Cast-in-Place Construction Sequence"** (~24 blocks)
**Lesson b-lesson-6: "Module Project: Build a Sample Wall Panel"** (~18 blocks)

- **VALIDATE**: `pnpm build` — zero errors
- **VALIDATE**: `pnpm lint` — zero errors

### Task 2: UPDATE export structure

After inlining the shared lesson, update the export to not reference the old spread. The pattern should match a flat array of all 6 lessons.

- **VALIDATE**: `pnpm build` — zero errors

---

## VALIDATION COMMANDS

```bash
pnpm build
pnpm lint
```

---

## ACCEPTANCE CRITERIA

- [ ] All 6 Module 4 lessons have `title_ceb`
- [ ] All ~118 content blocks have appropriate `_ceb` fields
- [ ] Shared lesson from `module-3.ts` is NOT modified (design course unaffected)
- [ ] Building module file no longer imports from `../module-3`
- [ ] `pnpm build` passes with zero errors
- [ ] `pnpm lint` passes with zero errors

---

## COMPLETION CHECKLIST

- [ ] Shared lesson overridden with translations
- [ ] Inline lessons translated
- [ ] Export structure verified
- [ ] Build passes
- [ ] Lint passes

---

## NOTES

### Confidence Score: 8/10

One shared lesson to override (simpler than Module 1 which has 2). Rest is inline content.
