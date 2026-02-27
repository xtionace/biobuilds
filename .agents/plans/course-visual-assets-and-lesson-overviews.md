# Feature: Course Visual Assets & Lesson Overviews

The following plan should be complete, but its important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils types and models. Import from the right files etc.

## Feature Description

Enrich all 40+ course lessons across both the Building and Design courses with:

1. **Lesson overview cards** — a concise summary box at the top of each lesson listing 3-5 key takeaways so learners can scan quickly
2. **Inline images and diagrams** — charts, annotated photos, technical diagrams, and process photos embedded throughout lesson content to break up walls of text and make construction concepts (joints, moisture barriers, formwork, species ID) visually comprehensible

Currently every lesson is text + occasional YouTube embeds. Zero image blocks exist. The `image` block type and `LessonRenderer` already support rendering images — only the content data and an `overview` block type are missing.

## User Story

As a course learner
I want to see a quick summary of what I'll learn at the top of each lesson, plus inline photos and diagrams throughout
So that I can scan key points quickly and understand physical construction concepts (bamboo joints, moisture barriers, formwork assemblies) without relying solely on text descriptions

## Problem Statement

Lessons are walls of text punctuated by occasional YouTube embeds. For a construction/design course, learners need:
- A quick-scan overview before diving into content
- Inline visuals alongside text descriptions of physical objects and processes (joints, species, mix consistency, formwork)
- Charts/diagrams for comparison data (eco-block vs CHB, foundation types, load paths)

Without these, the course feels dry and is harder to follow — "a picture is worth a thousand words."

## Solution Statement

Two changes:

**A) New `overview` content block type** — Renders as a styled card at the top of each lesson with a "What You'll Learn" heading and 3-5 bullet points. Added to the `LessonContent` type and `LessonRenderer`.

**B) Inline images via `type: "image"` blocks** — The type system and renderer already support this. We use freely licensed images from Wikimedia Commons, Unsplash, and Pixabay, plus AI-generated SVG diagrams for technical illustrations. Images are stored in `public/images/lessons/` (served as static files) so they don't bloat the JS bundle.

## Feature Metadata

**Feature Type**: Enhancement
**Estimated Complexity**: High (volume of content, not technical difficulty)
**Primary Systems Affected**: `LessonContent` type, `LessonRenderer` component, all 40 lesson data files, `LessonPage` layout
**Dependencies**: None — all infrastructure exists, only content and one new block type needed

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

- `src/types/course.ts` (lines 17-30) — `LessonContent` interface: add `overview` type and `items` usage. Currently supports `type: "paragraph" | "heading" | "list" | "tip" | "warning" | "step" | "youtube" | "image"`. Must add `"overview"`.
- `src/components/LessonRenderer.tsx` (lines 1-145) — `ContentBlock` switch: add `case "overview"` rendering. Follow existing callout pattern (tip/warning).
- `src/pages/LessonPage.tsx` (lines 215-240) — Lesson header area where overview will appear (between title and `<LessonRenderer>` call).
- `src/data/lessons/building/module-1.ts` — 6 lessons, 493 lines. Pattern: imports `Lesson` type, exports `buildingModule1Lessons: Lesson[]` array.
- `src/data/lessons/building/module-2.ts` — 6 lessons. Joinery, load paths, roof framing — highest need for diagrams.
- `src/data/lessons/building/module-3.ts` — 6 lessons. Ricecrete mix, formwork, curing — needs process photos.
- `src/data/lessons/building/module-4.ts` — 6 lessons. Formwork panels, reinforcement — needs assembly diagrams.
- `src/data/lessons/building/module-5.ts` — 6 lessons. Foundations, hybrid systems — needs section drawings.
- `src/data/lessons/building/module-6.ts` — 3 lessons. Case studies — needs project photos.
- `src/data/lessons/design/module-1.ts` through `design/module-6.ts` — 7+6+6+6+6+6 = 37 lessons total. Need annotated screenshots.
- `src/assets/index.ts` — Barrel export file for Vite-managed assets. Lesson images should NOT go here since they'll be in `public/` to avoid JS bundle bloat.
- `scripts/optimize-assets.mjs` — Existing sharp-based pipeline. Can be extended for lesson images if needed.

