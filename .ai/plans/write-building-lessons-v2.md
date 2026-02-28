# Feature: Write Building Course Lessons (All 20 Placeholders)

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Write full educational content for all 20 placeholder lessons in the "Building with Bamboo & Ecocrete" course (modules 1–5). Each placeholder currently contains a 4-block stub: a TODO paragraph, a heading, a topic list, and a "This lesson is a placeholder" warning. These must be replaced with rich, multi-section lessons matching the depth, structure, and tone of the 14 completed lessons already in modules 2–3 and 6.

This is the **single largest content gap** preventing the Building course from being presentable. Users who visit placeholder lessons see "TODO:" text and placeholder warnings — directly undermining credibility.

## User Story

As a builder, contractor, or DIY enthusiast visiting BioBuilds  
I want comprehensive lessons on bamboo construction and ricecrete building techniques  
So that I can learn to build sustainable structures using Philippine materials

## Problem Statement

The Building course has 34 total lessons but only 14 contain real content (41% complete). The 20 remaining placeholder lessons across modules 1–5 each contain just 4 stub content blocks. Module 5 (Foundations & Hybrid Systems) is 0% complete — every lesson is a stub.

**Exact placeholder inventory (verified by searching for `"This lesson is a placeholder"`):**

| Module | File | Existing Real Lessons | Placeholder Lessons | IDs |
|---|---|---|---|---|
| M1: Bamboo as Material | `building/module-1.ts` | 2 (b-lesson-1, b-lesson-2) | **4** (b-lesson-3 through b-lesson-6) | b-lesson-3,4,5,6 |
| M2: Structural Systems | `building/module-2.ts` | 1 (b-lesson-1) | **5** (b-lesson-2 through b-lesson-6) | b-lesson-2,3,4,5,6 |
| M3: Ricecrete & Ecocrete | `building/module-3.ts` | 5 (b-lesson-1 through b-lesson-5) | **1** (b-lesson-6) | b-lesson-6 |
| M4: Formwork & Walls | `building/module-4.ts` | 2 (b-lesson-1, b-lesson-2) | **4** (b-lesson-3 through b-lesson-6) | b-lesson-3,4,5,6 |
| M5: Foundations & Hybrid | `building/module-5.ts` | 0 | **6** (b-lesson-1 through b-lesson-6) | b-lesson-1,2,3,4,5,6 |
| **Total** | | **10** | **20** | |

## Solution Statement

Write substantive, accurate, educational content for all 20 placeholder lessons following the established patterns and content depth of completed lessons. Each lesson should contain 10–25 content blocks (500–1,200 words), use multiple content types (paragraphs, headings, lists, tips, warnings, steps), and cover the topics outlined in each placeholder's TODO text. No YouTube video IDs are needed (those can be added in a future pass).

## Feature Metadata

**Feature Type**: New Capability (content authoring)  
**Estimated Complexity**: High (20 lessons × ~800 words average = ~16,000 words of technical content)  
**Primary Systems Affected**: `src/data/lessons/building/module-{1,2,3,4,5}.ts`  
**Dependencies**: None — all infrastructure, types, and rendering are already in place

---

## CONTEXT REFERENCES

### Relevant Codebase Files — IMPORTANT: YOU MUST READ THESE FILES BEFORE IMPLEMENTING!

**Type definitions:**

- `src/types/course.ts` (lines 17–30) — `LessonContent` type with 8 block types: `paragraph`, `heading`, `list`, `tip`, `warning`, `step`, `youtube`, `image`
- `src/types/course.ts` (lines 32–36) — `Lesson` type: `{ id, title, duration, content: LessonContent[] }`

**Renderer (what renders each block — understand what markup actually produces):**

- `src/components/LessonRenderer.tsx` (full file, 150 lines) — Renders all 8 content types. Key: `youtube` blocks with `TODO_` prefix show a placeholder UI. `image` blocks render `<img>` with lazy loading.

**BEST REFERENCES — Completed building lessons (read these FIRST to match depth and tone):**

