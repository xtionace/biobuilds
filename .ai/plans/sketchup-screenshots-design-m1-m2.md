# Feature: SketchUp Screenshots via Playwright MCP for Design Course Modules 1 & 2

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Capture annotated SketchUp for Web screenshots using Playwright MCP and embed them into the Design Course Module 1 and Module 2 lesson data. Currently, all SketchUp tutorial lessons are pure text — step blocks describe click-by-click operations without a single visual. This phase adds 2–5 screenshots per SketchUp lesson, showing what the learner should see at each critical step.

## User Story

As a **learner taking the 3D Design for Natural Building course**
I want to **see screenshots of the SketchUp interface at each step**
So that I can **follow along confidently without pausing videos or guessing what to click**

## Problem Statement

10 out of 17 lessons in Modules 1–2 teach SketchUp operations entirely through text `step` blocks. Only 1 lesson (Lesson 2 in shared module-1) has any `type: "image"` block at all, and it's a material science SVG — not a SketchUp screenshot. Learners must mentally map text like "click the Circle tool, type 50mm" to the actual UI without any visual reference. This is especially painful for SketchUp beginners.

## Solution Statement

Use Playwright MCP to automate the capture of SketchUp for Web screenshots at key modeling steps. Save as PNG screenshots in `public/images/lessons/design/d-m1/` and `d-m2/`, then insert `{ type: "image" }` content blocks into the shared lesson data files (`src/data/lessons/module-1.ts` and `module-2.ts`) at the appropriate positions.

## Feature Metadata

**Feature Type**: Enhancement
**Estimated Complexity**: High (many individual screenshots + data file edits)
**Primary Systems Affected**: Lesson data files (module-1.ts, module-2.ts), public/images/lessons/ assets
**Dependencies**: Playwright MCP (configured in `.vscode/mcp.json`), SketchUp for Web (app.sketchup.com), Trimble ID auth

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

- `src/types/course.ts` — `LessonContent` type union; the `"image"` variant uses `src`, `alt`, `caption` fields
- `src/components/LessonRenderer.tsx` (lines 117-131) — How `"image"` blocks render: `<figure>` with `<img>` (lazy, async, w-full rounded-xl border object-cover) + optional `<figcaption>`
- `src/data/lessons/module-1.ts` (full file, 1160 lines) — Shared lesson content for Module 1. Lessons 6-10 (indices 5-9) are the SketchUp lessons. Design course cherry-picks indices [0, 4, 5, 6, 7, 8, 9].
- `src/data/lessons/module-2.ts` (full file) — Shared lesson content for Module 2. All 7 lessons. Design course cherry-picks indices [1, 2, 3, 4, 5, 6].
- `src/data/lessons/design/module-1.ts` — Design course Module 1 wrapper. Spread-copies from shared module-1 with ID overrides.
- `src/data/lessons/design/module-2.ts` — Design course Module 2 wrapper. Spread-copies from shared module-2 with ID overrides.
- `src/data/lessons/building/module-1.ts` — Example of how images were added to building course lessons. Shows the `{ type: "image", src: "/images/lessons/building/b-m1/...", alt, caption }` pattern.
- `public/images/lessons/building/` — Existing image assets (SVGs). Structure: `building/b-m1/*.svg`, `building/b-m2/*.svg`, etc.

### New Files to Create

**Screenshot assets (captured via Playwright):**

Module 1 — `public/images/lessons/design/d-m1/`:
- `sketchup-home-screen.png` — app.sketchup.com home after login
- `new-model-template.png` — Template picker with "Simple" selected
- `sketchup-interface-overview.png` — Default view with toolbar, panels, axes, "Sang" figure
- `length-snapping-panel.png` — Right panel with Length Snapping toggled to 10mm
- `push-pull-wall.png` — Rectangle extruded into a 2.5m wall
- `push-pull-bamboo-pole.png` — Circle extruded into a 3m pole
- `make-group-context-menu.png` — Triple-click selection with right-click "Make Group"
- `bamboo-pole-at-origin.png` — Single bamboo pole (circle→Push/Pull 3000mm)
- `pole-array-4x.png` — 4 poles in a row after Move+Copy ×3
- `pole-grid-12.png` — 4×3 grid of 12 poles
- `beam-connecting-poles.png` — Horizontal beam connecting two pole tops
- `3d-warehouse-search.png` — 3D Warehouse search results for "bamboo"
- `imported-model.png` — Downloaded 3D Warehouse model placed in scene
- `frame-4-corner-posts.png` — 4 corner posts at 3×3m spacing
- `frame-with-beams.png` — Complete frame with beams
- `frame-perspective-view.png` — Final frame from perspective angle
- `frame-top-view.png` — Frame from Camera > Standard Views > Top