### New Files to Create

- `public/images/lessons/building/` — Static lesson images organized by module (b-m1/, b-m2/, etc.)
- `public/images/lessons/design/` — Static lesson images for design course (d-m1/, etc.)

### Patterns to Follow

**Content block pattern** (from existing tip/warning blocks):
```typescript
// In lesson data files:
{
  type: "overview",
  items: [
    "Identify the four main structural bamboo species in the Philippines",
    "Compare wall thickness, diameter, and load capacity across species",
    "Match each species to the right construction application",
  ],
}
```

**Image block pattern** (type already exists, zero usage):
```typescript
{
  type: "image",
  src: "/images/lessons/building/b-m1/bamboo-cross-section.webp",
  alt: "Annotated cross-section of a bamboo culm showing wall thickness, cavity, node diaphragm, and outer skin",
  caption: "Bamboo culm anatomy — the hollow cylinder with periodic nodes gives bamboo its remarkable strength-to-weight ratio",
}
```

**Naming convention for images**: `{topic-slug}.webp` — e.g., `fish-mouth-joint.webp`, `squeeze-test-comparison.webp`

**Image sourcing rules**:
- `public/images/lessons/` path (NOT `src/assets/`) — avoid Vite bundling overhead for dozens of lesson images
- WebP format, 80% quality, max 1200px wide (800px typical)
- Target <50KB per image average
- Alt text is REQUIRED on every image (accessibility)
- Caption is recommended but optional
- For diagrams: generate clean SVG or use annotated screenshots
- For photos: use freely licensed images (Wikimedia Commons, Unsplash, Pixabay) or BioBuilds originals

---

## IMPLEMENTATION PLAN

### Phase 1: Foundation — New `overview` Block Type

Add `"overview"` to the `LessonContent` type union and implement its rendering in `LessonRenderer`.

**Tasks:**
- Add `"overview"` to the type union in `src/types/course.ts`
- Add `case "overview"` to the `ContentBlock` switch in `LessonRenderer.tsx`
- Style as a bordered card with `BookOpen` icon, "What You'll Learn" header, and bulleted list
- Supports dark mode via existing Tailwind dark: classes

### Phase 2: Add Overviews to All Lessons

Add an `overview` block as the FIRST content block of every lesson.

**Tasks:**
- Building Module 1 (6 lessons): Add overview blocks
- Building Module 2 (6 lessons): Add overview blocks
- Building Module 3 (6 lessons): Add overview blocks
- Building Module 4 (6 lessons): Add overview blocks
- Building Module 5 (6 lessons): Add overview blocks
- Building Module 6 (3 lessons): Add overview blocks
- Design Module 1-6 (37 lessons): Add overview blocks

Each overview should have 3-5 concise bullet points summarizing the lesson's key takeaways.

### Phase 3: Source and Add Images — Building Course (Priority)

These are the highest-impact image opportunities. Building course lessons describe physical objects and processes that are much clearer with visuals.

**Priority Tiers:**

**Tier 1 — Critical (10 images, greatest comprehension impact):**

| Module | Lesson | Image needed | Type |
|--------|--------|-------------|------|
| B-M2 | L2 Joinery | Fish-mouth, lashed, through-bolt, steel ring joint details | Technical diagram |
| B-M5 | L2 Connections | Steel pipe sleeve foundation connection cutaway | Technical diagram |
| B-M1 | L3 Species | Four Philippine bamboo species comparison | Photo grid |
| B-M3 | L3 Mix Design | Squeeze test: correct vs. too wet vs. too dry | Photo trio |
| B-M5 | L3 Hybrid Walls | Complete wall section — plinth to eave, all layers | Section drawing |
| B-M1 | L4 Treatment | Borax-boric acid soaking trough setup | Photo/diagram |
| B-M2 | L3 Load Paths | Gravity and lateral load path arrows through frame | Annotated diagram |
| B-M4 | L3 Formwork | Formwork panel exploded assembly view | Isometric diagram |
| B-M1 | L1 Bamboo | Bamboo culm cross-section anatomy | Annotated diagram |
| B-M2 | L4 Roof | Gable vs. hip roof framing members | 3D isometric |