- `src/data/lessons/building/module-3.ts` (lines 1–666) — **Primary reference.** Contains 5 fully written lessons (b-lesson-1 through b-lesson-5) plus 1 placeholder (b-lesson-6). Lessons average 20+ content blocks, 800+ words. Study the structure: opening paragraph → topical H2 sections → detailed lists → tips/warnings → closing insight.
- `src/data/lessons/building/module-2.ts` (lines 7–76) — b-lesson-1 "Bamboo Structural Systems Deep Dive". Good reference for technical bamboo content with Philippine context.
- `src/data/lessons/building/module-6.ts` (lines 1–79) — 4 complete lessons including case studies and the "What to Do Next" lesson. Good reference for module project format.

**Files to edit (containing placeholders):**

- `src/data/lessons/building/module-1.ts` (137 lines) — Replace `placeholderLessons` array entries for b-lesson-3, b-lesson-4, b-lesson-5, b-lesson-6
- `src/data/lessons/building/module-2.ts` (237 lines) — Replace `placeholderLessons` array entries for b-lesson-2, b-lesson-3, b-lesson-4, b-lesson-5, b-lesson-6
- `src/data/lessons/building/module-3.ts` (666 lines) — Replace content for b-lesson-6 only (in `placeholderLessons` array)
- `src/data/lessons/building/module-4.ts` (142 lines) — Replace `placeholderLessons` array entries for b-lesson-3, b-lesson-4, b-lesson-5, b-lesson-6
- `src/data/lessons/building/module-5.ts` (186 lines) — Rewrite ALL 6 lesson entries in the `buildingModule5Lessons` export

**Course metadata (module titles/topics for context):**

- `src/data/courses.ts` (lines 40–155) — Module descriptions, topic arrays, difficulty levels, durations. Ensure lesson content aligns with module-level descriptions.

**Domain reference:**

- `.claude/reference/Bamboo-Construction-Manual-for-Single-Story-Housing.pdf` — Construction reference material for technical accuracy on bamboo building techniques

### New Files to Create

None — all edits are to existing files.

### Patterns to Follow

**Lesson Content Structure** (observed from completed lessons in module-3.ts):

```typescript
{
  id: "b-lesson-X",
  title: "Lesson Title Here",
  duration: "X min",
  content: [
    // 1. Opening paragraph — contextual setup, "why this matters"
    { type: "paragraph", text: "In this lesson, we'll explore..." },
    
    // 2. Optional YouTube embed — SKIP for now (no videoIds to add)
    
    // 3. H2 sections — 3-7 topical sections, each with:
    { type: "heading", text: "Section Title", level: 2 },
    { type: "paragraph", text: "Explanatory content..." },
    { type: "list", items: ["Point 1", "Point 2", "Point 3"] },
    
    // 4. Tips — educational insights, practical advice
    { type: "tip", text: "Pro tip or practical advice..." },
    
    // 5. Warnings — critical safety/quality notes
    { type: "warning", text: "Important caution about..." },
    
    // 6. Steps — procedural sequences
    { type: "step", text: "Step 1: Do this specific thing..." },
    { type: "step", text: "Step 2: Then do this..." },
    
    // 7. Closing — forward-looking paragraph or tip
    { type: "paragraph", text: "With these skills, you're ready to..." },
  ],
}
```

**Content Depth Targets:**

| Lesson Type | Blocks | Words | Content Types |
|---|---|---|---|
| Knowledge lesson | 14–25 | 600–1,200 | paragraph, heading(2,3), list, tip, warning |
| Procedural lesson | 15–25 | 600–1,000 | paragraph, heading(2), list, step, tip, warning |
| Module project | 10–15 | 400–700 | paragraph, heading(2), list, tip, step |

**Naming Conventions:**

- Lesson IDs: `b-lesson-{N}` where N is 1-indexed within the module — **DO NOT CHANGE existing IDs**
- Duration format: `"X min"` — estimate based on content length (10–20 min for knowledge, 20–45 min for projects)
- `heading` blocks MUST include `level: 2` or `level: 3` — never omit
- `list` blocks MUST have non-empty `items` arrays

**Content Tone (from PRD §6):**

