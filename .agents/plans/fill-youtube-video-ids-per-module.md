# Feature: Fill YouTube Video IDs — Per-Module Execution Passes

## Context

The BioBuilds digital design course has 26 remaining `TODO_` placeholder video IDs across 5 module
files. Module 5 (FreeCAD) is already complete. Previous attempts to fill all videos in one pass
caused issues — this plan breaks the work into **one module per execution**, each a self-contained
pass with its own research, edits, build check, and commit.

## User Story

As a course student,
I want to see embedded tutorial videos inside each lesson,
So that I can watch how tools are used instead of only reading about them.

## Feature Metadata

- **Type**: Enhancement (content data update)
- **Complexity**: Medium (web research + targeted edits)
- **Files affected**: One `src/data/lessons/module-*.ts` file per pass
- **Dependencies**: None — pure data string replacements

---

## RESEARCH RULES — STRICT

**Do NOT loop endlessly trying to find a video ID.** Follow this exact protocol per placeholder:

1. **One WebSearch** with the primary query from the table below
2. If no YouTube URL in results → **one more WebSearch** with the alternate query
3. If a promising non-YouTube page appears → **one WebFetch** to extract an embedded video ID
4. **That's it. 2 searches + 1 fetch max per placeholder.** If no confirmed ID → leave as `TODO_`
5. Move on to the next placeholder immediately

**Known IDs found in prior research** (use these directly, no searching needed):
- `fsLO1F5x7yM` — Blender Guru Donut Part 5: Shading (confirmed via ytscribe.com)
- `B0J27sf9N1Y` — Blender Guru Donut 4.0 full course first video (confirmed via GitHub)

---

## HOW IT WORKS

Each video placeholder in the lesson data files looks like:
```typescript
{ type: "youtube", videoId: "TODO_some_description", title: "...", caption: "..." }
```
`LessonRenderer.tsx:84` checks `videoId?.startsWith("TODO_")` → shows "coming soon" card.
Replacing with a real 11-char YouTube ID shows a live embedded iframe.

**Rules:**
- YouTube IDs are exactly 11 characters: `[A-Za-z0-9_-]`
- NEVER guess an ID — if unconfirmed, leave as `TODO_`
- youtube.com is blocked for WebFetch — use WebSearch to find IDs in search result URLs
- Each pass touches exactly ONE file and gets its own commit

---

## PASS TRACKER

Update this table as each pass completes. This persists across sessions.

| Pass | Module | File | TODOs | Filled | Left | Status |
|------|--------|------|-------|--------|------|--------|
| 1 | Module 4 (Blender) | `src/data/lessons/module-4.ts` | 6 | 0 | 6 | **NOT STARTED** |
| 2 | Module 1 (Foundations) | `src/data/lessons/module-1.ts` | 4 | 0 | 4 | NOT STARTED |
| 3 | Module 2 (Bamboo + SketchUp) | `src/data/lessons/module-2.ts` | 6 | 0 | 6 | NOT STARTED |
| 4 | Module 3 (Ricecrete + SketchUp) | `src/data/lessons/module-3.ts` | 6 | 0 | 6 | NOT STARTED |
| 5 | Module 6 (Case Studies) | `src/data/lessons/module-6.ts` | 4 | 0 | 4 | NOT STARTED |

**Execute passes in order, one per session or invocation. Update this table after each pass.**

---

## PASS 1: Module 4 — Blender Rendering

**File**: `src/data/lessons/module-4.ts`

### Placeholders

| TODO_ String | Lesson | Primary Query | Alternate Query |
|-------------|--------|---------------|-----------------|
| `TODO_blender_import_sketchup` | lesson-2 | `import sketchup into blender tutorial youtube` | `blender sketchup collada obj import workflow youtube` |
| `TODO_blender_materials_beginner` | lesson-3 | Use known ID `fsLO1F5x7yM` (Blender Guru Donut Part 5: Shading) | No search needed |
| `TODO_blender_hdri_lighting` | lesson-4 | `blender hdri lighting architectural visualization youtube` | `blender outdoor lighting hdri polyhaven tutorial youtube` |
| `TODO_blender_camera_architectural` | lesson-5 | `blender camera setup architectural render composition youtube` | `blender archviz camera focal length tutorial youtube` |
| `TODO_blender_cycles_rendering` | lesson-6 | `blender cycles rendering settings optimization beginner youtube` | `blender guru donut rendering cycles tutorial youtube` |
| `TODO_blender_architectural_viz_complete` | lesson-7 | `blender architectural visualization complete workflow youtube 2024` | `blender archviz full tutorial exterior render youtube` |

### Steps
1. Read `module-4.ts`, confirm exact TODO_ strings
2. For `TODO_blender_materials_beginner`: apply `fsLO1F5x7yM` directly (pre-confirmed)
3. For remaining 5: WebSearch primary query → extract YouTube ID from results → if not found, try alternate → if still not found, leave as `TODO_`
4. Edit each confirmed ID
5. `pnpm build` — expect exit 0
6. Commit: `feat: fill YouTube video IDs for Module 4 (Blender rendering)`

---

## PASS 2: Module 1 — Foundations

**File**: `src/data/lessons/module-1.ts`

### Placeholders

| TODO_ String | Lesson | Primary Query | Alternate Query |
|-------------|--------|---------------|-----------------|
| `TODO_bamboo_material_properties` | lesson-2 | `bamboo building material properties introduction youtube` | `Bamboo U bamboo as building material youtube` |
| `TODO_hempcrete_what_is_it` | lesson-4 | `"what is hempcrete" introduction youtube` | `hempcrete overview natural wall building cast in place youtube` |
| `TODO_sketchup_free_getting_started` | lesson-6 | `"sketchup free" getting started tutorial youtube 2024` | `sketchup for web beginner official tutorial youtube` |
| `TODO_sketchup_essential_tools` | lesson-7 | `sketchup essential tools beginner tutorial youtube` | `TheSketchUpEssentials basic tools line push pull youtube` |

