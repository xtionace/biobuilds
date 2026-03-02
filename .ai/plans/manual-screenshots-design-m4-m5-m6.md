# Feature: Manual Screenshots for Design Course Modules 4, 5, 6 (Blender & FreeCAD)

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Capture and embed inline screenshots for Design Course Modules 4 (Blender), 5 (FreeCAD), and 6 (Capstone). These modules teach desktop-only applications that cannot be automated via Playwright MCP, so screenshots must be captured manually from the native applications and then inserted as `{ type: "image" }` content blocks.

Currently all 16 lessons across these 3 modules have **zero** `type: "image"` blocks. Learners must follow complex 3D visualization, rendering, and technical drawing instructions with no visual reference.

## User Story

As a **learner working through the Blender visualization, FreeCAD technical drawings, or Capstone modules**
I want to **see screenshots of the application interface at each critical step**
So that I can **verify my work matches the expected output and navigate unfamiliar software confidently**

## Problem Statement

Design Modules 4-6 contain 16 lessons teaching Blender (7 lessons), FreeCAD (7 lessons), and a capstone project (2 lessons). All are pure text + step blocks + YouTube embeds with zero screenshots. Learners must mentally translate text instructions like "open the Shader Editor and add a Principled BSDF node" into actual UI actions without any visual confirmation. This is especially painful for learners new to these complex desktop applications.

## Solution Statement

Manually capture screenshots from Blender 4.x and FreeCAD 1.0 desktop applications while following the lesson steps. Save to `public/images/lessons/design/d-m4/`, `d-m5/`, and `d-m6/`, then insert `{ type: "image" }` blocks into the shared lesson data files at appropriate positions. Aim for 2-5 images per lesson (fewer for text-heavy capstone lessons).

## Feature Metadata

**Feature Type**: Enhancement
**Estimated Complexity**: High (manual capture is time-intensive; many individual screenshots + data file edits)
**Primary Systems Affected**: `src/data/lessons/module-4.ts`, `src/data/lessons/module-5.ts`, `src/data/lessons/module-6.ts`, `public/images/lessons/design/`
**Dependencies**: Blender 4.x (desktop install), FreeCAD 1.0 (desktop install), image editor for annotation/cropping

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

- `src/types/course.ts` (lines 22-42) — `LessonContent` type; `"image"` variant uses `src`, `alt`, `caption` fields. Also supports `alt_ceb` and `caption_ceb`.
- `src/components/LessonRenderer.tsx` (lines 156-175) — How `"image"` blocks render: `<figure>` with `<img>` (lazy, async, `w-full rounded-xl border object-cover`) + optional `<figcaption>`
- `src/components/LessonRenderer.tsx` (lines 108-121) — `"step"` blocks can also carry a `src` field for inline step screenshots
- `src/data/lessons/module-4.ts` (422 lines) — Shared Module 4 lesson content (Blender). Design course uses all 7 lessons.
- `src/data/lessons/module-5.ts` (425 lines) — Shared Module 5 lesson content (FreeCAD). Design course uses all 7 lessons.
- `src/data/lessons/module-6.ts` (301 lines) — Shared Module 6 lesson content. Design course cherry-picks indices [3] + custom inline lesson.
- `src/data/lessons/design/module-4.ts` — Design wrapper; spread-copies all 7 lessons from shared module-4 with ID overrides
- `src/data/lessons/design/module-5.ts` — Design wrapper; spread-copies all 7 lessons from shared module-5 with ID overrides
- `src/data/lessons/design/module-6.ts` — Design wrapper; takes lesson at index [3] from shared + adds custom "What to Do Next" lesson with inline content
- `src/data/lessons/module-1.ts` — **Reference example**: Contains 11 `type: "image"` blocks showing the exact pattern used for SketchUp screenshots (field structure, alt text style, caption style)
- `public/images/lessons/design/d-m1/` — 10 existing PNG screenshots showing file naming convention and storage pattern
- `scripts/optimize-assets.mjs` — Image optimization script (WebP conversion, max 1920px via Sharp)

### New Directories to Create

- `public/images/lessons/design/d-m4/` — Blender screenshots
- `public/images/lessons/design/d-m5/` — FreeCAD screenshots
- `public/images/lessons/design/d-m6/` — Capstone example deliverables