- Professional but approachable — not academic or overly technical
- Confident — this is real knowledge, not theory
- Philippine-contextualized — reference local species (kawayan tinik, giant bamboo), local conditions (typhoons, tropical heat), Philippine building codes (NSCP)
- Practical — lead with actionable knowledge, not history
- Sustainable without being preachy — lead with practical benefits (cost, speed, comfort)

**CRITICAL CONSTRAINTS:**

- Do NOT add `youtube` blocks — no valid video IDs to use. Video embeds will be added in a future pass.
- Do NOT add `image` blocks — no lesson images exist yet (Phase 4.5).
- Do NOT change `id` or `title` fields on any lesson — only replace `content` arrays and optionally update `duration`.
- Do NOT introduce any new imports or exports — file structure stays the same.

---

## IMPLEMENTATION PLAN

### Execution Order

Process modules in order of least → most effort to build momentum:

1. **Module 3** — 1 placeholder (b-lesson-6). Fastest win, gets confidence.
2. **Module 1** — 4 placeholders (b-lesson 3–6). Foundational bamboo knowledge.
3. **Module 4** — 4 placeholders (b-lesson 3–6). Builds on M3 ricecrete content.
4. **Module 2** — 5 placeholders (b-lesson 2–6). Most technically dense bamboo content.
5. **Module 5** — 6 placeholders (all). Entirely new, most authoring effort.

### Per-Task Approach

For each placeholder lesson:
1. Read the TODO text and topic list in the existing placeholder to understand scope
2. Read the module description and topics in `courses.ts` for context
3. Reference completed lessons in module-3.ts for depth/tone calibration
4. Write content that covers all topics listed in the placeholder
5. Ensure at least 3 different content block types are used
6. Target the word/block counts in the depth table above

---

## STEP-BY-STEP TASKS

IMPORTANT: Execute every task in order, top to bottom. Each task is atomic and independently testable. Run `pnpm build` after each module (not after each individual lesson) to validate.

---

### Task 1: UPDATE `src/data/lessons/building/module-3.ts` — Write b-lesson-6

**IMPLEMENT**: Replace the placeholder content array for b-lesson-6 "Module Project: Plan a Ricecrete Wall"

**CONTENT SCOPE** (from placeholder TODO):
- Plan a complete ricecrete wall build: material sourcing, mixing, casting, finishing
- Material quantity table: rice husks (bags), lime (bags), water (liters)
- Supplier list and pricing guidance
- Mix batch schedule
- Formwork panel inventory and reuse plan
- Casting schedule: lifts per day, curing intervals
- Quality checkpoint checklist

**TARGET**: ~12 content blocks, ~500 words. Project brief format. Use `paragraph`, `heading(2)`, `list`, `step`, `tip`.

**GOTCHA**: The lesson is in the `placeholderLessons` array near line 630. Replace ONLY the `content` array for the b-lesson-6 entry. Keep `id`, `title`, `duration` (adjust duration if needed).

**VALIDATE**: `pnpm build` after completing all Task 1

---

### Task 2: UPDATE `src/data/lessons/building/module-1.ts` — Write b-lesson-3

**IMPLEMENT**: Replace placeholder content for b-lesson-3 "Bamboo Species Selection for Builders"

**CONTENT SCOPE**:
- **Dendrocalamus asper** (Giant Bamboo) — thick-walled, excellent for posts and beams, widely cultivated in Philippines
- **Bambusa blumeana** (Kawayan Tinik) — strong, thorny, widely available in PH, most common structural species
- **Guadua angustifolia** — gold standard for structural bamboo (South American origin, limited PH availability)
- **Bambusa vulgaris** (Kawayan Kiling) — common but less structural, suitable for secondary members
- Species to avoid, species to prefer for different applications
- How to identify species in the field
- Availability and cost in the Philippine market

**TARGET**: ~18 content blocks, ~800 words. Use `heading(2)` per species, `paragraph` for descriptions, `list` for properties/uses, `tip` for selection advice, `warning` for species to avoid.

---

### Task 3: UPDATE `src/data/lessons/building/module-1.ts` — Write b-lesson-4

**IMPLEMENT**: Replace placeholder content for b-lesson-4 "Bamboo Treatment and Preservation"