**Tier 2 — High Value (10 images):**

| Module | Lesson | Image needed | Type |
|--------|--------|-------------|------|
| B-M4 | L4 Reinforcement | Bamboo strip/mesh placement in wall elevation | Diagram |
| B-M5 | L1 Foundations | Five foundation types side-by-side | Section drawings |
| B-M4 | L2 Openings | Door/window buck in bamboo frame | Diagram |
| B-M2 | L5 Frame Build | 6-phase construction sequence | Photo sequence |
| B-M1 | L4 Treatment | Vertical Soak Diffusion method | Diagram |
| B-M3 | L1 Intro | Cast-in-place process overview (7 steps) | Step diagram |
| B-M3 | L2 Building System | Wall cross-section: stem wall → DPC → ricecrete → render | Section diagram |
| B-M1 | L5 Grading | Visual defect identification sheet | Photo reference |
| B-M3 | L4 Curing | Lime render scratch coat vs finish coat | Photo pair |
| B-M6 | L1 Case Study | Completed ricecrete family home exterior | Hero photo |

**Tier 3 — Nice to Have (remaining lessons):**
- Additional contextual photos for remaining lessons
- Design course screenshots (less critical — YouTube videos cover these better)

### Phase 4: Source and Add Images — Design Course

Lower priority since design course videos show the software UI. But still helpful:
- Annotated SketchUp toolbar screenshots
- Before/after render comparisons
- Finished model screenshots
- Export/PDF examples

### Phase 5: Testing & Validation

- Verify all image paths resolve (no broken images)
- Check dark mode rendering of overview cards
- Verify lazy loading works on images
- Mobile responsive check at 375px width
- Build succeeds with `pnpm build`

---

## STEP-BY-STEP TASKS

IMPORTANT: Execute every task in order, top to bottom. Each task is atomic and independently testable.

### Task 1: UPDATE `src/types/course.ts` — Add `overview` to LessonContent type

- **IMPLEMENT**: Add `"overview"` to the `type` union on line 18
- **PATTERN**: Follows existing union pattern: `"paragraph" | "heading" | ... | "image" | "overview"`
- **CHANGE**: `type: "paragraph" | "heading" | "list" | "tip" | "warning" | "step" | "youtube" | "image"` → add `| "overview"`
- **GOTCHA**: The `overview` block reuses the existing `items?: string[]` field for its bullet points — no new fields needed
- **VALIDATE**: `pnpm build` completes without type errors

### Task 2: UPDATE `src/components/LessonRenderer.tsx` — Add overview block renderer

- **IMPLEMENT**: Add `case "overview"` before the `default` case in the `ContentBlock` switch
- **PATTERN**: MIRROR the tip/warning callout pattern but with distinct styling:
  - Use `BookOpen` icon from lucide-react (add to imports)
  - Green-tinted border/bg: `border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950`
  - "What You'll Learn" bold header
  - Bulleted list of `block.items`
- **IMPORTS**: Add `BookOpen` to the lucide-react import
- **GOTCHA**: Must render BEFORE paragraph content starts — but placement is controlled by data, not renderer
- **VALIDATE**: `pnpm build` succeeds; navigate to any lesson and verify no render errors

### Task 3: UPDATE `src/data/lessons/building/module-1.ts` — Add overviews + image blocks

For each of the 6 lessons, insert an `overview` block as the FIRST element of the `content` array:

