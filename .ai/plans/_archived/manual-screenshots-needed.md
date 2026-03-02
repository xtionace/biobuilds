# Manual Screenshots Needed — Design Course Modules 1 & 2

15 screenshots could not be automated via Playwright due to SketchUp's WebGL canvas limitations. Capture these manually in SketchUp for Web and save to the paths below.

---

## Module 1 — Save to `public/images/lessons/design/d-m1/`

### Lesson 6: Setting Up SketchUp Free
- [ ] **`new-model-template.png`** — Template picker dialog with "Simple" / Architecture selected and units set to Meters

### Lesson 7: Essential SketchUp Tools
- [ ] **`push-pull-bamboo-pole.png`** — A circle (50 mm radius) extruded into a 3 m tall cylinder using Push/Pull
- [ ] **`make-group-context-menu.png`** — Triple-click selected geometry with right-click context menu showing "Make Group"

### Lesson 8: Your First 3D Model
- [ ] **`pole-array-4x.png`** — 4 bamboo poles in a row along Red axis after Move+Copy ×3
- [ ] **`beam-connecting-poles.png`** — Horizontal beam (40 mm circle extruded) connecting two pole tops

### Lesson 9: Exploring 3D Warehouse
- [ ] **`imported-model.png`** — A downloaded 3D Warehouse bamboo model placed in the scene

### Lesson 10: Module Project
- [ ] **`frame-with-beams.png`** — Complete 3×3 m frame with all 4 beams connecting the corner posts

---

## Module 2 — Save to `public/images/lessons/design/d-m2/`

### Lesson 2: Creating a Bamboo Component Library
- [ ] **`component-dialog.png`** — "Make Component" dialog with name field filled (e.g. "BB-100 Bamboo Pole")

### Lesson 3: Designing a Complete Floor Plan
- [ ] **`guide-lines-grid.png`** — Tape Measure guide lines at 2400 × 3000 mm grid spacing (dashed lines visible)
- [ ] **`posts-at-grid.png`** — BB-100 posts placed at all grid intersection points

### Lesson 4: Modeling Bamboo Roof Structures
- [ ] **`roof-outline-overhang.png`** — Roof outline in plan view with 600 mm eave overhang beyond walls
- [ ] **`ridge-pulled-up.png`** — 3D view with ridge line pulled up to gable height (~1.7 m)
- [ ] **`rafters-at-spacing.png`** — Roof with BB-080 rafters placed at 900 mm spacing, perspective view

### Lesson 5: Connection Details in 3D
- [ ] **`fish-mouth-notch.png`** — Close-up of fish-mouth notch carved into a bamboo pole end
- [ ] **`through-bolt-connection.png`** — 16 mm bolt through two bamboo poles with washers visible

---

## After Providing Screenshots

Once you drop the files into the correct directories, I will:

1. Add the remaining `{ type: "image" }` blocks into the lesson data files
2. Write `alt` and `caption` text based on what each screenshot actually shows
3. Re-run `pnpm build` and `pnpm lint` to validate
4. Verify rendering on the dev server