**CONTENT SCOPE**:
- Why treatment is essential (untreated bamboo lasts 1–3 years; treated lasts 15–25+ years)
- **Borax-boric acid solution soak** — most effective and accessible method, detailed process
- **Vertical soak diffusion (VSD)** — treating freshly harvested green bamboo
- **Smoke treatment** — traditional method, moderate protection
- **Lime washing** — surface treatment for pest deterrence
- Safety precautions (borax handling, eye/skin protection)
- Drying after treatment

**TARGET**: ~20 content blocks, ~900 words. Use `step` blocks for the borax-boric acid process. `warning` for safety. `tip` for practical field advice.

---

### Task 4: UPDATE `src/data/lessons/building/module-1.ts` — Write b-lesson-5

**IMPLEMENT**: Replace placeholder content for b-lesson-5 "Bamboo Grading and Quality Control"

**CONTENT SCOPE**:
- Age assessment: 3–5 years optimal, culm sheath scars, color changes
- Moisture content: target below 12% for treated/dried bamboo
- Visual defect grading: cracks, insect damage, fungal staining, splitting
- Straightness: maximum bow deviation per meter
- Wall thickness: minimum requirements for structural members
- Acceptance/rejection criteria for building bamboo
- Field testing techniques

**TARGET**: ~16 content blocks, ~700 words. Use `list` for grading criteria, `tip` for field testing, `warning` for rejection criteria.

---

### Task 5: UPDATE `src/data/lessons/building/module-1.ts` — Write b-lesson-6

**IMPLEMENT**: Replace placeholder content for b-lesson-6 "Module Project: Evaluate and Source Bamboo"

**CONTENT SCOPE**:
- Identify at least 2 local bamboo sources within 50 km
- Photograph and document available species
- Grade 5 sample culms using criteria from this module
- Estimate cost per linear meter for structural-grade bamboo
- Create sourcing plan for a 3×3 m pavilion

**TARGET**: ~12 content blocks, ~500 words. Project brief format with deliverables list and practical steps.

**VALIDATE**: `pnpm build` after completing Tasks 2–5 (all Module 1 lessons)

---

### Task 6: UPDATE `src/data/lessons/building/module-4.ts` — Write b-lesson-3

**IMPLEMENT**: Replace placeholder content for b-lesson-3 "Building Formwork Panels"

**CONTENT SCOPE**:
- Plywood selection: marine-grade 12 mm for durability and reuse
- Panel dimensions: matching lift height and wall bay width
- Stiffener framing: 50×50 mm timber at 300 mm centres
- Tie rod spacing and sizing for 250 mm wall thickness
- Release agent application for clean stripping
- Panel storage and maintenance for reuse
- Assembly sequence from cut plywood to ready-to-use panel

**TARGET**: ~20 content blocks, ~900 words. Use `step` blocks for assembly sequence, `tip` for material selection, `warning` for common mistakes.

---

### Task 7: UPDATE `src/data/lessons/building/module-4.ts` — Write b-lesson-4

**IMPLEMENT**: Replace placeholder content for b-lesson-4 "Reinforcement in Ricecrete Walls"

**CONTENT SCOPE**:
- When reinforcement is needed: corners, around openings, tall walls (>2.4 m)
- Bamboo strip reinforcement: preparing and placing split bamboo laths
- Mesh reinforcement: galvanized wire mesh placement
- Connection to bamboo frame: tying ricecrete wall to structural posts
- Lintel reinforcement over door and window openings
- Reinforcement placement during casting sequence

**TARGET**: ~18 content blocks, ~800 words. Use `heading(2)` per reinforcement type, `list` for when/where needed, `step` for installation process.

---

### Task 8: UPDATE `src/data/lessons/building/module-4.ts` — Write b-lesson-5

**IMPLEMENT**: Replace placeholder content for b-lesson-5 "Cast-in-Place Construction Sequence"