- **Lesson b-lesson-1** (Understanding Bamboo): Overview items — bamboo's structural advantages, culm anatomy, hollow cylinder design, comparison to timber, why bamboo suits the Philippines
- **Lesson b-lesson-2** (Design Principles): Overview items — design for connections, moisture protection, load paths, fire resistance, modular design
- **Lesson b-lesson-3** (Species Selection): Overview items — identify 4 species (Kawayan Tinik, Giant Bamboo, Guadua, Kawayan Kiling), compare properties, match to applications
- **Lesson b-lesson-4** (Treatment): Overview items — why untreated bamboo fails, borax-boric acid method steps, Vertical Soak Diffusion, drying and storage
- **Lesson b-lesson-5** (Grading): Overview items — visual inspection criteria, accept/reject thresholds, defect types, grading workflow
- **Lesson b-lesson-6** (Module Project): Overview items — evaluate local bamboo sources, select species for a project, create a sourcing plan

Also add image blocks where appropriate:
- L1: Bamboo culm cross-section diagram after the anatomy paragraph
- L3: Bamboo species comparison photo after the species overview
- L4: Soaking trough setup photo after the borax-boric acid step instructions

- **VALIDATE**: `pnpm build`; navigate to `/learn/building/module/b-module-1/lesson/b-lesson-1` and verify overview renders

### Task 4: UPDATE `src/data/lessons/building/module-2.ts` — Add overviews + image blocks

For each of the 6 lessons, add overview blocks. This module has the highest image priority:

- **Lesson L2 (Joinery)**: Add image blocks for joint types — fish-mouth, lashed, through-bolt, steel ring
- **Lesson L3 (Load Paths)**: Add load path diagram
- **Lesson L4 (Roof Framing)**: Add gable vs hip roof diagram
- **Lesson L5 (Post-and-Beam Frame)**: Add construction sequence images

- **VALIDATE**: `pnpm build`; spot-check 2 lessons

### Task 5: UPDATE `src/data/lessons/building/module-3.ts` — Add overviews + image blocks

- **Lesson L1 (Intro Ricecrete)**: Add cast-in-place process diagram
- **Lesson L2 (Building System)**: Add wall cross-section diagram
- **Lesson L3 (Mix Design)**: Add squeeze test comparison photo
- **Lesson L4 (Curing)**: Add lime render photo pair

- **VALIDATE**: `pnpm build`

### Task 6: UPDATE `src/data/lessons/building/module-4.ts` — Add overviews + image blocks

- **Lesson L2 (Wall Openings)**: Add buck frame diagram
- **Lesson L3 (Formwork Panels)**: Add exploded assembly diagram
- **Lesson L4 (Reinforcement)**: Add reinforcement placement diagram
- **Lesson L5 (Construction Sequence)**: Add lift sequence illustrations

- **VALIDATE**: `pnpm build`

### Task 7: UPDATE `src/data/lessons/building/module-5.ts` — Add overviews + image blocks

- **Lesson L1 (Foundations)**: Add five foundation types comparison
- **Lesson L2 (Connections)**: Add steel pipe sleeve cutaway
- **Lesson L3 (Hybrid Walls)**: Add complete wall section drawing

- **VALIDATE**: `pnpm build`

### Task 8: UPDATE `src/data/lessons/building/module-6.ts` — Add overviews

- 3 lessons — add overviews. Case study images depend on sourcing real project photos.
- **VALIDATE**: `pnpm build`

### Task 9: UPDATE `src/data/lessons/design/module-1.ts` through `design/module-6.ts` — Add overviews

- All ~37 design lessons — add overview blocks as first content element
- Design course images are lower priority (defer to Phase 4)
- **VALIDATE**: `pnpm build`

### Task 10: CREATE image assets in `public/images/lessons/`