### New Files to Create (Screenshots)

**Module 4 — Blender (target: ~15-20 screenshots)**

`public/images/lessons/design/d-m4/`:

Lesson 1: Getting Started with Blender (~3)
- `blender-splash-screen.png` — Blender 4.x splash/startup screen
- `blender-interface-overview.png` — Default layout: 3D Viewport, Properties, Outliner, Timeline (annotated)
- `blender-viewport-navigation.png` — Viewport with orbit/pan/zoom gizmo visible

Lesson 2: Importing Your SketchUp Model (~3)
- `sketchup-export-dialog.png` — SketchUp export as .dae/.obj dialog
- `blender-import-result.png` — Imported model in Blender with Outliner showing collections
- `blender-scale-check.png` — Dimensions overlay confirming correct scale

Lesson 3: Materials — Bamboo and Ricecrete Textures (~3)
- `shader-editor-bamboo.png` — Shader Editor with bamboo PBR material (Principled BSDF + texture nodes)
- `shader-editor-ricecrete.png` — Ricecrete material node setup (cream color, high roughness)
- `material-preview-viewport.png` — Material Preview viewport mode showing applied textures

Lesson 4: Lighting for Natural Building (~2)
- `hdri-environment-setup.png` — World Properties panel with HDRI environment texture
- `sun-lamp-positioning.png` — 3D Viewport showing Sun lamp angle for tropical daylight

Lesson 5: Camera Setup and Composition (~2)
- `camera-properties-panel.png` — Camera Properties: focal length, sensor size, composition guides
- `camera-view-composition.png` — Numpad 0 camera view with rule-of-thirds overlay

Lesson 6: Rendering with Cycles (~2)
- `cycles-render-settings.png` — Render Properties panel: Cycles engine, GPU, samples, denoising
- `final-render-result.png` — Completed F12 render of bamboo structure (hero shot)

Lesson 7: Module Project (~2)
- `project-scene-setup.png` — Complete scene with materials, lighting, and camera positioned
- `project-final-render.png` — Final rendered pavilion output

**Module 5 — FreeCAD (target: ~15-20 screenshots)**

`public/images/lessons/design/d-m5/`:

Lesson 1: FreeCAD Interface (~3)
- `freecad-interface-overview.png` — FreeCAD with BIM workbench selected, annotated panels
- `freecad-workbench-selector.png` — Workbench dropdown showing BIM and TechDraw options
- `freecad-model-tree.png` — Model tree/hierarchy panel

Lesson 2: Importing 3D Models (~3)
- `freecad-import-dialog.png` — File > Import with .obj selected
- `freecad-mesh-to-shape.png` — Part menu: Mesh to Shape conversion step
- `freecad-imported-model.png` — Successfully imported 3D model with correct scale

Lesson 3: Creating a Floor Plan Drawing (~3)
- `techdraw-new-page.png` — TechDraw workbench with default A3 template
- `techdraw-insert-view.png` — Insert View dialog with Top direction selected
- `floor-plan-result.png` — Completed floor plan view at 1:50 scale on drawing sheet

Lesson 4: Sections and Elevations (~3)
- `section-cut-plane.png` — Section View with cut plane through building
- `section-view-result.png` — Section view showing wall/post/roof layers
- `elevation-views.png` — Front and side elevation views on drawing sheet

Lesson 5: Dimensioning and Annotation (~3)
- `dimension-tools.png` — Horizontal/vertical dimensions applied to floor plan
- `annotation-labels.png` — Room labels and balloon notes on drawing
- `dimension-formatting.png` — Dimension properties/formatting panel

Lesson 6: Exporting and Printing (~2)
- `export-pdf-dialog.png` — Export to PDF dialog with vector output option
- `export-dxf-dialog.png` — Export to DXF dialog

Lesson 7: Module Project (~2)
- `drawing-set-overview.png` — Multi-sheet drawing set: site plan, floor plan, elevations, section
- `title-block-detail.png` — Completed title block with project info

**Module 6 — Capstone (target: ~3-4 screenshots)**

`public/images/lessons/design/d-m6/`:

Lesson 1: Full Design Brief (~3)
- `example-sketchup-model.png` — Example completed SketchUp model (deliverable reference)
- `example-blender-render.png` — Example Blender render (deliverable reference)
- `example-drawing-set.png` — Example FreeCAD drawing set (deliverable reference)