### Steps
Same pattern. Commit: `feat: fill YouTube video IDs for Module 1 (Foundations)`

---

## PASS 3: Module 2 — Bamboo Structures in SketchUp

**File**: `src/data/lessons/module-2.ts`
**Note**: lesson-3 (line ~119) already has `oJ8UtjJgpQw` — do NOT modify it.

### Placeholders

| TODO_ String | Lesson | Primary Query | Alternate Query |
|-------------|--------|---------------|-----------------|
| `TODO_bamboo_structural_systems` | lesson-1 | `bamboo structural systems post beam construction youtube` | `Bamboo U how to build with bamboo youtube` |
| `TODO_sketchup_components_groups` | lesson-2 | `sketchup components groups tutorial beginner youtube` | `sketchup organize model components groups basics youtube` |
| `TODO_sketchup_roof_modeling` | lesson-4 | `sketchup roof modeling tutorial gable hip youtube` | `sketchup roof design beginner tutorial youtube` |
| `TODO_sketchup_detail_modeling` | lesson-5 | `sketchup construction detail modeling close up youtube` | `sketchup detail drawing zoom scale tutorial youtube` |
| `TODO_sketchup_generate_report` | lesson-6 | `sketchup generate report bill of materials youtube` | `sketchup quantity takeoff material list report youtube` |
| `TODO_bamboo_pavilion_build` | lesson-7 | `bamboo pavilion construction build timelapse youtube` | `bamboo structure building process time lapse youtube` |

### Steps
Same pattern. Commit: `feat: fill YouTube video IDs for Module 2 (Bamboo Structures)`

---

## PASS 4: Module 3 — Ricecrete Wall Systems

**File**: `src/data/lessons/module-3.ts`

### Placeholders

| TODO_ String | Lesson | Primary Query | Alternate Query |
|-------------|--------|---------------|-----------------|
| `TODO_hempcrete_overview_what_is_it` | lesson-1 | Reuse same ID as Module 1 `hempcrete_what_is_it` if found | `hempcrete overview what is hempcrete youtube` |
| `TODO_hempcrete_formwork_casting` | lesson-2 | `hempcrete formwork casting packing stripping youtube` | `Hempitecture hempcrete cast in place youtube` |
| `TODO_sketchup_pushpull_walls` | lesson-3 | `sketchup push pull tool walls modeling tutorial youtube` | `sketchup push pull offset wall cavity youtube` |
| `TODO_sketchup_openings_doors_windows` | lesson-4 | `sketchup doors windows openings walls cut tutorial youtube` | `sketchup model door window opening wall youtube` |
| `TODO_sketchup_quantities_report` | lesson-5 | Reuse same ID as Module 2 `sketchup_generate_report` if found | `sketchup generate report quantities volume youtube` |
| `TODO_hempcrete_full_build_timelapse` | lesson-6 | `hempcrete house build timelapse full construction youtube` | `Endeavour Centre hempcrete build youtube` |

### Steps
Same pattern. Commit: `feat: fill YouTube video IDs for Module 3 (Ricecrete Walls)`

---

## PASS 5: Module 6 — Case Studies

**File**: `src/data/lessons/module-6.ts`

### Placeholders

| TODO_ String | Lesson | Primary Query | Alternate Query |
|-------------|--------|---------------|-----------------|
| `TODO_bamboo_community_building_build` | lesson-1 | `bamboo community hall building construction youtube` | `IBUKU bamboo community building youtube` |
| `TODO_hempcrete_house_build` | lesson-2 | `hempcrete house build construction youtube` | `Endeavour Centre hempcrete house youtube` |
| `TODO_bamboo_gridshell_construction` | lesson-3 | `bamboo gridshell construction pavilion youtube` | `bamboo grid shell lattice dome youtube` |
| `TODO_bamboo_u_course_overview` | lesson-5 | `Bamboo U course overview youtube` | `bamboou.com bamboo construction course youtube` |

### Steps
Same pattern. Commit: `feat: fill YouTube video IDs for Module 6 (Case Studies)`

---

## VERIFICATION (per pass)

After each pass's edits:

```bash
# 1. Build passes
pnpm build

# 2. Count remaining TODOs in the edited file
grep -c "TODO_" src/data/lessons/module-N.ts

# 3. Spot-check: start dev server and navigate to a filled lesson
pnpm dev
# Visit /learn/module/module-N/lesson/lesson-X — should show embedded YouTube player
```

---

## ACCEPTANCE CRITERIA

- [ ] Each pass edits exactly ONE module file
- [ ] Each pass gets its own commit
- [ ] `pnpm build` passes after every pass
- [ ] Only confirmed 11-char IDs are used — no guesses
- [ ] Unconfirmed placeholders left as `TODO_` (still show "coming soon")
- [ ] Cross-module overlaps use the same confirmed ID where appropriate
- [ ] Pass tracker table updated after each pass

---

## NOTES

- **Research budget**: Max 2 WebSearches + 1 WebFetch per placeholder. No looping.
- **Expected fill rate**: 14-20 of 26 (54-77%). It's OK to leave some as TODO_.
- **Prior research that worked**: `blender3d.fandom.com`, `forum.freecad.org`, `aho-opensource.github.io`, `ytscribe.com` returned video IDs.
- **Prior research that failed**: `youtube.com` (blocked), `blenderguru.com` (404), `thesketchupessentials.com` (no iframes), `hempitecture.com` (no embeds), `classcentral.com` (403).
