# Feature: SketchUp Screenshots via Playwright MCP for Design Course Module 3

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Capture SketchUp for Web screenshots using Playwright MCP and embed them into Design Course Module 3 (Modeling Ecocrete Walls & Formwork). Module 3 teaches SketchUp modeling for formwork design, material quantity calculations, and ricecrete wall system projects — all in SketchUp, all automatable via Playwright.

Currently all 3 lessons in this module have **zero** `type: "image"` blocks. Learners must follow complex 3D modeling instructions with no visual reference.

## User Story

As a **learner working through the Ecocrete Walls & Formwork module**
I want to **see screenshots of SketchUp showing formwork models, material quantity panels, and wall system designs**
So that I can **follow along confidently and verify my models match the expected output**

## Problem Statement

Design Module 3 has 3 lessons teaching SketchUp formwork modeling. All lessons are pure text + step blocks with zero screenshots. Learners must mentally visualize complex 3D operations like Push/Pull for formwork panels, Offset for wall cavities, and Tags for layer organization without any visual confirmation.

## Solution Statement

Use Playwright MCP to navigate SketchUp for Web, perform the modeling operations described in each lesson, and capture screenshots at key steps. Save to `public/images/lessons/design/d-m3/`, optimize, and insert `{ type: "image" }` blocks into the shared lesson data file.

## Feature Metadata

**Feature Type**: Enhancement
**Estimated Complexity**: High (Playwright automation + data file edits)
**Primary Systems Affected**: `src/data/lessons/module-3.ts` (shared), `public/images/lessons/design/d-m3/`
**Dependencies**: Playwright MCP (`.vscode/mcp.json`), SketchUp for Web (app.sketchup.com), Trimble ID auth

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

- `src/types/course.ts` — `LessonContent` type; `"image"` variant uses `src`, `alt`, `caption` fields
- `src/components/LessonRenderer.tsx` (lines ~117-131) — How `"image"` blocks render: `<figure>` with `<img>` (lazy, async, w-full rounded-xl border object-cover) + optional `<figcaption>`
- `src/data/lessons/module-3.ts` — Shared lesson content for Module 3. Design course uses lessons at indices [2, 4, 5] (Modeling Formwork, Calculating Quantities, Module Project)
- `src/data/lessons/design/module-3.ts` — Design course Module 3 wrapper that cherry-picks from shared module-3
- `src/data/lessons/module-1.ts` — **Reference example**: Contains `type: "image"` blocks inserted after Playwright capture (see how M1 images were added)
- `public/images/lessons/design/d-m1/` — 10 existing SketchUp screenshots showing file naming and storage pattern
- `public/images/lessons/design/d-m2/` — 3 existing SketchUp screenshots
- `scripts/optimize-assets.mjs` — Image optimization script

### New Files to Create

**Screenshot assets (captured via Playwright):**

`public/images/lessons/design/d-m3/`:

**Lesson 1: Modeling Formwork in SketchUp** (~3-4 screenshots)
- `wall-cavity-offset.png` — Rectangle with Offset showing inner/outer formwork panels and wall cavity
- `formwork-panel-pushpull.png` — Push/Pull extruding a formwork panel to height
- `tie-rod-cylinders.png` — Small cylinders representing tie rods through the wall assembly
- `tags-panel-layers.png` — Tags panel showing Frame, Wall Cavity, Formwork layers with visibility toggles

**Lesson 2: Calculating Material Quantities** (~2-3 screenshots)
- `entity-info-volume.png` — Entity Info panel showing solid volume of a wall section
- `generate-report-dialog.png` — Generate Report dialog for material takeoff
- `material-takeoff-example.png` — Example material quantity summary (could be a text overlay or SketchUp labels)

**Lesson 3: Module Project — Design a Ricecrete Wall System** (~3-4 screenshots)
- `wall-system-perspective.png` — Complete wall system model: bamboo frame + formwork + wall cavity
- `section-cut-wall.png` — Section cut view through the wall showing layers
- `window-buck-detail.png` — Close-up of a window/door buck (opening) in the formwork
- `completed-project-view.png` — Final project from a presentation angle

### Relevant Documentation