Lesson 2: What to Do Next (~1)
- `portfolio-example.png` — Example design portfolio layout (optional — may be a text-only lesson)

### Relevant Documentation

- [Blender 4.x Manual — Interface Overview](https://docs.blender.org/manual/en/latest/interface/index.html)
  - Why: Reference for Blender UI panel names and viewport modes used in screenshot annotations
- [Blender 4.x Manual — Cycles Renderer](https://docs.blender.org/manual/en/latest/render/cycles/index.html)
  - Why: Module 4 Lesson 6 covers Cycles rendering; docs confirm panel locations and settings
- [FreeCAD 1.0 — BIM Workbench](https://wiki.freecad.org/BIM_Workbench)
  - Why: Module 5 uses BIM workbench for imports and floor plans
- [FreeCAD 1.0 — TechDraw Workbench](https://wiki.freecad.org/TechDraw_Workbench)
  - Why: Module 5 Lessons 3-6 create technical drawings via TechDraw
- [Blender 4.x — Principled BSDF](https://docs.blender.org/manual/en/latest/render/shader_nodes/shader/principled.html)
  - Why: Module 4 Lesson 3 screenshots require the Shader Editor with this node

### Patterns to Follow

**Image block format** (from `module-1.ts` reference):
```typescript
{
  type: "image",
  src: "/images/lessons/design/d-m4/{name}.png",
  alt: "Descriptive alt text for accessibility — describe what the screenshot shows",
  caption: "Brief explanatory caption telling learners what to look for or do next.",
},
```

**Step block with image** (from `LessonRenderer.tsx`):
```typescript
{
  type: "step",
  text: "Step description text...",
  src: "/images/lessons/design/d-m4/{name}.png",
}
```

**Placement rule**: Insert image blocks immediately AFTER the step/paragraph they illustrate. Never before the text that introduces the concept.

**File naming**: Lowercase kebab-case, descriptive, `.png` extension  
**Storage**: `public/images/lessons/design/d-m{N}/{name}.png`

**Screenshot capture guidelines**:
- Capture at high resolution (1920px+ wide), save as PNG
- Crop to focus on the relevant UI area — don't include taskbar/desktop
- For annotated screenshots: use red arrows/boxes to highlight key controls (optional — the caption can describe what to look for instead)
- Optimize after capture: max 1200px wide, target <100KB per image

---

## IMPLEMENTATION PLAN

### Phase 1: Environment Setup

Install and configure Blender 4.x and FreeCAD 1.0 if not already installed. Open each application and verify screenshot capture workflow (OS screenshot tool or Blender/FreeCAD built-in screenshot).

### Phase 2: Module 4 — Blender Screenshots

Follow each lesson's steps in Blender, capturing screenshots at key moments. Save to `d-m4/`.

### Phase 3: Module 5 — FreeCAD Screenshots  

Follow each lesson's steps in FreeCAD, capturing screenshots at key moments. Save to `d-m5/`.

### Phase 4: Module 6 — Capstone Examples

Capture example deliverables from completed work in SketchUp, Blender, and FreeCAD. Save to `d-m6/`.

### Phase 5: Optimize & Insert

Optimize all screenshots, then insert `{ type: "image" }` blocks into the shared lesson data files.

### Phase 6: Verify

Build and manually check that images render correctly at all viewports.

---

## STEP-BY-STEP TASKS

### Task 1: READ all lesson data files

- **IMPLEMENT**: Read `src/data/lessons/module-4.ts`, `module-5.ts`, `module-6.ts` to understand full content and identify optimal image insertion points
- **ALSO READ**: `src/data/lessons/module-1.ts` for reference pattern of existing image blocks
- **VALIDATE**: Confirm 0 existing `type: "image"` blocks in modules 4, 5, 6: `grep -c '"image"' src/data/lessons/module-{4,5,6}.ts`

### Task 2: CREATE directory structure

- **IMPLEMENT**: Create `public/images/lessons/design/d-m4/`, `d-m5/`, `d-m6/`
- **VALIDATE**: Directories exist

### Task 3: CAPTURE Module 4 screenshots (Blender)

- **IMPLEMENT**: Open Blender, follow lessons 1-7 steps, capture ~15-20 screenshots
- **SAVE TO**: `public/images/lessons/design/d-m4/`
- **GOTCHA**: Ensure Blender is version 4.x (UI has changed significantly from 3.x). Use Material Preview or Rendered viewport mode for material screenshots.
- **VALIDATE**: `ls public/images/lessons/design/d-m4/ | wc -l` returns 15-20

### Task 4: CAPTURE Module 5 screenshots (FreeCAD)

- **IMPLEMENT**: Open FreeCAD 1.0, follow lessons 1-7 steps, capture ~15-20 screenshots
- **SAVE TO**: `public/images/lessons/design/d-m5/`
- **GOTCHA**: FreeCAD 1.0 has a redesigned BIM workbench. Use the TechDraw workbench for drawing screenshots. Make sure model is imported before attempting drawing creation.
- **VALIDATE**: `ls public/images/lessons/design/d-m5/ | wc -l` returns 15-20

### Task 5: CAPTURE Module 6 screenshots (Capstone examples)

- **IMPLEMENT**: Capture 3-4 example deliverable screenshots showing finished work products
- **SAVE TO**: `public/images/lessons/design/d-m6/`
- **VALIDATE**: `ls public/images/lessons/design/d-m6/ | wc -l` returns 3-4

### Task 6: OPTIMIZE all screenshots

- **IMPLEMENT**: Resize to max 1200px wide, compress PNG files, convert to WebP if pipeline supports it
- **VALIDATE**: All images under 100KB each: `Get-ChildItem public/images/lessons/design/d-m{4,5,6}/ -Recurse | Select-Object Name, @{N='KB';E={[math]::Round($_.Length/1KB,1)}}`

### Task 7: UPDATE module-4.ts with image blocks

- **IMPLEMENT**: Insert `{ type: "image" }` blocks into `src/data/lessons/module-4.ts` at identified positions
- **PATTERN**: Follow exact pattern from `module-1.ts` image blocks
- **GOTCHA**: Insert into the SHARED `module-4.ts`, not the design-specific wrapper. The wrapper spreads from shared so it inherits automatically.
- **VALIDATE**: `grep -c '"image"' src/data/lessons/module-4.ts` returns count matching screenshots

### Task 8: UPDATE module-5.ts with image blocks

- **IMPLEMENT**: Same as Task 7 for `src/data/lessons/module-5.ts`
- **VALIDATE**: `grep -c '"image"' src/data/lessons/module-5.ts` returns count matching screenshots

### Task 9: UPDATE module-6.ts with image blocks

- **IMPLEMENT**: Same as Task 7 for `src/data/lessons/module-6.ts`
- **GOTCHA**: Module 6 design wrapper only uses index [3] from shared + custom inline. Verify which shared lesson index gets the image blocks.
- **VALIDATE**: `grep -c '"image"' src/data/lessons/module-6.ts` returns count matching screenshots

### Task 10: BUILD and manual check

- **VALIDATE**: `pnpm build` — expect exit 0
- **VALIDATE**: Visit each Design M4-M6 lesson in browser — images render correctly
- **VALIDATE**: Check mobile viewport (375px) — images should be responsive (w-full)

---

## TESTING STRATEGY

### Manual Validation

This is a content/asset task with no unit tests. Validation is visual:

1. **Build passes**: `pnpm build` exits 0
2. **Images load**: Every image URL resolves (no 404s)
3. **Alt text present**: Every image block has meaningful `alt` attribute
4. **Captions display**: Every image block has a `caption`
5. **Responsive**: Images scale properly at mobile (375px) and desktop (1440px) widths
6. **File sizes**: All images under 100KB

### Edge Cases

- Module 6 custom inline lesson content won't inherit from shared file — check if `d-m6` images for lesson 2 need to go in the inline content object in `design/module-6.ts`
- Building course also uses some shared module content — verify building wrapper modules don't unintentionally inherit design software screenshots (they shouldn't, since building wrappers cherry-pick different indices)

---

## VALIDATION COMMANDS

### Level 1: Build

```bash
pnpm build
```

### Level 2: Image counts

```powershell
# Count image blocks per module
Select-String -Path "src/data/lessons/module-4.ts" -Pattern '"image"' | Measure-Object | Select-Object Count
Select-String -Path "src/data/lessons/module-5.ts" -Pattern '"image"' | Measure-Object | Select-Object Count
Select-String -Path "src/data/lessons/module-6.ts" -Pattern '"image"' | Measure-Object | Select-Object Count

# Count files per directory
(Get-ChildItem "public/images/lessons/design/d-m4/" -File).Count
(Get-ChildItem "public/images/lessons/design/d-m5/" -File).Count
(Get-ChildItem "public/images/lessons/design/d-m6/" -File).Count
```

### Level 3: Manual Validation

1. `pnpm dev`
2. Visit every Design M4 lesson — verify images load
3. Visit every Design M5 lesson — verify images load
4. Visit Design M6 lessons — verify images load
5. Toggle to mobile viewport (375px) — verify responsive behavior
6. Toggle dark mode — verify images display correctly on dark background

---

## ACCEPTANCE CRITERIA

- [ ] 33-44 screenshots captured total across M4 (~15-20), M5 (~15-20), M6 (~3-4)
- [ ] All images saved as PNG, max 1200px wide, under 100KB each
- [ ] Directories created: `public/images/lessons/design/d-m4/`, `d-m5/`, `d-m6/`
- [ ] `{ type: "image" }` blocks inserted into shared `module-4.ts`, `module-5.ts`, `module-6.ts`
- [ ] Each image has descriptive `alt` text and explanatory `caption`
- [ ] Images render correctly in LessonRenderer at desktop and mobile viewports
- [ ] `pnpm build` passes with exit 0
- [ ] No broken image links (all `src` paths resolve to existing files)
- [ ] Building course pages are NOT affected (no unintended image inheritance)
- [ ] Commit: `feat: add Blender and FreeCAD screenshots for design course modules 4-6`

---

## COMPLETION CHECKLIST

- [ ] All tasks completed in order
- [ ] Each task validation passed
- [ ] Build passes cleanly
- [ ] Manual spot-check of all image-containing lessons
- [ ] Mobile viewport check
- [ ] Dark mode check
- [ ] Commit with descriptive message

---

## NOTES

- **This is a manual capture task** — unlike M1-M3 SketchUp screenshots, Blender and FreeCAD cannot be automated via Playwright MCP. Budget significant hands-on time.
- **Blender version matters**: Use Blender 4.x. The UI changed substantially from 3.x (left-sidebar reorganization, new node editor layout, Cycles X → Cycles). Screenshots from older versions would confuse learners.
- **FreeCAD version matters**: Use FreeCAD 1.0+. Older versions (<0.21) have a very different BIM workbench layout. The TechDraw workbench is the same but tool locations differ.
- **Module 6 is minimal**: The capstone module is mostly project briefs and "what to do next" text. 3-4 example deliverable images are sufficient — don't over-invest here.
- **Annotations optional**: Arrows/boxes on screenshots are helpful but not required. Clear captions describing what to look for are sufficient.
- **The optimize-assets.mjs script** processes images from `src/assets/` → WebP. But all existing lesson screenshots live in `public/images/lessons/` as raw PNGs and are NOT processed through this script. Follow the same convention — save directly to `public/images/lessons/` as optimized PNGs.
- **Cross-course check**: Shared module files are used by both building and design courses. Verify the building wrapper modules cherry-pick different lesson indices so they won't inherit software screenshots. Building courses use different indices than design courses in modules 4-6.

---

## REPORT

- **Summary**: Manually capture ~33-44 screenshots from Blender 4.x (M4, ~15-20), FreeCAD 1.0 (M5, ~15-20), and capstone deliverables (M6, ~3-4). Insert as `{ type: "image" }` blocks in shared module data files. This fills the remaining zero-image gap in Design Course M4-M6.
- **Plan file**: `.ai/plans/manual-screenshots-design-m4-m5-m6.md`
- **Complexity**: High — 33-44 individual screenshots requiring manual desktop app operation, optimization, and data file edits
- **Key risks**: (1) Blender/FreeCAD version mismatch with lesson instructions, (2) Time-intensive manual capture (~4-8 hours of hands-on work), (3) Shared module files must not bleed design screenshots into building course, (4) Screenshot quality consistency across a long capture session
- **Confidence score**: 7/10 — The data pattern is well-established from M1/M2. Main risk is execution time and ensuring all 16 lessons get appropriate coverage.
