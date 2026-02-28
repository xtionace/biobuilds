# Feature: Cebuano Translation — Building Module 1

The following plan should be complete, but validate codebase patterns and task sanity before implementing.

Pay special attention to naming of existing types. Import from the right files.

## Feature Description

Add Cebuano (Bisaya) translations to all 6 lessons in Building Module 1: **Bamboo as a Building Material**. This module has ~127 content blocks across 6 lessons. Two lessons (b-lesson-1 and b-lesson-2) are spread from the shared `module-1.ts` file and need their content copied into the building version with `_ceb` fields added.

## User Story

As a **Visayan builder**
I want to **read Module 1 lessons in Cebuano**
So that **I can learn bamboo material science in my native language**

## Problem Statement

Module 1 lesson content is English-only. The language infrastructure is complete (context, provider, LessonRenderer, UI strings) but lesson content blocks lack `_ceb` translation fields.

## Solution Statement

Add `text_ceb`, `items_ceb`, `title_ceb`, `caption_ceb`, and `alt_ceb` fields to every translatable content block in all 6 lessons. For the 2 shared lessons, copy the full content array into the building module file and add translations there, so the shared source stays clean for the design course.

## Feature Metadata

**Feature Type**: Content Translation
**Estimated Complexity**: High (volume of content blocks, not architectural complexity)
**Primary Systems Affected**: `src/data/lessons/building/module-1.ts`
**Dependencies**: None — all infrastructure already exists

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

- `src/data/lessons/building/module-1.ts` (all 544 lines) — **Why**: The file to modify. Contains 4 inline lessons and 2 spread from shared. You must read the entire file.
- `src/data/lessons/module-1.ts` (lines 1-200 approx) — **Why**: Contains the shared `module1Lessons` array. You need to read `module1Lessons[1]` (15 content blocks) and `module1Lessons[2]` (22 content blocks) to copy their content into the building version.
- `src/types/course.ts` — **Why**: Defines `LessonContent` with `_ceb` optional fields: `text_ceb`, `items_ceb`, `title_ceb`, `caption_ceb`, `alt_ceb`. Also `Lesson` with `title_ceb`.
- `src/components/LessonRenderer.tsx` (lines 1-30) — **Why**: Shows how `getText()` and `getItems()` resolve `_ceb` fields. Confirms field naming convention.

### New Files to Create

None — this is a modification of an existing file only.

### Patterns to Follow

**Translation field pattern** (from `src/types/course.ts`):
```typescript
// For every block with text:
{ type: "paragraph", text: "English text here", text_ceb: "Cebuano text here" }

// For every block with items:
{ type: "list", items: ["Item 1", "Item 2"], items_ceb: ["Aytem 1", "Aytem 2"] }

// For blocks with title (youtube, heading):
{ type: "heading", text: "English heading", text_ceb: "Cebuano heading" }

// For image blocks:
{ type: "image", src: "/path.jpg", alt: "English alt", alt_ceb: "Cebuano alt", caption: "English caption", caption_ceb: "Cebuano caption" }

// For overview blocks:
{ type: "overview", items: ["Learn X", "Learn Y"], items_ceb: ["Tun-i ang X", "Tun-i ang Y"] }

// For lesson objects:
{ id: "b-lesson-1", title: "English Title", title_ceb: "Cebuano Title", duration: "8 min", content: [...] }
```

**Shared lesson override pattern** — Instead of:
```typescript
{ ...module1Lessons[1], id: "b-lesson-1" }
```
Expand to a full inline lesson object with its own `content` array + `_ceb` fields:
```typescript
{
  id: "b-lesson-1",
  title: "Understanding Bamboo as a Building Material",
  title_ceb: "Pagsabot sa Kawayan isip Materyales sa Pagtukod",
  duration: "8 min",
  content: [
    // Copy all content blocks from module1Lessons[1].content
    // Add _ceb fields to each block
  ]
}
```

**Translation quality guidelines**:
- Use natural conversational Cebuano (Bisaya), not stiff formal Filipino
- Technical construction terms familiar to Visayan builders
- Keep English for terms with no common Cebuano equivalent: "ricecrete", "formwork", "post-and-beam", "grid-shell", "pH level", "borax", "boric acid", species names
- `src`/`videoId`/`level` fields do NOT get translated — only text content fields

---

## IMPLEMENTATION PLAN

### Phase 1: Override Shared Lessons

Copy the content from `module1Lessons[1]` and `module1Lessons[2]` into full inline lesson objects in the building module file, removing the spread imports. Add `_ceb` fields to every block.

### Phase 2: Translate Inline Lessons

Add `_ceb` fields to the 4 existing inline lessons (b-lesson-3 through b-lesson-6).

### Phase 3: Add Lesson Title Translations

Add `title_ceb` to every lesson object.

---

## STEP-BY-STEP TASKS

### Task 1: UPDATE `src/data/lessons/building/module-1.ts` — Override shared lessons with translated copies

**Read first**: `src/data/lessons/module-1.ts` to get the full content of `module1Lessons[1]` (15 blocks) and `module1Lessons[2]` (22 blocks).

- **REMOVE** the import of `module1Lessons` from `"../module-1"`
- **REMOVE** the `existingLessons` array that uses spread
- **REPLACE** with full inline lesson objects that include `title_ceb` and `_ceb` fields on every content block
- **KEEP** the same `id`, `title`, and `duration` values