Module 2 — `public/images/lessons/design/d-m2/`:
- `component-dialog.png` — "Make Component" dialog with naming
- `component-library-panel.png` — Components panel showing saved bamboo components
- `guide-lines-grid.png` — Tape Measure guide lines at 2400×3000mm grid
- `posts-at-grid.png` — BB-100 posts placed at grid intersections
- `floor-plan-top-view.png` — Camera > Top view of floor plan layout
- `roof-outline-overhang.png` — Roof outline with 600mm eave overhang
- `ridge-pulled-up.png` — Ridge line pulled to gable height
- `rafters-at-spacing.png` — BB-080 rafters placed at 900mm spacing
- `fish-mouth-notch.png` — Close-up of fish-mouth notch carved in pole
- `through-bolt-connection.png` — 16mm bolt through two bamboo poles
- `entity-info-panel.png` — Entity Info showing component count/details

### Relevant Documentation

- [Playwright MCP README](https://github.com/microsoft/playwright-mcp) — MCP tool reference
- [SketchUp Free Web App](https://app.sketchup.com/app) — Target application
- [LessonContent type](src/types/course.ts) — Image block interface

### Patterns to Follow

**Image block pattern** (from building course lessons):
```typescript
{
  type: "image",
  src: "/images/lessons/building/b-m1/bamboo-species-comparison.svg",
  alt: "Side-by-side comparison of four Philippine bamboo species showing culm diameter, wall thickness, and color differences",
  caption: "Philippine structural bamboo species compared. From left to right: Giant Bamboo (Bambusa blumeana), Kawayan Tinik (Bambusa blumeana var. spinosa), Bayog (Dendrocalamus merrillianus), and Bolo (Gigantochloa levis)."
}
```

**For design course screenshots, adapt to:**
```typescript
{
  type: "image",
  src: "/images/lessons/design/d-m1/sketchup-interface-overview.png",
  alt: "SketchUp Free interface showing left toolbar, right panel, bottom status bar, and the three colored axes with default person figure",
  caption: "The SketchUp Free interface. The left toolbar has drawing and editing tools, the right panel shows properties and components, and the three colored axes (red, green, blue) define your 3D space."
}
```

**Insertion rules:**
- Place image blocks AFTER the `step` or `paragraph` that describes what the screenshot shows
- Include descriptive `alt` text (what is visible in the screenshot)
- Include explanatory `caption` (what the learner should understand from it)
- Use `/images/lessons/design/d-m1/filename.png` path format (public directory)

**Naming conventions:**
- Directory: `public/images/lessons/design/d-m{N}/` (mirrors building course pattern)
- Files: `kebab-case-descriptive-name.png`
- Keep names concise but descriptive: `push-pull-wall.png`, `pole-grid-12.png`

---

## IMPLEMENTATION PLAN

### Phase 1: Screenshot Capture — Module 1 Lessons 6–10 (SketchUp basics)

Use Playwright MCP to navigate SketchUp for Web and capture screenshots at key modeling steps. Each screenshot session builds on the previous one (SketchUp state accumulates).

**Prerequisites:**
- Playwright MCP server running (configured in `.vscode/mcp.json`)
- SketchUp for Web authenticated (Trimble ID + Google OAuth — manual one-time login)

**Capture Workflow:**
1. Navigate to `app.sketchup.com/app`
2. For each screenshot target: perform the described action, wait for UI to settle, capture with `browser_take_screenshot`
3. Save directly to `public/images/lessons/design/d-m1/` with descriptive filename
4. Some screenshots require starting a fresh model (Lesson 8, 10); others can reuse existing state

### Phase 2: Screenshot Capture — Module 2 Lessons 2–6 (SketchUp advanced)

Same workflow, saving to `public/images/lessons/design/d-m2/`.

### Phase 3: Insert Image Blocks into Lesson Data

Edit `src/data/lessons/module-1.ts` and `module-2.ts` to add `{ type: "image" }` content blocks at appropriate positions after each step that has a corresponding screenshot.

### Phase 4: Validation

Verify images render correctly in the lesson pages, responsive behavior, and no regressions.

---

## STEP-BY-STEP TASKS

### Task 1: CREATE directory structure

- **IMPLEMENT**: Create `public/images/lessons/design/d-m1/` and `public/images/lessons/design/d-m2/` directories
- **PATTERN**: Mirrors `public/images/lessons/building/b-m1/` structure
- **VALIDATE**: `Test-Path public/images/lessons/design/d-m1` returns True

### Task 2: CAPTURE Module 1 Lesson 6 screenshots — "Setting Up SketchUp Free"

Target screenshots (insert after corresponding step blocks):

| Screenshot | Filename | After which content block | What to capture |
|---|---|---|---|
| 1 | `sketchup-home-screen.png` | After step "Go to app.sketchup.com" | Home screen with "Start Modeling" or "New" button visible |
| 2 | `new-model-template.png` | After step "Choose template Simple/Architecture" | Template picker dialog showing available templates |
| 3 | `sketchup-interface-overview.png` | After paragraph about "Sang" figure + list of interface elements | Full viewport showing toolbar, panels, axes, person figure |
| 4 | `length-snapping-panel.png` | After step "Turn on Length Snapping → 10 mm" | Right panel with Length Snapping toggle highlighted |

**Playwright workflow:**
```
browser_navigate → app.sketchup.com/app
browser_take_screenshot → sketchup-home-screen.png (if on home/template screen)
  (may need to create new model first, then screenshot the interface)
browser_snapshot → identify UI elements
browser_take_screenshot → sketchup-interface-overview.png (default view)
  (interact with right panel to show Length Snapping)
browser_take_screenshot → length-snapping-panel.png
```

- **VALIDATE**: Files exist in `public/images/lessons/design/d-m1/` and are valid PNGs

### Task 3: CAPTURE Module 1 Lesson 7 screenshots — "Essential SketchUp Tools"

| Screenshot | Filename | After which content block | What to capture |
|---|---|---|---|
| 1 | `push-pull-wall.png` | After step "rectangle → P → 2.5m wall" | 3D extruded rectangle showing a wall shape |
| 2 | `push-pull-bamboo-pole.png` | After step "circle 50mm → P → 3m pole" | Circle extruded into a tall cylinder |
| 3 | `make-group-context-menu.png` | After step "Triple-click → Make Group" | Selected geometry with right-click context menu showing "Make Group" |

**Playwright workflow:**
```
Draw rectangle using Rectangle tool (R) → Push/Pull (P) → type 2500mm
browser_take_screenshot → push-pull-wall.png
Undo or start fresh
Draw circle using Circle tool (C) → type 50mm → Push/Pull → type 3000mm
browser_take_screenshot → push-pull-bamboo-pole.png
Triple-click to select all → right-click
browser_take_screenshot → make-group-context-menu.png
```

- **GOTCHA**: SketchUp for Web keyboard shortcuts may need `browser_press_key` or `browser_type` with `slowly: true`
- **VALIDATE**: 3 PNG files in d-m1/

### Task 4: CAPTURE Module 1 Lesson 8 screenshots — "Your First 3D Model: A Bamboo Pole"

| Screenshot | Filename | After which content block | What to capture |
|---|---|---|---|
| 1 | `bamboo-pole-at-origin.png` | After step "Push/Pull upward → 3000mm" + orbit step | Single bamboo pole from angle view |
| 2 | `pole-array-4x.png` | After step "Type ×3 for 4 poles total" | 4 poles in a row along Red axis |
| 3 | `pole-grid-12.png` | After step "copy along Green → ×2 → 12-pole grid" | 4×3 grid of 12 poles from perspective |
| 4 | `beam-connecting-poles.png` | After step "Push/Pull horizontally to next pole" | Horizontal beam between two pole tops |

**Playwright workflow:**
```
Start fresh model → delete default person
Circle at origin (C → type 50mm) → Push/Pull (P → type 3000mm)
browser_take_screenshot → bamboo-pole-at-origin.png
Move+Ctrl copy (M → Ctrl+click → move 3m along Red → type ×3)
browser_take_screenshot → pole-array-4x.png
Select all → copy along Green (Move+Ctrl → 3m → ×2)
browser_take_screenshot → pole-grid-12.png
Circle on top of pole (40mm) → Push/Pull horizontally
browser_take_screenshot → beam-connecting-poles.png
```

- **VALIDATE**: 4 PNG files in d-m1/

### Task 5: CAPTURE Module 1 Lesson 9 screenshots — "Exploring 3D Warehouse"

| Screenshot | Filename | After which content block | What to capture |
|---|---|---|---|
| 1 | `3d-warehouse-search.png` | After step "Search bamboo structure" | 3D Warehouse search results panel |
| 2 | `imported-model.png` | After step "Download → model imports" | Downloaded model placed in scene |

**Playwright workflow:**
```
Click Components/search icon in left toolbar
browser_snapshot → find search panel
Type "bamboo structure" in search → wait for results
browser_take_screenshot → 3d-warehouse-search.png
Click a result to download → wait for import
browser_take_screenshot → imported-model.png
```

- **VALIDATE**: 2 PNG files in d-m1/

### Task 6: CAPTURE Module 1 Lesson 10 screenshots — "Module Project: Simple Bamboo Frame"

| Screenshot | Filename | After which content block | What to capture |
|---|---|---|---|
| 1 | `frame-4-corner-posts.png` | After step "Copy → 4 corner posts" | 4 vertical posts at 3×3m grid corners |
| 2 | `frame-with-beams.png` | After step "Repeat for all 4 beam sides" | Complete rectangular frame |
| 3 | `frame-perspective-view.png` | After step "Orbit to check from all angles" | Final frame from attractive perspective |
| 4 | `frame-top-view.png` | After step "Camera > Top view → Export" | Top-down plan view |

**Playwright workflow:**
```
New model → build 4 corner posts (circle 50mm → Push/Pull 2800mm → Make Group → copy grid)
browser_take_screenshot → frame-4-corner-posts.png
Add beams (circle 40mm on top → Push/Pull to adjacent → repeat)
browser_take_screenshot → frame-with-beams.png
Orbit to good angle
browser_take_screenshot → frame-perspective-view.png
Camera → Standard Views → Top
browser_take_screenshot → frame-top-view.png
```

- **VALIDATE**: 4 PNG files in d-m1/

### Task 7: CAPTURE Module 2 Lesson 2 screenshots — "Creating a Bamboo Component Library"

| Screenshot | Filename | After which content block | What to capture |
|---|---|---|---|
| 1 | `component-dialog.png` | After step "Make Component → name BB-100" | Make Component dialog with naming |
| 2 | `component-library-panel.png` | After step "Save As to Bamboo Library" | Components panel showing saved components |

**VALIDATE**: 2 PNG files in `public/images/lessons/design/d-m2/`

### Task 8: CAPTURE Module 2 Lesson 3 screenshots — "Designing a Complete Floor Plan"

| Screenshot | Filename | After which content block | What to capture |
|---|---|---|---|
| 1 | `guide-lines-grid.png` | After step "Tape Measure guide lines at grid" | Model with dashed guide lines at 2400×3000 grid |
| 2 | `posts-at-grid.png` | After step "Place BB-100 at intersections" | Posts placed at all grid intersection points |
| 3 | `floor-plan-top-view.png` | After step "Camera → Top view" | Plan view of the floor layout |

**VALIDATE**: 3 PNG files in d-m2/

### Task 9: CAPTURE Module 2 Lesson 4 screenshots — "Modeling Bamboo Roof Structures"

| Screenshot | Filename | After which content block | What to capture |
|---|---|---|---|
| 1 | `roof-outline-overhang.png` | After step "Draw roof outline with 600mm overhang" | Roof outline in plan view |
| 2 | `ridge-pulled-up.png` | After step "Pull ridge up to gable height" | 3D view with raised ridge |
| 3 | `rafters-at-spacing.png` | After step "Place BB-080 rafters at 900mm" | Roof with rafters from perspective |

**VALIDATE**: 3 PNG files in d-m2/

### Task 10: CAPTURE Module 2 Lesson 5 screenshots — "Connection Details in 3D"

| Screenshot | Filename | After which content block | What to capture |
|---|---|---|---|
| 1 | `fish-mouth-notch.png` | After step "Cut fish-mouth notch" | Close-up of notch carved in bamboo pole |
| 2 | `through-bolt-connection.png` | After step "Model through-bolt with washers" | Bolt through two poles at junction |

**VALIDATE**: 2 PNG files in d-m2/

### Task 11: CAPTURE Module 2 Lesson 6 screenshots — "Material Takeoff"

| Screenshot | Filename | After which content block | What to capture |
|---|---|---|---|
| 1 | `entity-info-panel.png` | After step "Entity Info showing component count" | Entity Info panel with attributes visible |

**VALIDATE**: 1 PNG file in d-m2/

### Task 12: UPDATE `src/data/lessons/module-1.ts` — Insert image blocks for Lessons 6-10

For each captured screenshot, insert a `{ type: "image" }` block immediately after the step/paragraph it illustrates.

**Example insertion for Lesson 6 (after the interface list block):**
```typescript
{
  type: "image",
  src: "/images/lessons/design/d-m1/sketchup-interface-overview.png",
  alt: "SketchUp Free interface showing left toolbar, right panel, bottom status bar, and the three colored axes with default person figure for scale",
  caption: "The SketchUp Free interface. The left toolbar has your drawing and editing tools, the right panel shows properties and components, and the three colored axes (red, green, blue) define your 3D workspace."
},
```

**Estimated insertions per lesson:**
- Lesson 6: 4 image blocks
- Lesson 7: 3 image blocks
- Lesson 8: 4 image blocks
- Lesson 9: 2 image blocks
- Lesson 10: 4 image blocks
- **Total: ~17 image blocks into module-1.ts**

- **PATTERN**: Follow `src/data/lessons/building/module-1.ts` image block pattern
- **GOTCHA**: Design course spreads from shared module-1.ts — images added to shared file automatically appear in design course
- **GOTCHA**: Building course also spread-copies from shared module-1.ts (indices 1, 2 → lessons 2, 3). Those lessons DON'T get SketchUp images (they're material/theory lessons), so no conflict.
- **VALIDATE**: `pnpm build` succeeds; `pnpm dev` → navigate to `/learn/design/module/d-module-1/lesson/d-lesson-3` (Setting Up SketchUp Free) and verify images render

### Task 13: UPDATE `src/data/lessons/module-2.ts` — Insert image blocks for Lessons 2-6

Same pattern as Task 12.

**Estimated insertions per lesson:**
- Lesson 2: 2 image blocks
- Lesson 3: 3 image blocks
- Lesson 4: 3 image blocks
- Lesson 5: 2 image blocks
- Lesson 6: 1 image block
- **Total: ~11 image blocks into module-2.ts**

- **VALIDATE**: `pnpm build` succeeds; images render on design course lesson pages

### Task 14: Responsive & visual verification

- **IMPLEMENT**: Check each lesson page at mobile (375px), tablet (768px), and desktop (1440px) widths
- **VALIDATE**: Images are `w-full`, don't overflow, captions readable
- **VALIDATE**: `pnpm build` completes with no errors
- **VALIDATE**: Lighthouse audit on a lesson page — check for image optimization warnings

---

## TESTING STRATEGY

### Visual Verification

For each lesson with new images:
1. Navigate to the lesson page in dev server
2. Confirm each image loads (no 404s)
3. Confirm images appear after the correct step/paragraph
4. Confirm `alt` text is descriptive (inspect element)
5. Confirm `caption` renders below image in italic muted text
6. Confirm `loading="lazy"` and `decoding="async"` are present (handled by LessonRenderer)

### Responsive Testing

- At 375px width: images stack full-width, captions wrap properly
- At 768px width: images fill content area
- At 1440px width: images fill content area within max-width container

### Build Validation

- `pnpm build` succeeds (TypeScript compiles, no missing imports)
- No console warnings about missing images

### Cross-Course Verification

- Building course lessons that share module-1.ts (indices 1, 2) should NOT show SketchUp screenshots (those are theory lessons, images are only in indices 5-9)
- Design course lessons should show all new screenshots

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

### Level 3: Dev Server

```bash
pnpm dev
```

Then manually verify:
- `/learn/design/module/d-module-1/lesson/d-lesson-3` — "Setting Up SketchUp Free" (4 images)
- `/learn/design/module/d-module-1/lesson/d-lesson-4` — "Essential SketchUp Tools" (3 images)
- `/learn/design/module/d-module-1/lesson/d-lesson-5` — "Your First 3D Model" (4 images)
- `/learn/design/module/d-module-1/lesson/d-lesson-6` — "Exploring 3D Warehouse" (2 images)
- `/learn/design/module/d-module-1/lesson/d-lesson-7` — "Module Project: Bamboo Frame" (4 images)
- `/learn/design/module/d-module-2/lesson/d-lesson-1` — "Creating Component Library" (2 images)
- `/learn/design/module/d-module-2/lesson/d-lesson-2` — "Complete Floor Plan" (3 images)
- `/learn/design/module/d-module-2/lesson/d-lesson-3` — "Roof Structures" (3 images)
- `/learn/design/module/d-module-2/lesson/d-lesson-4` — "Connection Details" (2 images)
- `/learn/design/module/d-module-2/lesson/d-lesson-5` — "Material Takeoff" (1 image)

### Level 4: Cross-Course Check

- `/learn/building/module/b-module-1/lesson/b-lesson-1` — "Understanding Bamboo" should still show existing SVG images, no SketchUp screenshots
- `/learn/building/module/b-module-1/lesson/b-lesson-2` — "Key Design Principles" should have no images (unchanged)

---

## ACCEPTANCE CRITERIA

- [ ] `public/images/lessons/design/d-m1/` contains ~17 PNG screenshots
- [ ] `public/images/lessons/design/d-m2/` contains ~11 PNG screenshots
- [ ] Each screenshot clearly shows the SketchUp operation described in its corresponding step
- [ ] `src/data/lessons/module-1.ts` has ~17 new `{ type: "image" }` blocks in lessons 6-10
- [ ] `src/data/lessons/module-2.ts` has ~11 new `{ type: "image" }` blocks in lessons 2-6
- [ ] Every image block has descriptive `alt` text and explanatory `caption`
- [ ] Images render correctly on lesson pages at all breakpoints
- [ ] `pnpm build` succeeds with zero errors
- [ ] `pnpm lint` passes
- [ ] Building course lessons are unaffected (no unwanted images)
- [ ] Design course lessons show screenshots after corresponding steps

---

## COMPLETION CHECKLIST

- [ ] All screenshot capture tasks completed (Tasks 2-11)
- [ ] All data file edits completed (Tasks 12-13)
- [ ] Responsive verification passed (Task 14)
- [ ] Build validation passed
- [ ] Cross-course check passed
- [ ] No regressions in existing functionality

---

## NOTES

### Playwright MCP Limitations with SketchUp for Web

- **Canvas-based UI**: SketchUp's 3D viewport is a WebGL `<canvas>`. Playwright can take screenshots of it, but CANNOT interact with geometries inside the canvas via DOM selectors. Tool selection and menu interactions use regular DOM elements and ARE automatable.
- **Keyboard shortcuts**: SketchUp tools are activated by keyboard shortcuts (L=Line, R=Rectangle, C=Circle, P=Push/Pull, M=Move, Q=Rotate, E=Eraser). Use `browser_press_key` for these.
- **Typed dimensions**: After starting a tool operation, typing a number + Enter sets exact dimensions. Use `browser_type` for this.
- **Canvas drawing**: Actual drawing operations (click-drag on canvas) may need `browser_click` with specific coordinates or `browser_run_code` with Playwright's `page.mouse.click(x, y)` for precise canvas interactions.
- **Session persistence**: SketchUp for Web auto-saves. Each screenshot session can build on previous work, but starting fresh models requires clicking the menu → New.
- **Auth requirement**: Must authenticate once per Playwright browser session. Google OAuth + 2FA on phone.

### Screenshot Quality Guidelines

- Capture at full viewport size (1024×768 minimum)
- Ensure the relevant UI element is prominently visible
- For step-by-step sequences, maintain consistent camera angle between shots
- Use perspective view for 3D models unless specifically showing plan/section views
- Clean up extraneous geometry before capturing (delete construction lines, hide guides if needed)

### Image File Size Considerations

- PNG screenshots from Playwright are typically 50-200KB at 1024×768
- Could optionally convert to WebP for smaller sizes, but PNG is acceptable for initial pass
- Total budget per lesson page: <2MB (with 4 images at ~200KB each = ~800KB, well within budget)

### Risk: SketchUp Web UI Changes

SketchUp for Web may update its UI over time. Screenshots captured now may become outdated. Consider:
- Documenting the SketchUp version/date when screenshots were taken
- Keeping screenshots generic (show the concept, not pixel-perfect UI matching)
- Writing captions that explain the concept even if the UI changes slightly

### Confidence Score: 7/10

**Risks:**
- Canvas interactions in SketchUp may be tricky via Playwright (coordinate-based clicks needed)
- Some complex modeling operations (fish-mouth notch, through-bolt) may be difficult to automate
- Screenshot count is an estimate — some steps may need more or fewer images
- Auth session may expire mid-capture requiring re-login

**Mitigations:**
- Start with simpler screenshots (interface overview, tool panels) to validate workflow
- Fall back to manual screenshots for complex modeling operations if Playwright can't handle canvas interactions
- Capture in batches per lesson to manage auth session