**CONTENT SCOPE**:
- Day-by-day construction sequence for a full ricecrete wall
- Day 0: Install formwork, ties for first lift
- Day 0: Mix ricecrete, test consistency, pack in 100 mm layers
- Day 1: Strip first lift, inspect, install formwork for second lift
- Continue until full wall height (typically 8–12 lifts)
- 4–6 weeks curing before lime render
- Common mistakes and how to avoid them

**TARGET**: ~20 content blocks, ~900 words. Heavy use of `step` blocks. `tip` for efficiency, `warning` for timing/curing critical notes.

---

### Task 9: UPDATE `src/data/lessons/building/module-4.ts` — Write b-lesson-6

**IMPLEMENT**: Replace placeholder content for b-lesson-6 "Module Project: Build a Sample Wall Panel"

**CONTENT SCOPE**:
- Design/build simple test formwork for 600×600×250 mm panel
- Calculate mix quantities for the test panel
- Document mixing and packing process
- Assess cured panel after 7 days: surface quality, hardness, edges
- Lessons learned report

**TARGET**: ~12 content blocks, ~500 words. Project brief format.

**VALIDATE**: `pnpm build` after completing Tasks 6–9 (all Module 4 lessons)

---

### Task 10: UPDATE `src/data/lessons/building/module-2.ts` — Write b-lesson-2

**IMPLEMENT**: Replace placeholder content for b-lesson-2 "Bamboo Joinery Techniques"

**CONTENT SCOPE**:
- **Fish-mouth joint**: cutting technique, tools (angle grinder, chisel), fitting/adjustment
- **Lashed joints**: rattan and rope wrapping patterns, tension and figure-8 lashing, when to use
- **Through-bolt connections**: drilling through bamboo, mortar filling, washer placement
- **Steel ring connectors**: fabrication, sizing, installation
- Which joint for which situation (beam-to-column, purlin-to-rafter, bracing)

**TARGET**: ~22 content blocks, ~1,000 words. Use `heading(2)` per joint type, `step` blocks for assembly, `tip` for tool recommendations, `warning` for structural integrity.

---

### Task 11: UPDATE `src/data/lessons/building/module-2.ts` — Write b-lesson-3

**IMPLEMENT**: Replace placeholder content for b-lesson-3 "Load Paths in Bamboo Frames"

**CONTENT SCOPE**:
- Gravity load paths: roof → purlins → rafters → beams → columns → foundations
- Lateral load paths (wind): cladding → frame → bracing → foundations
- Earthquake load paths: mass × acceleration → lateral bracing → foundations
- Bracing patterns: cross-bracing, K-bracing, shear walls (ricecrete infill)
- Common failure modes: connection failure, column buckling, foundation uplift
- Designing for Philippine typhoons (dominant lateral load case)

**TARGET**: ~18 content blocks, ~800 words. Conceptual lesson — `paragraph` for explanations, `list` for load path sequences, `warning` for failure modes, `tip` for design rules of thumb.

---

### Task 12: UPDATE `src/data/lessons/building/module-2.ts` — Write b-lesson-4

**IMPLEMENT**: Replace placeholder content for b-lesson-4 "Roof Framing for Bamboo Structures"

**CONTENT SCOPE**:
- Gable roof framing: ridge beam, rafters, wall plate, purlins
- Hip roof framing: hip rafters, jack rafters, valley detailing
- Roof pitch for Philippine typhoon zones (30–35°)
- Eave overhang sizing for rain protection (600–1200 mm)
- Tie-down connections for wind uplift resistance
- Roof covering attachment to bamboo purlins (CGI, thatch, nipa)

**TARGET**: ~22 content blocks, ~1,000 words. Use `heading(2)` per roof type, `list` for component inventories, `step` for assembly sequence, `warning` for typhoon-specific requirements.

---

### Task 13: UPDATE `src/data/lessons/building/module-2.ts` — Write b-lesson-5

**IMPLEMENT**: Replace placeholder content for b-lesson-5 "Building a Bamboo Post-and-Beam Frame"

**CONTENT SCOPE**:
- Complete construction walkthrough from site prep to roof
- Site clearing and foundation layout
- Concrete plinth pouring and curing
- Post erection and temporary bracing
- Beam installation and permanent connections
- Diagonal bracing installation
- Roof framing and covering
- Quality checkpoints at each stage