- [SketchUp for Web](https://app.sketchup.com/) — The web application being automated via Playwright
  - Why: Understand the UI layout, tool locations, and canvas behavior for screenshot capture
- [Playwright MCP Configuration](file://.vscode/mcp.json) — Local MCP setup for Playwright browser automation
  - Why: Required for launching and controlling the browser session
- [SketchUp Push/Pull Tool](https://help.sketchup.com/en/sketchup/pushing-and-pulling-shapes-3d) — Official docs for the primary modeling tool in this module
  - Why: Shows expected behavior for formwork extrusion steps
- [SketchUp Tags](https://help.sketchup.com/en/sketchup/controlling-visibility-tags) — Tags panel documentation
  - Why: Lesson 1 teaches layer organization via Tags

### Patterns to Follow

**File naming**: Lowercase kebab-case descriptive names, `.png` extension
**Storage path**: `public/images/lessons/design/d-m3/{name}.png`
**Image block format**:
```typescript
{
  type: "image",
  src: "/images/lessons/design/d-m3/{name}.png",
  alt: "Descriptive alt text for accessibility",
  caption: "Brief explanatory caption for learners",
}
```

**Placement rule**: Insert image blocks immediately AFTER the step or paragraph they illustrate. Never before the text that sets up the concept.

**Image optimization**: After capture, run `node scripts/optimize-assets.mjs` or manually verify:
- PNG format, max 1200px wide
- Target <50KB per image
- WebP conversion if optimize script supports it

---

## IMPLEMENTATION PLAN

### Phase 1: Setup & Auth

1. Start dev server: `pnpm dev`
2. Navigate Playwright to `app.sketchup.com`
3. Authenticate with Trimble ID (manual, one-time)
4. Create new model with "Simple" template

### Phase 2: Capture Screenshots

For each lesson, follow the modeling steps described in the lesson text, capturing screenshots at key moments.

### Phase 3: Optimize Assets

Run `node scripts/optimize-assets.mjs` to optimize all new screenshots.

### Phase 4: Insert Image Blocks

Edit `src/data/lessons/module-3.ts` to insert `{ type: "image" }` blocks at appropriate positions within each lesson's content array.

### Phase 5: Verify

Build and manually check that images render correctly at all viewports.

---

## STEP-BY-STEP TASKS

### Task 1: READ lesson data files

- **IMPLEMENT**: Read `src/data/lessons/module-3.ts` to understand full lesson content and identify optimal image insertion points
- **ALSO READ**: `src/data/lessons/design/module-3.ts` to confirm which shared indices are used (expected: [2, 4, 5])
- **VALIDATE**: Confirm 0 existing `type: "image"` blocks in the relevant lessons

### Task 2: SETUP Playwright and SketchUp

- **IMPLEMENT**: Start dev server, launch Playwright browser, navigate to app.sketchup.com, authenticate
- **GOTCHA**: SketchUp for Web requires Trimble ID login via Google OAuth — must authenticate manually
- **VALIDATE**: Can interact with SketchUp canvas (orbit, select tools, etc.)

### Task 3: CAPTURE Lesson 1 screenshots (Modeling Formwork)

- **IMPLEMENT**: Follow the lesson steps to model formwork panels, capture 3-4 screenshots
- **SAVE TO**: `public/images/lessons/design/d-m3/`
- **VALIDATE**: Files exist and are reasonable size (<200KB each before optimization)

### Task 4: CAPTURE Lesson 2 screenshots (Material Quantities)

- **IMPLEMENT**: Use Entity Info, Generate Report to capture quantity-related screenshots
- **SAVE TO**: `public/images/lessons/design/d-m3/`
- **VALIDATE**: Files exist

### Task 5: CAPTURE Lesson 3 screenshots (Module Project)

- **IMPLEMENT**: Build the complete wall system model, capture perspective and section views
- **SAVE TO**: `public/images/lessons/design/d-m3/`
- **VALIDATE**: Files exist

### Task 6: OPTIMIZE assets

- **IMPLEMENT**: Run `node scripts/optimize-assets.mjs`
- **VALIDATE**: All images under target sizes

### Task 7: UPDATE module-3.ts with image blocks

- **IMPLEMENT**: Insert `{ type: "image" }` blocks at the identified insertion points in `src/data/lessons/module-3.ts`
- **PATTERN**: Follow the exact same pattern used in `module-1.ts` for M1 SketchUp images
- **GOTCHA**: Insert into the SHARED `module-3.ts`, not the design-specific wrapper
- **VALIDATE**: `grep -c '"image"' src/data/lessons/module-3.ts` returns count matching number of screenshots

### Task 8: BUILD and manual check

- **VALIDATE**: `pnpm build` — expect exit 0
- **VALIDATE**: Visit `/learn/design/module/d-module-3/lesson/d-lesson-1` etc. — images render correctly
- **VALIDATE**: Check mobile viewport — images should be responsive (w-full)

---

## TESTING STRATEGY

### Manual Validation

This is a content/asset task with no unit tests. Validation is visual:
1. **Build passes**: `pnpm build` exits 0
2. **Images load**: Every image URL resolves (no 404s)
3. **Alt text present**: Every image block has meaningful `alt` attribute
4. **Captions display**: Every image block has a `caption`
5. **Responsive**: Images scale properly at mobile (375px) and desktop (1440px) widths
6. **File sizes**: All images optimized (under 100KB each)

### Edge Cases

- SketchUp for Web session timeout mid-capture — re-authenticate and continue
- Screenshots with very small text (toolbar buttons) — capture at higher resolution, then crop
- Building course also uses shared module-3.ts — verify building wrapper cherry-picks different indices so building lessons don't inherit SketchUp screenshots (building uses indices that differ from design)

---

## VALIDATION COMMANDS

### Level 1: Build

```bash
pnpm build
```

### Level 2: Image count

```bash
# Count image blocks added
grep -c '"image"' src/data/lessons/module-3.ts

# Count files in directory
ls public/images/lessons/design/d-m3/ | wc -l
```

### Level 3: Manual

1. `pnpm dev`
2. Navigate to each Design Module 3 lesson
3. Verify images load, have alt text, captions display correctly
4. Check mobile viewport (375px)

---

## ACCEPTANCE CRITERIA

- [ ] 8-11 SketchUp screenshots captured and saved to `public/images/lessons/design/d-m3/`
- [ ] All images optimized (PNG, <100KB each, max 1200px wide)
- [ ] `{ type: "image" }` blocks inserted into `src/data/lessons/module-3.ts` at appropriate positions
- [ ] Each image has descriptive `alt` text and a `caption`
- [ ] Images render correctly in LessonRenderer at desktop and mobile viewports
- [ ] `pnpm build` passes with exit 0
- [ ] Commit: `feat: add SketchUp screenshots for design course module 3`

---

## NOTES

- Module 3 is the LAST SketchUp-based module in the design course. Modules 4 (Blender) and 5 (FreeCAD) require manual screenshots from native desktop apps — they cannot be automated via Playwright.
- The existing M1 plan (`sketchup-screenshots-design-m1-m2.md`) is the reference for how these captures work
- Some screenshots may need the model built up from previous lesson steps — plan the session to do lessons in order
- If SketchUp for Web auth expires mid-session, re-authenticate and continue

---

## REPORT

- **Summary**: Capture 8-11 SketchUp for Web screenshots via Playwright MCP for Design Module 3 (Modeling Ecocrete Walls & Formwork). Screenshots cover formwork modeling, material quantity calculations, and wall system project views. Insert as `{ type: "image" }` blocks in the shared `module-3.ts`.
- **Plan file**: `.ai/plans/sketchup-screenshots-design-m3.md`
- **Complexity**: High — Playwright automation of a complex WebGL application with manual auth step
- **Key risks**: (1) SketchUp for Web session timeouts, (2) Trimble ID OAuth requires manual intervention, (3) WebGL canvas screenshots may need viewport resizing for clarity, (4) Model complexity may vary from lesson text expectations
- **Confidence score**: 6/10 — Playwright + SketchUp Web is proven from M1/M2, but M3 formwork modeling is more complex. Auth and session stability are the main uncertainties.