- **CREATE**: Directory structure:
  ```
  public/images/lessons/
  ├── building/
  │   ├── b-m1/    (bamboo material images)
  │   ├── b-m2/    (structural systems images)
  │   ├── b-m3/    (ricecrete images)
  │   ├── b-m4/    (formwork images)
  │   ├── b-m5/    (foundations images)
  │   └── b-m6/    (case studies images)
  └── design/
      ├── d-m1/    (SketchUp images)
      └── ...
  ```

- **Image sourcing approach**:
  1. **SVG diagrams** — For technical drawings (joints, cross-sections, load paths, formwork), create clean annotated SVG files. These are lossless, tiny file size, scale perfectly, and can be created programmatically. Store as `.svg` in the same directories.
  2. **Free-licensed photos** — For material photos, construction process shots, species ID, download from Wikimedia Commons (CC-BY-SA or CC0), Unsplash (free license), or Pixabay (free license). Convert to WebP via sharp.
  3. **Placeholder approach** — If a specific image can't be sourced, use a descriptive `alt` text with a simple placeholder SVG so the layout is correct and the alt text still teaches.

- **SIZING**:
  - SVG diagrams: typically 5-20KB per file
  - WebP photos: target 30-60KB each, max 1200px wide, 80% quality
  - No image should exceed 100KB

- **VALIDATE**: All images load at their `src` paths in browser; `pnpm build` bundles correctly

### Task 11: VALIDATE full build and manual test

- **VALIDATE**: `pnpm build` — zero errors
- **VALIDATE**: `pnpm preview` — open in browser
- Manual checks:
  - [ ] Overview card renders at top of lesson with green styling
  - [ ] Overview card renders correctly in dark mode
  - [ ] Images load (no broken image icons)
  - [ ] Images are lazy-loaded (check network tab)
  - [ ] Images have captions rendering below them
  - [ ] Mobile layout at 375px — images scale, overview wraps properly
  - [ ] Page load time is reasonable (images are small, lazy-loaded)

---

## IMAGE SOURCING STRATEGY

### Approach: SVG Diagrams First

The most impactful images for this course are **technical diagrams** (joints, cross-sections, load paths, formwork assemblies) — NOT photographs. An AI agent can CREATE these as clean annotated SVGs directly in code, which:

1. Requires no external sourcing or licensing concerns
2. Produces crisp, scalable illustrations at tiny file sizes
3. Can be customized with exact labels and annotations
4. Matches the educational tone (textbook-quality diagrams)

### Free Photo Sources

For photographs (species ID, construction process, finished buildings):

| Source | License | Best for |
|--------|---------|----------|
| Wikimedia Commons | CC-BY-SA / CC0 | Bamboo species, construction techniques, Philippine buildings |
| Unsplash | Free license | High-quality nature, construction, architecture |
| Pixabay | Free license | General construction, materials, tools |
| Pexels | Free license | Construction process, building materials |

**Search terms for bamboo photos**: "bamboo construction", "bamboo culm cross section", "bamboo joint", "bamboo treatment", "bamboo house Philippines", "Dendrocalamus asper", "Bambusa blumeana"

**Search terms for ricecrete/lime**: "lime plastering", "rammed earth construction", "formwork construction", "concrete block comparison"

### Attribution

Store a `CREDITS.md` file in `public/images/lessons/` documenting the source and license of each photo used. SVG diagrams created for this project need no attribution.

---

## TESTING STRATEGY

### Unit/Build Tests

- `pnpm build` must complete with zero errors (TypeScript + Vite)
- No type errors from the new `"overview"` union member
- All `src` paths in image blocks must resolve (Vite will warn about missing public assets)

### Visual/Manual Tests

For each module, spot-check at least 2 lessons:

1. Overview card appears at top with green border, BookOpen icon, bulleted list
2. Overview card renders correctly in dark mode (emerald dark tones)
3. Image blocks appear inline at correct positions in content flow
4. Images have alt text (inspect with browser dev tools)
5. Captions appear below images in italic muted style
6. Mobile layout (375px) — images scale to full-width, overview card wraps

### Edge Cases