**TARGET**: ~22 content blocks, ~900 words. Heavy use of `step` blocks for sequential construction. `tip` for efficiency, `warning` for safety.

---

### Task 14: UPDATE `src/data/lessons/building/module-2.ts` — Write b-lesson-6

**IMPLEMENT**: Replace placeholder content for b-lesson-6 "Module Project: Plan a Bamboo Pavilion Build"

**CONTENT SCOPE**:
- Plan a 4×6 m bamboo pavilion from a builder's perspective
- Complete material list with quantities and local sourcing plan
- Construction sequence and timeline (week-by-week)
- Tool and equipment checklist
- Labor plan (number of workers, skills needed)
- Safety plan and cost estimate (Philippine pesos)

**TARGET**: ~14 content blocks, ~600 words. Project brief format.

**VALIDATE**: `pnpm build` after completing Tasks 10–14 (all Module 2 lessons)

---

### Task 15: UPDATE `src/data/lessons/building/module-5.ts` — Write b-lesson-1

**IMPLEMENT**: Replace placeholder content for b-lesson-1 "Foundation Systems for Bamboo Buildings"

**CONTENT SCOPE**:
- **Concrete pad footings**: individual pads at each post location, sizing calculation
- **Strip foundations**: continuous concrete strip under wall lines
- **Rubble trench foundations**: stone-filled trench for drainage and load spreading
- **Slab-on-grade**: full concrete slab with ricecrete infill walls
- **Post plinths**: raised concrete columns keeping bamboo above ground
- Philippine soil conditions and their effect on foundation choice
- Foundation sizing based on bamboo post loads

**TARGET**: ~20 content blocks, ~900 words. Use `heading(2)` per foundation type, `list` for use cases and dimensions, `tip` for Philippine soil conditions, `warning` for moisture/termite protection.

---

### Task 16: UPDATE `src/data/lessons/building/module-5.ts` — Write b-lesson-2

**IMPLEMENT**: Replace placeholder content for b-lesson-2 "Bamboo-to-Concrete Connections"

**CONTENT SCOPE**:
- **Steel pipe sleeve**: galvanized pipe cast into concrete, bamboo inserted with mortar fill
- **Anchor bolt system**: J-bolts cast into concrete, bolt through mortar-filled bamboo base
- **Direct embedment**: bamboo set into wet concrete — explain why NOT to do this (moisture wicking)
- **Raised plinth with cap plate**: best practice for moisture separation
- Choosing the right connection method for your project

**TARGET**: ~18 content blocks, ~800 words. Use `heading(2)` per method, `step` for installation, `warning` for direct embedment anti-pattern, `tip` for best practice.

---

### Task 17: UPDATE `src/data/lessons/building/module-5.ts` — Write b-lesson-3

**IMPLEMENT**: Replace placeholder content for b-lesson-3 "Hybrid Bamboo-Ricecrete Wall Systems"

**CONTENT SCOPE**:
- How bamboo frames and ricecrete infill work as a complete wall system
- Frame-infill interaction: ricecrete adds shear stiffness
- Expansion gaps: allowing differential movement between materials
- Connection detailing: bamboo lath ties between frame and infill
- Thermal bridging: bamboo posts penetrating the insulating wall
- Weatherproofing the frame-infill junction

**TARGET**: ~18 content blocks, ~800 words. Use `heading(2)` per topic, `list` for design principles, `tip` for detailing, `warning` for common failures.

---

### Task 18: UPDATE `src/data/lessons/building/module-5.ts` — Write b-lesson-4

**IMPLEMENT**: Replace placeholder content for b-lesson-4 "Floor Systems and Slabs"

**CONTENT SCOPE**:
- **Compacted earth** with lime stabilization — lowest cost, good for dry climates
- **Concrete slab-on-grade** — standard approach with moisture barrier
- **Raised bamboo floor** — elevated on posts, good for flood-prone areas
- **Ricecrete screed** over concrete — insulating floor finish
- Choosing the right floor for Philippine conditions (flooding, termites, heat)

