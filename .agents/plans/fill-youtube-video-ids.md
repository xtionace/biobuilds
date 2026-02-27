# Feature: Fill YouTube Video IDs — Replace TODO_ Placeholders

The following plan should be complete. Validate the exact string matches in each file before
editing, as lesson content may have been updated. Execute tasks top to bottom without skipping.

## Feature Description

The BioBuilds digital design course has 33 YouTube `videoId` fields set to `TODO_<description>`
placeholder strings across 6 lesson data files. The `LessonRenderer` component shows a "Video
coming soon" card for any `videoId` starting with `"TODO_"`. This plan replaces confirmed
placeholder strings with real YouTube video IDs so students see live embedded videos.

**9 video IDs have already been confirmed by research in a prior session** (documented below).
The remaining 24 placeholders either need further research or can stay as `TODO_` until manually
curated.

## User Story

As a course student,
I want to see embedded tutorial videos inside each lesson,
So that I can watch how tools are used instead of only reading about them.

## Problem Statement

33 `videoId` fields are placeholder strings (`"TODO_*"`). The renderer correctly degrades
these to a "coming soon" card, but students get no video content. The confirmed IDs need to
be applied; the rest need research or manual curation.

## Solution Statement

Apply all 9 confirmed video IDs using the `Edit` tool — one targeted string replacement per
ID. Run `pnpm build` to confirm no TypeScript errors. For remaining NOTFOUND IDs, use the
research guidance in this plan to find them via WebSearch + WebFetch in the main conversation
(NOT via subagents — they don't have web access permissions in this project).

## Feature Metadata

**Feature Type**: Enhancement (content data update)
**Estimated Complexity**: Low (confirmed IDs) / Medium (remaining research)
**Primary Systems Affected**: `src/data/lessons/` (6 files)
**Dependencies**: None — pure data string replacements, no code changes

---

## CONTEXT REFERENCES

### Relevant Codebase Files — READ THESE BEFORE IMPLEMENTING

- [src/data/lessons/module-1.ts](src/data/lessons/module-1.ts) — 4 TODO_ placeholders (lines ~93, ~296, ~486, ~593)
- [src/data/lessons/module-2.ts](src/data/lessons/module-2.ts) — 6 TODO_ placeholders (lines ~15, ~64, ~169, ~221, ~268, ~314)
- [src/data/lessons/module-3.ts](src/data/lessons/module-3.ts) — 6 TODO_ placeholders (lines ~15, ~84, ~158, ~204, ~265, ~322)
- [src/data/lessons/module-4.ts](src/data/lessons/module-4.ts) — 7 TODO_ placeholders (lines ~15, ~64, ~119, ~176, ~218, ~266, ~318)
- [src/data/lessons/module-5.ts](src/data/lessons/module-5.ts) — 7 TODO_ placeholders (lines ~15, ~80, ~131, ~177, ~228, ~279, ~322)
- [src/data/lessons/module-6.ts](src/data/lessons/module-6.ts) — 4 TODO_ placeholders (lines ~15, ~71, ~123, ~207)
- [src/components/LessonRenderer.tsx](src/components/LessonRenderer.tsx) — renderer; placeholder detection logic: `videoId?.startsWith("TODO_")`
- [src/types/course.ts](src/types/course.ts) — `LessonContent` type; `videoId?: string`

### New Files to Create

None — this is a pure data update.

### Patterns to Follow

Each `videoId` field in a lesson data file looks like:
```typescript
videoId: "TODO_some_description",
```
Replace with:
```typescript
videoId: "XXXXXXXXXXX",
```
Where `XXXXXXXXXXX` is the confirmed 11-character YouTube video ID.

**IMPORTANT**: YouTube video IDs are exactly 11 characters and may contain letters, digits,
hyphens (`-`), and underscores (`_`). Example: `nIoXOplUvAw`, `IV-nv9ygZPM`.

**NEVER guess a video ID**. If you cannot confirm a video ID from a real `youtube.com/watch?v=`
URL, leave the `TODO_` placeholder as-is.

---

## CONFIRMED VIDEO ID MAPPINGS

These 9 IDs were confirmed from real URLs in the prior research session. Apply them all.

### Blender (module-4.ts)

| TODO_ key | Real videoId | Source / Title |
|-----------|-------------|----------------|
| `TODO_blender_beginner_orientation` | `nIoXOplUvAw` | Blender Guru Donut Tutorial Part 1 — interface and navigation. Source: blender3d.fandom.com/wiki/Blender_Guru/Donut/1 |

### FreeCAD (module-5.ts)

| TODO_ key | Real videoId | Source / Title |
|-----------|-------------|----------------|
| `TODO_freecad_bim_intro` | `IV-nv9ygZPM` | FreeCAD 2025 BIM - Architecture - Complete Beginner Tutorial by DeltaHedra (@Deltahedra3D). Source: aho-opensource.github.io/resources/freecad_bim/ |
| `TODO_freecad_import_workflow` | `7LbOmSGW9F0` | TechDraw Workbench Part 1 — Basics, by Eklavya Self Learning Tutorials. Source: forum.freecad.org/viewtopic.php?t=35273 |
| `TODO_freecad_techdraw_floorplan` | `uNjXg-m38aI` | TechDraw Workbench Part 3 — Multiview (orthographic views from 3D model). Source: FreeCAD forum thread |
| `TODO_freecad_sections_elevations` | `3zSdeFV6I5o` | TechDraw Workbench Part 4 — Sections and Detail. Source: FreeCAD forum thread |
| `TODO_freecad_dimensioning` | `z3w84RfvqaE` | TechDraw Workbench Part 2 — Dimensions. Source: FreeCAD forum thread |
| `TODO_freecad_export_pdf` | `kcmdJ7xa7gg` | TechDraw Workbench Part 5 — Customizing Templates (drawing sheets and export). Source: FreeCAD forum thread |
| `TODO_freecad_complete_drawing_set` | `IV-nv9ygZPM` | Same as freecad_bim_intro — the DeltaHedra video is a 55-min complete workflow covering the full drawing set process |

**Alternate / Additional FreeCAD ID** (confirmed, use if you want a different video for any FreeCAD lesson):
- `02Gv4gN117M` — MangoJelly's TechDraw introduction (general intro to TechDraw workbench)

---

## REMAINING NOTFOUND IDs — RESEARCH GUIDANCE

### SketchUp (module-1.ts and module-2.ts) — 10 NOTFOUND

**Research strategy that works (from prior session):**
- Use `WebSearch` with queries like `site:thesketchupessentials.com "topic"` to find the page
- Then `WebFetch` that page URL to extract the embedded YouTube iframe src
- The SketchUp Essentials channel handle: `@TheSketchUpEssentials`
- Official SketchUp channel handle: `@SketchUp`
- DO NOT use subagents — they lack web access. Do research in the main conversation.

| TODO_ key | Module/Lesson | Suggested search query |
|-----------|---------------|----------------------|
| `TODO_sketchup_free_getting_started` | module-1, lesson-6 | Search YouTube: `"sketchup free" "getting started" 2024 official` |
| `TODO_sketchup_essential_tools` | module-1, lesson-7 | Search: `sketchup essential tools beginner tutorial official` |
| `TODO_sketchup_components_groups` | module-2, lesson-2 | Fetch: `thesketchupessentials.com/sketchup-groups-components-basics` |
| `TODO_sketchup_roof_modeling` | module-2, lesson-4 | Fetch: `thesketchupessentials.com/modeling-9-different-types-of-roofs-in-sketchup-sketchup-quick-tutorials` |
| `TODO_sketchup_detail_modeling` | module-2, lesson-5 | Search: `sketchup detail modeling construction zoom tutorial` |
| `TODO_sketchup_generate_report` | module-2, lesson-6 | Fetch: `thesketchupessentials.com` → search their site for "generate report" |
| `TODO_sketchup_pushpull_walls` | module-3, lesson-3 | Search: `sketchup push pull walls modeling tutorial youtube` |
| `TODO_sketchup_openings_doors_windows` | module-3, lesson-4 | Search: `sketchup doors windows openings cutout tutorial` |
| `TODO_sketchup_quantities_report` | module-3, lesson-5 | Search: `sketchup volume area quantities tutorial youtube` |
| `TODO_bamboo_pavilion_build` | module-2, lesson-7 | Search YouTube: `bamboo pavilion construction build timelapse` |

### Blender (module-4.ts) — 6 NOTFOUND

**Research strategy:**
- Blender Guru playlist for Blender 4.0 donut series: `PLjEaoINr3zgEPv5y--4MKpciLaoQYZB1Z`
- Fetch individual pages on `blenderguru.com` to get their embedded video IDs
- Channel: `@BlenderGuru`, `@blenderfoundation`

| TODO_ key | Module/Lesson | Suggested approach |
|-----------|---------------|--------------------|
| `TODO_blender_import_sketchup` | module-4, lesson-2 | Search: `"import sketchup into blender" tutorial youtube 2023 2024` |
| `TODO_blender_materials_beginner` | module-4, lesson-3 | Fetch: `blenderguru.com/tutorials/blender-4-beginner-donut-tutorial` — look for Part 3 (shading/materials) |
| `TODO_blender_hdri_lighting` | module-4, lesson-4 | Search: `blender guru HDRI lighting outdoor archviz youtube` |
| `TODO_blender_camera_architectural` | module-4, lesson-5 | Search: `blender camera setup architectural visualization youtube` |
| `TODO_blender_cycles_rendering` | module-4, lesson-6 | Donut tutorial Part 8 or 9 covers rendering — find from blenderguru.com |
| `TODO_blender_architectural_viz_complete` | module-4, lesson-7 | Search: `blender architectural visualization complete workflow youtube` |

### Bamboo & Hempcrete (module-1.ts, module-3.ts, module-6.ts) — 10 NOTFOUND

**Research strategy:**
- Bamboo U channel: `@BambooU` at `bamboou.com`
- Hempitecture channel: `@Hempitecture` — has a video series on hempcrete basics
- Endeavour Centre: search YouTube directly for their channel
- IBUKU Bali: search `IBUKU bamboo architecture youtube`

| TODO_ key | Module/Lesson | Suggested search query |
|-----------|---------------|----------------------|
| `TODO_bamboo_material_properties` | module-1, lesson-2 | Fetch: `bamboou.com/how-to-build-with-bamboo-structural-systems/` for embedded video |
| `TODO_hempcrete_what_is_it` | module-1, lesson-4 | Fetch: `hempitecture.com/hempcrete/` — they have a basics series |
| `TODO_hempcrete_overview_what_is_it` | module-3, lesson-1 | Same video as `hempcrete_what_is_it` if found |
| `TODO_hempcrete_formwork_casting` | module-3, lesson-2 | Search: `hempitecture hempcrete cast in place formwork youtube` |
| `TODO_hempcrete_full_build_timelapse` | module-3, lesson-6 | Search: `hempcrete house build timelapse youtube endeavour centre` |
| `TODO_bamboo_structural_systems` | module-2, lesson-1 | Search: `"bamboo u" "structural systems" youtube` or fetch bamboou.com page |
| `TODO_bamboo_community_building_build` | module-6, lesson-1 | Search: `IBUKU bamboo community building construction youtube` |
| `TODO_hempcrete_house_build` | module-6, lesson-2 | Search: `hempcrete house build youtube 2022 2023` |
| `TODO_bamboo_gridshell_construction` | module-6, lesson-3 | Search: `bamboo gridshell construction youtube IBUKU` |
| `TODO_bamboo_u_course_overview` | module-6, lesson-5 | Fetch: `bamboou.com` homepage for embedded course preview video |

---

## IMPLEMENTATION PLAN

### Phase 1: Apply Confirmed IDs (9 replacements)

Apply all 9 confirmed replacements using the `Edit` tool.
Each replacement targets a single `videoId: "TODO_..."` string in a specific file.

### Phase 2: Research Remaining IDs (optional, in same session)

Use `WebSearch` and `WebFetch` in the main conversation to find remaining IDs.
Follow the research guidance table above. Stop and leave as `TODO_` if no confirmed URL found.

### Phase 3: Build Verification

Run `pnpm build` to verify no TypeScript errors after all replacements.

### Phase 4: Commit

Commit changed lesson files with a descriptive message.

---

## STEP-BY-STEP TASKS

### TASK 1: UPDATE src/data/lessons/module-4.ts — Blender beginner orientation

- **REPLACE**: `videoId: "TODO_blender_beginner_orientation"` → `videoId: "nIoXOplUvAw"`
- **VALIDATE**: `grep -n "blender_beginner_orientation" src/data/lessons/module-4.ts` should return nothing after edit

### TASK 2: UPDATE src/data/lessons/module-5.ts — FreeCAD BIM intro

- **REPLACE**: `videoId: "TODO_freecad_bim_intro"` → `videoId: "IV-nv9ygZPM"`
- **VALIDATE**: `grep -n "freecad_bim_intro" src/data/lessons/module-5.ts` → empty

### TASK 3: UPDATE src/data/lessons/module-5.ts — FreeCAD import workflow

- **REPLACE**: `videoId: "TODO_freecad_import_workflow"` → `videoId: "7LbOmSGW9F0"`
- **VALIDATE**: `grep -n "freecad_import_workflow" src/data/lessons/module-5.ts` → empty

### TASK 4: UPDATE src/data/lessons/module-5.ts — FreeCAD TechDraw floor plan

- **REPLACE**: `videoId: "TODO_freecad_techdraw_floorplan"` → `videoId: "uNjXg-m38aI"`
- **VALIDATE**: `grep -n "freecad_techdraw_floorplan" src/data/lessons/module-5.ts` → empty

### TASK 5: UPDATE src/data/lessons/module-5.ts — FreeCAD sections and elevations

- **REPLACE**: `videoId: "TODO_freecad_sections_elevations"` → `videoId: "3zSdeFV6I5o"`
- **VALIDATE**: `grep -n "freecad_sections_elevations" src/data/lessons/module-5.ts` → empty

### TASK 6: UPDATE src/data/lessons/module-5.ts — FreeCAD dimensioning

- **REPLACE**: `videoId: "TODO_freecad_dimensioning"` → `videoId: "z3w84RfvqaE"`
- **VALIDATE**: `grep -n "freecad_dimensioning" src/data/lessons/module-5.ts` → empty

### TASK 7: UPDATE src/data/lessons/module-5.ts — FreeCAD export PDF

- **REPLACE**: `videoId: "TODO_freecad_export_pdf"` → `videoId: "kcmdJ7xa7gg"`
- **VALIDATE**: `grep -n "freecad_export_pdf" src/data/lessons/module-5.ts` → empty

### TASK 8: UPDATE src/data/lessons/module-5.ts — FreeCAD complete drawing set

- **REPLACE**: `videoId: "TODO_freecad_complete_drawing_set"` → `videoId: "IV-nv9ygZPM"`
- **VALIDATE**: `grep -n "freecad_complete_drawing_set" src/data/lessons/module-5.ts` → empty

### TASK 9: BUILD VERIFICATION

- **VALIDATE**: `pnpm build`
- Expect: exit code 0, no TypeScript errors

### TASK 10: COMMIT

```bash
git add src/data/lessons/module-4.ts src/data/lessons/module-5.ts
git commit -m "Fill confirmed YouTube video IDs for Blender and FreeCAD lessons

Applied 9 confirmed video IDs:
- Blender Guru Donut Part 1 (interface) → module-4 lesson-1
- DeltaHedra FreeCAD 2025 BIM Complete Tutorial → module-5 lessons 1 & 7
- Eklavya TechDraw series Parts 1-5 → module-5 lessons 2-6

24 TODO_ placeholders remain for manual curation.

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>"
```

---

## VALIDATION COMMANDS

### Level 1: Verify all 9 replacements applied

```bash
grep -rn "TODO_blender_beginner_orientation\|TODO_freecad_bim_intro\|TODO_freecad_import_workflow\|TODO_freecad_techdraw_floorplan\|TODO_freecad_sections_elevations\|TODO_freecad_dimensioning\|TODO_freecad_export_pdf\|TODO_freecad_complete_drawing_set" src/data/lessons/
```
Expected: no output (all replaced)

### Level 2: Count remaining TODOs

```bash
grep -rn "TODO_" src/data/lessons/
```
Expected: 24 remaining lines (33 total minus 9 applied; the already-confirmed `oJ8UtjJgpQw` in module-2 lesson-3 was never a TODO_)

### Level 3: Build passes

```bash
pnpm build
```
Expected: exit code 0

### Level 4: Manual spot-check

```bash
pnpm dev
```
- Navigate to `/learn/module/4/lesson/1` — should show Blender Guru Donut Part 1 video
- Navigate to `/learn/module/5/lesson/1` — should show DeltaHedra FreeCAD BIM video
- Navigate to `/learn/module/5/lesson/3` — should show Eklavya TechDraw Multiview video
- Navigate to any module-1 lesson — still shows "Video coming soon" cards (TODOs still pending)

---

## ACCEPTANCE CRITERIA

- [ ] All 9 confirmed video IDs are replaced (Tasks 1-8 complete)
- [ ] `pnpm build` passes with exit code 0
- [ ] No TypeScript errors introduced
- [ ] Embedded videos load on the correct lesson pages
- [ ] Remaining `TODO_` placeholders still render "Video coming soon" cards
- [ ] Changes committed to `master` branch

---

## NOTES

### Why subagents can't do the research

Subagents in this project don't have WebSearch/WebFetch permissions. All web research must
be done in the **main conversation** where those tools are available.

### Research pages that worked in prior session

These pages successfully returned video IDs via WebFetch:
- `https://blender3d.fandom.com/wiki/Blender_Guru/Donut/1` → Blender Donut Part 1 ID
- `https://forum.freecad.org/viewtopic.php?style=5&t=35273` → FreeCAD TechDraw video IDs
- `https://aho-opensource.github.io/resources/freecad_bim/` → FreeCAD 2025 BIM video ID

### Research pages that failed (blocked)

- `youtube.com` — always blocked
- `blenderguru.com` tutorial pages — returned 404 or empty content
- `thesketchupessentials.com` — site loaded but video iframe not in fetched HTML
- `hempitecture.com` — loaded but no YouTube embeds in fetched HTML
- `classcentral.com` — 403 Forbidden

### Confidence Score

**Confirmed ID tasks**: 9/10 — straight string replacements with confirmed IDs
**Remaining research tasks**: 4/10 — most sources were blocked in prior session; manual
YouTube searching by a human will be faster and more reliable than automated fetching

### Manual Curation Shortcut

If automated research continues to hit walls, the fastest path is:
1. Open YouTube in a browser
2. Search each topic in the tables above
3. Copy the `watch?v=XXXXXXXXXXX` from the URL bar
4. Paste the 11-char ID into the relevant `videoId` field
5. Run `pnpm build` and commit

This takes ~30 minutes for all 24 remaining IDs.