**Lesson b-lesson-1: "Understanding Bamboo as a Building Material"** (15 content blocks):
- 1 overview block (5 items → needs `items_ceb`)
- 5 paragraph blocks (each needs `text_ceb`)
- 2 heading blocks (each needs `text_ceb`)
- 2 list blocks (each needs `items_ceb`)
- 1 image block (needs `alt_ceb`, `caption_ceb`)
- 1 tip block (needs `text_ceb`)
- 1 warning block (needs `text_ceb`)
- Title: add `title_ceb`

**Lesson b-lesson-2: "Key Design Principles for Bamboo Structures"** (22 content blocks):
- 1 overview block (5 items → needs `items_ceb`)
- 6 paragraph blocks (each needs `text_ceb`)
- 5 heading blocks (each needs `text_ceb`)
- 2 list blocks (each needs `items_ceb`)
- 4 step blocks (each needs `text_ceb`)
- 1 tip block (needs `text_ceb`)
- 1 warning block (needs `text_ceb`)
- Title: add `title_ceb`

- **VALIDATE**: `pnpm build` — zero errors

### Task 2: UPDATE `src/data/lessons/building/module-1.ts` — Translate inline lessons b-lesson-3 through b-lesson-6

Add `_ceb` fields to every content block and `title_ceb` to every lesson:

**Lesson b-lesson-3: "Bamboo Species Selection for Builders"** (22 blocks):
- 1 overview (items_ceb), 4 paragraph (text_ceb), 5 heading (text_ceb), 5 list (items_ceb), 1 image (alt_ceb, caption_ceb), 2 tip (text_ceb), 1 warning (text_ceb)
- Title_ceb needed

**Lesson b-lesson-4: "Bamboo Treatment and Preservation"** (26 blocks):
- 1 overview (items_ceb), 5 paragraph (text_ceb), 7 heading (text_ceb), 1 list (items_ceb), 6 step (text_ceb), 2 tip (text_ceb), 1 warning (text_ceb), 1 image (alt_ceb, caption_ceb)
- Title_ceb needed

**Lesson b-lesson-5: "Bamboo Grading and Quality Control"** (21 blocks):
- 1 overview (items_ceb), 4 paragraph (text_ceb), 5 heading (text_ceb), 6 list (items_ceb), 1 tip (text_ceb), 1 warning (text_ceb)
- Title_ceb needed

**Lesson b-lesson-6: "Module Project: Evaluate and Source Bamboo"** (20 blocks):
- 1 overview (items_ceb), 3 paragraph (text_ceb), 5 heading (text_ceb), 3 list (items_ceb), 3 step (text_ceb), 1 tip (text_ceb)
- Title_ceb needed

- **VALIDATE**: `pnpm build` — zero errors

### Task 3: UPDATE `src/data/lessons/building/module-1.ts` — Fix export structure

After inlining the shared lessons, update the export to combine all 6 lessons into the `buildingModule1Lessons` array. The old pattern was:
```typescript
export const buildingModule1Lessons: Lesson[] = [
  ...existingLessons,
  ...placeholderLessons,
]
```
This should become a flat array or keep the split but with inline lessons instead of spreads:
```typescript
export const buildingModule1Lessons: Lesson[] = [
  lesson1, lesson2, ...placeholderLessons,
]
```
Or simply list all 6 lessons directly.

- **VALIDATE**: `pnpm build` — zero errors

---

## TESTING STRATEGY

### Validation

No test framework. Validation is:
1. `pnpm build` — TypeScript compilation, zero errors
2. `pnpm lint` — zero errors
3. Manual: navigate to `/learn/building/module/b-module-1/lesson/b-lesson-1`, switch to Cebuano, verify content renders in Cebuano

### Edge Cases

- Missing `_ceb` field on any block → falls back to English (LessonRenderer handles this)
- Shared lessons in design course (`module1Lessons[1]` and `[2]`) remain English-only — must NOT be modified
- `src`, `videoId`, `level`, `duration` fields stay unchanged

---

## VALIDATION COMMANDS

```bash
pnpm build
pnpm lint
```

---

## ACCEPTANCE CRITERIA

- [ ] All 6 Module 1 lessons have `title_ceb` on the lesson object
- [ ] All ~127 content blocks have appropriate `_ceb` fields
- [ ] Shared lessons from `module-1.ts` are NOT modified (design course unaffected)
- [ ] Building module file no longer imports from `../module-1` (content is fully inlined)
- [ ] `pnpm build` passes with zero errors
- [ ] `pnpm lint` passes with zero errors
- [ ] Switching to Cebuano on any Module 1 lesson shows translated content

---

## COMPLETION CHECKLIST

- [ ] Task 1 completed — shared lessons overridden with translations
- [ ] Task 2 completed — inline lessons translated
- [ ] Task 3 completed — export structure verified
- [ ] Build passes
- [ ] Lint passes

---

## NOTES

### Translation Quality

AI-generated Cebuano will need human review, especially for construction terminology. Use natural Bisaya phrasing. When in doubt, keep technical terms in English.

### File Size Impact

Inlining the 2 shared lessons and adding `_ceb` fields roughly doubles file length from ~544 to ~1,100+ lines. This is expected and acceptable.

### Confidence Score: 8/10

Straightforward data file modification. Main risk is translation quality (which needs human review regardless) and correctly copying the shared lesson content.