**TARGET**: ~16 content blocks, ~700 words. Use `heading(2)` per floor type, `list` for advantages/disadvantages, `tip` for Philippine climate considerations.

---

### Task 19: UPDATE `src/data/lessons/building/module-5.ts` — Write b-lesson-5

**IMPLEMENT**: Replace placeholder content for b-lesson-5 "Utilities and Services Integration"

**CONTENT SCOPE**:
- **Electrical conduit**: embedding PVC conduit during ricecrete casting
- **Plumbing routes**: external vs embedded, access panel placement
- **Outlets and switches**: planning positions before casting (no chasing allowed)
- **Rainwater harvesting**: bamboo gutter systems and storage integration
- **Ventilation**: designing air movement in ricecrete wall buildings
- Planning utilities BEFORE you start casting — the critical sequencing requirement

**TARGET**: ~18 content blocks, ~800 words. Use `heading(2)` per service type, `step` for conduit installation, `warning` for planning-before-casting critical notes.

---

### Task 20: UPDATE `src/data/lessons/building/module-5.ts` — Write b-lesson-6

**IMPLEMENT**: Replace placeholder content for b-lesson-6 "Module Project: Design a Hybrid Foundation"

**CONTENT SCOPE**:
- Design a complete foundation system for a small bamboo-ricecrete building
- Foundation plan: footing locations, sizes, and depths
- Plinth design: height, diameter, reinforcement, bamboo connection detail
- Materials list: concrete volume, rebar, pipe sleeves, moisture barrier
- Construction sequence and timeline
- Cost estimate in Philippine pesos

**TARGET**: ~12 content blocks, ~500 words. Project brief format.

**VALIDATE**: `pnpm build` after completing Tasks 15–20 (all Module 5 lessons)

---

### Task 21: Final validation and cleanup

- **VALIDATE**: `pnpm build` — must complete with zero errors
- **VALIDATE**: `pnpm lint` — must pass with zero errors
- **VALIDATE**: Search for remaining placeholders:
  ```powershell
  Select-String -Path "src/data/lessons/building/*.ts" -Pattern '"This lesson is a placeholder'
  # Must return zero results
  
  Select-String -Path "src/data/lessons/building/*.ts" -Pattern '"TODO:'
  # Must return zero results
  ```
- **VALIDATE**: Run `pnpm dev` and manually check:
  - Navigate to `/learn/building`
  - Click into each of modules 1–5
  - Verify every lesson renders with substantial content (no 4-block stubs)
  - Verify no yellow placeholder warning banners appear

---

## TESTING STRATEGY

### Automated Validation

No formal test framework — validation is via TypeScript type-checking and production build.

### Manual Testing

After all 20 lessons are written:

1. `pnpm dev` → navigate to `/learn/building`
2. Open each module (1–5) and click into every lesson
3. Verify:
   - Each lesson has multiple H2 sections with real content
   - No "TODO:" text visible anywhere
   - No "placeholder" warning banners
   - Tips render as blue info boxes
   - Warnings render as amber warning boxes
   - Steps render as bordered cards
   - Content is readable and flows logically
4. Test in dark mode — verify tip/warning blocks have readable contrast

### Edge Cases

- Ensure every `LessonContent` object has the correct `type` field
- Ensure `heading` blocks always include `level: 2` or `level: 3`
- Ensure `list` blocks have non-empty `items` arrays
- Ensure no `videoId` fields are accidentally introduced
- Ensure lesson `duration` strings follow `"X min"` format

---

## VALIDATION COMMANDS

### Level 1: Type Checking + Build

```bash
pnpm build
```
Runs `tsc -b && vite build` — catches all TypeScript errors and produces production bundle.

### Level 2: Linting

```bash
pnpm lint
```

### Level 3: Content Verification (PowerShell)

```powershell
# Verify no placeholder warnings remain
Select-String -Path "src/data/lessons/building/*.ts" -Pattern '"This lesson is a placeholder'
# Should return zero results

# Verify no TODO paragraphs remain
Select-String -Path "src/data/lessons/building/*.ts" -Pattern '"TODO:'
# Should return zero results
```

### Level 4: Manual Validation

