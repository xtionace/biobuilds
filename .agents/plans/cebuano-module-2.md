# Feature: Cebuano Translation — Building Module 2

The following plan should be complete, but validate codebase patterns and task sanity before implementing.

Pay special attention to naming of existing types. Import from the right files.

## Feature Description

Add Cebuano (Bisaya) translations to all 6 lessons in Building Module 2: **Bamboo Structural Systems**. This module has ~136 content blocks across 6 lessons. All lessons are defined inline (no shared imports), so this is a straightforward field-addition task.

## User Story

As a **Visayan builder**
I want to **read Module 2 lessons in Cebuano**
So that **I can learn bamboo structural systems in my native language**

## Problem Statement

Module 2 lesson content is English-only. The language infrastructure is complete but lesson content blocks lack `_ceb` translation fields.

## Solution Statement

Add `text_ceb`, `items_ceb`, `title_ceb`, `caption_ceb`, and `alt_ceb` fields to every translatable content block in all 6 lessons.

## Feature Metadata

**Feature Type**: Content Translation
**Estimated Complexity**: High (volume)
**Primary Systems Affected**: `src/data/lessons/building/module-2.ts`
**Dependencies**: None — all infrastructure already exists

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

- `src/data/lessons/building/module-2.ts` (all 828 lines) — **Why**: The file to modify. All 6 lessons inline. Read entire file.
- `src/types/course.ts` — **Why**: Defines `LessonContent` with `_ceb` optional fields: `text_ceb`, `items_ceb`, `title_ceb`, `caption_ceb`, `alt_ceb`. Also `Lesson` with `title_ceb`.
- `src/components/LessonRenderer.tsx` (lines 1-30) — **Why**: Shows how `getText()` and `getItems()` resolve `_ceb` fields.

### Patterns to Follow

**Translation field pattern** (from `src/types/course.ts`):
```typescript
// For every block with text:
{ type: "paragraph", text: "English text", text_ceb: "Cebuano text" }

// For every block with items:
{ type: "list", items: ["Item 1"], items_ceb: ["Aytem 1"] }

// For heading blocks:
{ type: "heading", text: "English heading", text_ceb: "Cebuano heading" }

// For image blocks:
{ type: "image", src: "/path.jpg", alt: "English alt", alt_ceb: "Cebuano alt", caption: "English caption", caption_ceb: "Cebuano caption" }

// For overview blocks:
{ type: "overview", items: ["Learn X"], items_ceb: ["Tun-i ang X"] }

// For lesson objects:
{ id: "b-lesson-1", title: "English Title", title_ceb: "Cebuano Title", duration: "15 min", content: [...] }
```

**Translation quality guidelines**:
- Natural conversational Cebuano (Bisaya)
- Technical construction terms familiar to Visayan builders
- Keep English for: "post-and-beam", "mortise-and-tenon", "lashing", "joinery", "purlin", "rafter", "bracing", "truss", species names
- `src`, `videoId`, `level`, `duration` fields do NOT get translated

---

## STEP-BY-STEP TASKS

### Task 1: UPDATE `src/data/lessons/building/module-2.ts` — Add Cebuano translations to all 6 lessons

Read the entire file first, then add `_ceb` fields to every translatable content block and `title_ceb` to every lesson object.

**Lesson b-lesson-1: "Bamboo Structural Systems Deep Dive"** (~11 blocks)
**Lesson b-lesson-2: "Bamboo Joinery Techniques"** (~27 blocks)
**Lesson b-lesson-3: "Load Paths in Bamboo Frames"** (~24 blocks)
**Lesson b-lesson-4: "Roof Framing for Bamboo Structures"** (~27 blocks)
**Lesson b-lesson-5: "Building a Bamboo Post-and-Beam Frame"** (~29 blocks)
**Lesson b-lesson-6: "Module Project: Plan a Bamboo Pavilion Build"** (~18 blocks)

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

- [ ] All 6 Module 2 lessons have `title_ceb`
- [ ] All ~136 content blocks have appropriate `_ceb` fields
- [ ] `pnpm build` passes with zero errors
- [ ] `pnpm lint` passes with zero errors
- [ ] Switching to Cebuano on any Module 2 lesson shows translated content

---

## COMPLETION CHECKLIST

- [ ] All 6 lessons translated
- [ ] Build passes
- [ ] Lint passes

---

## NOTES

### File Size Impact

Adding `_ceb` fields roughly doubles file length from ~828 to ~1,600+ lines. Expected and acceptable.

### Confidence Score: 9/10

All inline content, no shared lesson complications. Pure data-level field additions.