- Lesson with overview but no images → should render fine
- Lesson with images but no overview → should render fine
- Missing image file → should show alt text (no broken layout)
- Very long overview (6+ items) → should not overflow or look cramped

---

## VALIDATION COMMANDS

### Level 1: Syntax & Types

```bash
pnpm build
```

This runs `tsc -b && vite build` — catches both TypeScript errors and missing assets.

### Level 2: Lint

```bash
pnpm lint
```

### Level 3: Manual Validation

```bash
pnpm dev
```

Then check:
- `http://localhost:5173/learn/building/module/b-module-1/lesson/b-lesson-1` — first building lesson
- `http://localhost:5173/learn/building/module/b-module-2/lesson/b-lesson-7` — joinery lesson (most images)
- `http://localhost:5173/learn/design/module/d-module-1/lesson/d-lesson-1` — first design lesson
- Toggle dark mode on each page

### Level 4: Production Build

```bash
pnpm build && pnpm preview
```

Verify the production build serves all images correctly from `public/images/lessons/`.

---

## ACCEPTANCE CRITERIA

- [ ] New `overview` content block type is defined in `LessonContent` type union
- [ ] `LessonRenderer` renders `overview` blocks as styled card with icon + bullet list
- [ ] Overview block works in both light and dark mode
- [ ] All 40+ lessons across both courses have an `overview` block as first content element
- [ ] Each overview has 3-5 concise, scan-friendly bullet points
- [ ] Building course Tier 1 lessons (10 highest-priority) have at least 1 image/diagram each
- [ ] All images have descriptive `alt` text
- [ ] Images use `public/images/lessons/` path convention
- [ ] Images are WebP or SVG, under 100KB each
- [ ] `pnpm build` succeeds with zero errors
- [ ] No regressions in existing lesson rendering

---

## COMPLETION CHECKLIST

- [ ] Task 1: `overview` type added to LessonContent
- [ ] Task 2: `LessonRenderer` overview case implemented
- [ ] Task 3: Building M1 overviews + images added
- [ ] Task 4: Building M2 overviews + images added
- [ ] Task 5: Building M3 overviews + images added
- [ ] Task 6: Building M4 overviews + images added
- [ ] Task 7: Building M5 overviews + images added
- [ ] Task 8: Building M6 overviews added
- [ ] Task 9: Design M1-M6 overviews added
- [ ] Task 10: Image assets created and placed in public/
- [ ] Task 11: Full build and manual validation passed

---

## NOTES

### Implementation Order Recommendation

Do Tasks 1-2 first (type + renderer) so you can visually test as you go. Then work through lesson data files one module at a time (Tasks 3-9), adding both overviews AND image blocks in the same pass per file. Source/create images (Task 10) in parallel with or just before the data tasks.

### Scope Management

The building course is the priority. The design course gets overviews in this phase but images can be deferred — the YouTube videos cover software UI better than screenshots would.

### Overview Block Design Decision

The overview block is intentionally a new block type (not just a styled `list` or `tip`) because:
1. It has distinct semantics — "what you'll learn" vs general content
2. It always appears first — the renderer can enforce position or styling based on type
3. It needs unique styling (green, icon, header) that differs from existing callouts
4. Future: could be collapsed/expanded, or extracted for module-level summaries

### Image Path Decision: `public/` vs `src/assets/`

Using `public/images/lessons/` rather than `src/assets/images/lessons/` because:
1. Lesson images are content, not UI assets — they don't need Vite hashing
2. Dozens of images imported via `src/assets/` would bloat the JS module graph
3. `public/` files are served as-is, which is simpler for a large volume of static content
4. The `<img>` tag in `LessonRenderer` already uses `src` as a direct URL path

### Confidence Score: 8/10

High confidence because:
- The type system and renderer already support images (just unused)
- Overview block follows existing callout patterns exactly
- Data file structure is clear and repeatable
- Main risk is volume of content work (40 lessons × overviews, 20+ images to source/create)