1. `pnpm dev` → open http://localhost:5173/learn/building
2. Click into each module (1–5), open every lesson
3. Verify substantial content renders (no stubs)
4. Toggle dark mode — confirm tip/warning block readability

---

## ACCEPTANCE CRITERIA

- [ ] All 20 placeholder lessons replaced with substantive educational content
- [ ] Each lesson contains 10–25 content blocks (not 4-block stubs)
- [ ] Each lesson uses at least 3 different content types (paragraph, heading, list, tip, etc.)
- [ ] Content is technically accurate for bamboo construction and ricecrete techniques
- [ ] Content is contextualized for the Philippines (local species, typhoon conditions, peso costs)
- [ ] Tone matches PRD: professional, confident, approachable, not academic
- [ ] `pnpm build` passes with zero errors
- [ ] `pnpm lint` passes with zero errors
- [ ] No "TODO:" text remains in any `src/data/lessons/building/*.ts` file
- [ ] No "This lesson is a placeholder" text remains in any building lesson file
- [ ] All lesson durations are reasonable estimates (10–20 min for knowledge, 20–45 min for projects)
- [ ] Module project lessons (b-lesson-6 in each module, b-lesson-6 in M5) include deliverables lists
- [ ] No `youtube` or `image` blocks introduced (save for future passes)

---

## COMPLETION CHECKLIST

- [ ] Task 1 complete (Module 3: 1 lesson)
- [ ] Tasks 2–5 complete (Module 1: 4 lessons)
- [ ] Tasks 6–9 complete (Module 4: 4 lessons)
- [ ] Tasks 10–14 complete (Module 2: 5 lessons)
- [ ] Tasks 15–20 complete (Module 5: 6 lessons)
- [ ] Task 21: all validation commands pass
- [ ] `pnpm build` — zero errors
- [ ] `pnpm lint` — zero errors
- [ ] No placeholder text remaining
- [ ] Manual smoke test on `pnpm dev`

---

## NOTES

### Content Accuracy Sources

- The Bamboo Construction Manual PDF (`.claude/reference/Bamboo-Construction-Manual-for-Single-Story-Housing.pdf`) is available for reference on bamboo building techniques, species, treatment, and structural systems
- Philippine bamboo species: Bambusa blumeana (Kawayan Tinik), Dendrocalamus asper (Giant Bamboo), Bambusa vulgaris (Kawayan Kiling) — all widely documented
- Ricecrete content must be consistent with the detailed lessons already written in Module 3 (b-lesson-1 through b-lesson-5). Those set the technical baseline — do not contradict them.
- Philippine context: reference NSCP (National Structural Code of the Philippines), typhoon wind zones, tropical humidity, Philippine peso costs

### Execution Strategy

- Process one module at a time for topical consistency
- Within each module, replace ALL placeholder content arrays in a single editing pass
- Start with Module 3 (1 placeholder) as warmup, then M1 (4), M4 (4), M2 (5), M5 (6)
- Run `pnpm build` after each module (not each lesson) to validate

### Technical Constraints

- Each lesson's `content` array must conform to `LessonContent[]` type from `src/types/course.ts`
- Do NOT add `youtube` blocks — no video IDs available
- Do NOT add `image` blocks — no images sourced yet
- Keep existing lesson IDs — changing them breaks course progress tracking
- File structure and exports remain unchanged — only `content` arrays are replaced

### What This Plan Does NOT Cover

- Writing design course lessons (those re-export from the shared legacy modules and are mostly complete)
- Adding YouTube video embeds (separate future task)
- Adding inline images (Phase 4.5, blocked on image sourcing)
- Updating the design course modules that reference legacy data

### Confidence Score: 8/10

High confidence because:
- All infrastructure is in place (types, renderer, routing) — zero code changes needed
- Content patterns are clearly established in 14 completed lessons
- Placeholder TODO text defines the scope for each lesson
- This is content authoring, not code engineering

The -2 is because:
- Technical bamboo/ricecrete content requires domain accuracy
- 20 lessons × ~800 words = ~16,000 words of sustained quality content
- Maintaining consistent depth and tone across all 20 is the main challenge
