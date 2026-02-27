# Feature: Write Building Course Placeholder Lessons

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils types and models. Import from the right files etc.

## Feature Description

Write full educational content for the 20 placeholder lessons in the "Building with Bamboo & Ecocrete" course (modules 1–5). Each placeholder currently contains a 4-block stub (TODO paragraph, heading, topic list, placeholder warning). These must be replaced with rich, multi-section lessons matching the depth, structure, and tone of completed lessons in modules 3 and 6.

This is the single largest content gap preventing the Building course from launching alongside the already-complete Design course.

## User Story

As a builder, contractor, or DIY enthusiast visiting BioBuilds
I want to access comprehensive lessons on bamboo construction and ricecrete building techniques
So that I can learn to build sustainable structures using Philippine materials

## Problem Statement

The Building course has 34 total lessons but only 14 contain real content (41% complete). The 20 placeholder lessons across modules 1–5 each contain just 4 blocks (a TODO paragraph, a heading, a topic list, and a placeholder warning). Users who navigate to these lessons see an obviously unfinished page, undermining the credibility of BioBuilds' educational offering. Module 5 (Foundations & Hybrid Systems) is 0% complete — every lesson is a stub.

## Solution Statement

Write substantial, accurate, educational content for all 20 placeholder lessons following the established patterns and content depth of completed lessons. Each lesson should contain 10–25 content blocks (500–1,200 words), use multiple content types (paragraphs, headings, lists, tips, warnings, steps), and cover the topics outlined in each placeholder's TODO text. No YouTube video IDs are needed (those can be added in a future pass).

## Feature Metadata

**Feature Type**: New Capability (content authoring)
**Estimated Complexity**: High (20 lessons × ~800 words average = ~16,000 words of technical content)
**Primary Systems Affected**: `src/data/lessons/building/module-{1,2,3,4,5}.ts`
**Dependencies**: None — all infrastructure, types, and rendering are already in place

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

**Type definitions:**

- `src/types/course.ts` (lines 17–30) — `LessonContent` type with 8 block types: `paragraph`, `heading`, `list`, `tip`, `warning`, `step`, `youtube`, `image`
- `src/types/course.ts` (lines 32–36) — `Lesson` type: `{ id, title, duration, content: LessonContent[] }`

**Renderer (what actually renders each block):**

- `src/components/LessonRenderer.tsx` (full file) — Renders all 8 content types. Key: `youtube` blocks with `TODO_` prefix or empty string show a placeholder UI. `image` blocks render `<img>` with lazy loading.

**Completed lessons (PATTERN REFERENCE — read these first):**

- `src/data/lessons/building/module-3.ts` — **Best reference.** Contains 5 real lessons (b-lesson-1 through b-lesson-5) with deep content (14–30 blocks each). Lessons 3–5 are in the `placeholderLessons` array but are fully written — only b-lesson-6 is a true placeholder. Study the content structure, paragraph length, heading hierarchy, and use of tips/warnings/steps.
- `src/data/lessons/building/module-6.ts` — 4 fully complete case study lessons. Shorter format (~8 blocks) focused on video + key takeaways + tips. Good reference for the "Module Project" lessons.

**Files to edit (placeholder lessons):**

- `src/data/lessons/building/module-1.ts` — Edit `placeholderLessons` array: replace b-lesson-3, b-lesson-4, b-lesson-5, b-lesson-6 content
- `src/data/lessons/building/module-2.ts` — Edit `placeholderLessons` array: replace b-lesson-2, b-lesson-3, b-lesson-4, b-lesson-5, b-lesson-6 content
- `src/data/lessons/building/module-4.ts` — Edit `placeholderLessons` array: replace b-lesson-3, b-lesson-4, b-lesson-5, b-lesson-6 content
- `src/data/lessons/building/module-5.ts` — Edit the `buildingModule5Lessons` export: replace ALL 6 lessons (b-lesson-1 through b-lesson-6)

**Course metadata (module titles and topics for context):**

- `src/data/courses.ts` (full file) — Module descriptions, topics arrays, difficulty levels, and durations. Use these to ensure lesson content aligns with module-level descriptions.

**Domain reference:**

- `.claude/reference/Bamboo-Construction-Manual-for-Single-Story-Housing.pdf` — Construction reference material for technical accuracy on bamboo building techniques

### New Files to Create

None — all edits are to existing files.

### Patterns to Follow

**Lesson Content Structure** (observed from completed lessons):

```typescript
{
  id: "b-lesson-X",
  title: "Lesson Title Here",
  duration: "X min",
  content: [
    // 1. Opening paragraph — contextual setup
    { type: "paragraph", text: "In this lesson, we'll explore..." },
    
    // 2. Optional YouTube embed (skip for now — add in future pass)
    // { type: "youtube", videoId: "abc123", title: "Video title" },
    
    // 3. H2 sections — 3-7 topical sections
    { type: "heading", text: "Section Title", level: 2 },
    { type: "paragraph", text: "Explanatory content..." },
    { type: "list", items: ["Point 1", "Point 2", "Point 3"] },
    
    // 4. Tips — educational insights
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

- Lesson IDs: `b-lesson-{N}` where N is 1-indexed within the module
- Duration format: `"X min"` — estimate based on content length (10–20 min typical)
- Content is technical but approachable — "professional but not academic" per PRD tone

**Content Tone (from PRD):**

- Professional but approachable — not academic or overly technical
- Confident — this is real knowledge, not theory
- Philippine-contextualized — reference local species (kawayan tinik, giant bamboo), local conditions (typhoons, tropical heat), Philippine building codes
- Practical — lead with actionable knowledge, not history

---

## IMPLEMENTATION PLAN

### Phase 1: Module 3 Completion (1 placeholder)

Easiest win — Module 3 is 83% complete. Only b-lesson-6 "Module Project: Plan a Ricecrete Wall" needs writing. Use the existing deep ricecrete content in b-lesson-2 through b-lesson-5 as context.

### Phase 2: Module 1 Completion (4 placeholders)

Write species selection, treatment, grading, and module project lessons. These are foundational bamboo knowledge topics — reference the Bamboo Construction Manual PDF for technical accuracy.

### Phase 3: Module 4 Completion (4 placeholders)

Write formwork construction, reinforcement, casting sequence, and module project lessons. These build on the real lessons already in Module 4 (formwork principles + wall openings).

### Phase 4: Module 2 Completion (5 placeholders)

Write joinery, load paths, roof framing, construction walkthrough, and pavilion planning lessons. The most technically dense module.

### Phase 5: Module 5 (6 placeholders — entire module)

Write all 6 lessons from scratch covering foundations, connections, hybrid systems, floors, utilities, and the module project. The most significant authoring effort.

### Phase 6: Validation

Type-check, build, and verify all lessons render correctly.

---

## STEP-BY-STEP TASKS

IMPORTANT: Execute every task in order, top to bottom. Each task is atomic and independently testable.

---

### Task 1: UPDATE `src/data/lessons/building/module-3.ts` — Write b-lesson-6

**IMPLEMENT**: Replace the placeholder b-lesson-6 "Module Project: Plan a Ricecrete Wall" with full content.

**CONTENT SCOPE** (from placeholder TODO):
- Plan a 2.4 m × 1.2 m ricecrete wall section
- Include: formwork requirements, mix calculation for volume, curing plan, success criteria
- Deliverables: wall drawing with dimensions, mix recipe, casting schedule, cost estimate

**TARGET**: ~12 content blocks, ~500 words. Use `heading`, `paragraph`, `list`, `step`, `tip` types.

**PATTERN**: Mirror Module 6 case study lessons — project brief + deliverables + practical steps.

**GOTCHA**: The lesson object is in the `placeholderLessons` array. Replace ONLY the `content` array for the b-lesson-6 entry. Keep the `id`, `title`, and `duration` keys (update duration if needed).

**VALIDATE**: `pnpm build`

---

### Task 2: UPDATE `src/data/lessons/building/module-1.ts` — Write b-lesson-3

**IMPLEMENT**: Replace placeholder b-lesson-3 "Bamboo Species Selection for Builders"

**CONTENT SCOPE** (from placeholder):
- Dendrocalamus asper (Giant Bamboo) — thick-walled, excellent for posts and beams
- Bambusa blumeana (Kawayan Tinik) — strong, thorny, widely available in PH
- Guadua angustifolia — gold standard for structural bamboo (South American)
- Bambusa vulgaris (Kawayan Kiling) — common but less structural

**TARGET**: ~18 content blocks, ~800 words. Use `heading(2)` per species, `paragraph` descriptions, `list` for properties, `tip` for selection advice, `warning` for species to avoid.

**VALIDATE**: `pnpm build`

---

### Task 3: UPDATE `src/data/lessons/building/module-1.ts` — Write b-lesson-4

**IMPLEMENT**: Replace placeholder b-lesson-4 "Bamboo Treatment and Preservation"

**CONTENT SCOPE**:
- Borax-boric acid solution soak — most effective and accessible
- Vertical soak diffusion (VSD) — treating freshly harvested green bamboo
- Smoke treatment — traditional, moderate protection
- Lime washing — surface treatment for pest deterrence

**TARGET**: ~20 content blocks, ~900 words. Include `step` blocks for the borax-boric acid process. Use `warning` for safety precautions. Use `tip` for practical field advice.

**VALIDATE**: `pnpm build`

---

### Task 4: UPDATE `src/data/lessons/building/module-1.ts` — Write b-lesson-5

**IMPLEMENT**: Replace placeholder b-lesson-5 "Bamboo Grading and Quality Control"

**CONTENT SCOPE**:
- Age: 3–5 years, assessed by culm sheath scars and color
- Moisture content: below 12% for treated, dried bamboo
- Visual defects: cracks, insect damage, fungal staining, splitting
- Straightness: maximum bow deviation per meter
- Wall thickness: minimum requirements for structural members

**TARGET**: ~16 content blocks, ~700 words. Include `list` blocks for grading criteria, `tip` for field testing, `warning` for rejection criteria.

**VALIDATE**: `pnpm build`

---

### Task 5: UPDATE `src/data/lessons/building/module-1.ts` — Write b-lesson-6

**IMPLEMENT**: Replace placeholder b-lesson-6 "Module Project: Evaluate and Source Bamboo"

**CONTENT SCOPE**:
- Identify at least 2 local sources within 50 km
- Photograph and document available species
- Grade 5 sample culms using module criteria
- Estimate cost per linear meter for structural-grade
- Create sourcing plan for a 3×3 m pavilion

**TARGET**: ~12 content blocks, ~500 words. Project brief format with deliverables list and practical steps.

**VALIDATE**: `pnpm build`

---

### Task 6: UPDATE `src/data/lessons/building/module-4.ts` — Write b-lesson-3

**IMPLEMENT**: Replace placeholder b-lesson-3 "Building Formwork Panels"

**CONTENT SCOPE**:
- Plywood selection: marine-grade 12mm for durability and reuse
- Panel dimensions: matching lift height and wall bay width
- Stiffener framing: 50×50 mm timber at 300 mm centres
- Tie rod spacing and sizing for 250 mm wall thickness
- Release agent application
- Panel storage and maintenance for reuse

**TARGET**: ~20 content blocks, ~900 words. Use `step` blocks for assembly sequence, `tip` for material selection, `warning` for common mistakes.

**VALIDATE**: `pnpm build`

---

### Task 7: UPDATE `src/data/lessons/building/module-4.ts` — Write b-lesson-4

**IMPLEMENT**: Replace placeholder b-lesson-4 "Reinforcement in Ricecrete Walls"

**CONTENT SCOPE**:
- When reinforcement is needed: corners, around openings, tall walls
- Bamboo strip reinforcement: preparing and placing split bamboo laths
- Mesh reinforcement: galvanized wire mesh placement
- Connection to bamboo frame
- Lintel reinforcement over doors and windows

**TARGET**: ~18 content blocks, ~800 words. Use `heading(2)` per reinforcement type, `list` for when/where needed, `step` for installation process.

**VALIDATE**: `pnpm build`

---

### Task 8: UPDATE `src/data/lessons/building/module-4.ts` — Write b-lesson-5

**IMPLEMENT**: Replace placeholder b-lesson-5 "Cast-in-Place Construction Sequence"

**CONTENT SCOPE**:
- Day-by-day construction sequence for casting ricecrete walls
- Formwork installation, mixing, packing in 100 mm layers
- Strip timing, second lift, repeat to full height
- 4–6 weeks curing before lime render

**TARGET**: ~20 content blocks, ~900 words. Heavy use of `step` blocks for the day-by-day sequence. Use `tip` for efficiency advice, `warning` for timing/curing critical notes.

**VALIDATE**: `pnpm build`

---

### Task 9: UPDATE `src/data/lessons/building/module-4.ts` — Write b-lesson-6

**IMPLEMENT**: Replace placeholder b-lesson-6 "Module Project: Build a Sample Wall Panel"

**CONTENT SCOPE**:
- Build/design simple test formwork for 600×600×250 mm panel
- Calculate mix quantities
- Document mixing and packing process
- Assess cured panel after 7 days
- Lessons learned report

**TARGET**: ~12 content blocks, ~500 words. Project brief format.

**VALIDATE**: `pnpm build`

---

### Task 10: UPDATE `src/data/lessons/building/module-2.ts` — Write b-lesson-2

**IMPLEMENT**: Replace placeholder b-lesson-2 "Bamboo Joinery Techniques"

**CONTENT SCOPE**:
- Fish-mouth joint: cutting technique, tool requirements, fitting process
- Lashed joints: rattan/rope wrapping patterns, tension and figure-8 lashing
- Through-bolt connections: drilling, mortar filling, washer placement
- Steel ring connectors: fabrication, sizing, installation

**TARGET**: ~22 content blocks, ~1,000 words. Use `heading(2)` per joint type, `step` blocks for cutting/assembly processes, `tip` for tool recommendations, `warning` for structural integrity.

**VALIDATE**: `pnpm build`

---

### Task 11: UPDATE `src/data/lessons/building/module-2.ts` — Write b-lesson-3

**IMPLEMENT**: Replace placeholder b-lesson-3 "Load Paths in Bamboo Frames"

**CONTENT SCOPE**:
- Gravity: roof → purlins → rafters → beams → columns → foundations
- Wind: cladding → frame → bracing → foundations
- Earthquake: mass × acceleration → lateral bracing → foundations
- Bracing patterns: cross-bracing, K-bracing, shear walls
- Common failure modes: connection failure, column buckling, foundation uplift

**TARGET**: ~18 content blocks, ~800 words. Conceptual lesson — use `paragraph` for explanations, `list` for load path sequences, `warning` for failure modes, `tip` for design rules of thumb.

**VALIDATE**: `pnpm build`

---

### Task 12: UPDATE `src/data/lessons/building/module-2.ts` — Write b-lesson-4

**IMPLEMENT**: Replace placeholder b-lesson-4 "Roof Framing for Bamboo Structures"

**CONTENT SCOPE**:
- Gable roof framing: ridge beam, rafters, wall plate, purlins
- Hip roof framing: hip rafters, jack rafters, valley detailing
- Roof pitch for Philippine typhoon zones (30–35°)
- Eave overhang sizing for rain protection (600–1200 mm)
- Tie-down connections for wind uplift resistance
- Roof covering attachment to bamboo purlins

**TARGET**: ~22 content blocks, ~1,000 words. Use `heading(2)` per roof type, `list` for component inventories, `step` for assembly sequence, `warning` for typhoon-specific requirements.

**VALIDATE**: `pnpm build`

---

### Task 13: UPDATE `src/data/lessons/building/module-2.ts` — Write b-lesson-5

**IMPLEMENT**: Replace placeholder b-lesson-5 "Building a Bamboo Post-and-Beam Frame"

**CONTENT SCOPE**:
- Site clearing and foundation layout
- Concrete plinth pouring and curing
- Post erection and temporary bracing
- Beam installation and permanent connection
- Diagonal bracing installation
- Roof framing and covering
- Quality checkpoints at each stage

**TARGET**: ~22 content blocks, ~900 words. Construction walkthrough — heavy use of `step` blocks for the sequential process. Use `tip` for efficiency, `warning` for safety.

**VALIDATE**: `pnpm build`

---

### Task 14: UPDATE `src/data/lessons/building/module-2.ts` — Write b-lesson-6

**IMPLEMENT**: Replace placeholder b-lesson-6 "Module Project: Plan a Bamboo Pavilion Build"

**CONTENT SCOPE**:
- Complete material list with quantities and local sourcing plan
- Construction sequence and timeline (week-by-week)
- Tool and equipment checklist
- Labor plan (number of workers, skills needed)
- Safety plan covering working at height and tool use
- Cost estimate in Philippine pesos

**TARGET**: ~14 content blocks, ~600 words. Project brief format similar to other module projects.

**VALIDATE**: `pnpm build`

---

### Task 15: UPDATE `src/data/lessons/building/module-5.ts` — Write b-lesson-1

**IMPLEMENT**: Replace placeholder b-lesson-1 "Foundation Systems for Bamboo Buildings"

**CONTENT SCOPE**:
- Concrete pad footings: individual pads at each post location
- Strip foundations: continuous concrete strip under wall lines
- Rubble trench foundations: stone-filled trench for drainage/load spreading
- Slab-on-grade: full concrete slab (used with ricecrete infill walls)
- Post plinths: raised concrete columns to keep bamboo above ground

**TARGET**: ~20 content blocks, ~900 words. Use `heading(2)` per foundation type, `list` for use cases and dimensions, `tip` for Philippine soil conditions, `warning` for moisture/termite protection.

**VALIDATE**: `pnpm build`

---

### Task 16: UPDATE `src/data/lessons/building/module-5.ts` — Write b-lesson-2

**IMPLEMENT**: Replace placeholder b-lesson-2 "Bamboo-to-Concrete Connections"

**CONTENT SCOPE**:
- Steel pipe sleeve: galvanized pipe cast into concrete, bamboo inserted with mortar
- Anchor bolt system: J-bolts cast into concrete, bolt through bamboo base
- Direct embedment: bamboo into wet concrete (NOT recommended — explain why)
- Raised plinth with cap plate: best practice for moisture separation

**TARGET**: ~18 content blocks, ~800 words. Use `heading(2)` per connection type, `step` for installation, `warning` for the direct embedment anti-pattern, `tip` for best practice.

**VALIDATE**: `pnpm build`

---

### Task 17: UPDATE `src/data/lessons/building/module-5.ts` — Write b-lesson-3

**IMPLEMENT**: Replace placeholder b-lesson-3 "Hybrid Bamboo-Ricecrete Wall Systems"

**CONTENT SCOPE**:
- Frame-infill interaction: ricecrete adds shear stiffness to frame
- Expansion gaps: allowing for differential movement
- Connection detailing: bamboo lath ties between frame and infill
- Thermal bridging: bamboo posts penetrating insulating ricecrete wall
- Weatherproofing the frame-infill junction

**TARGET**: ~18 content blocks, ~800 words. Use `heading(2)` per topic, `list` for design principles, `tip` for detailing, `warning` for common failures.

**VALIDATE**: `pnpm build`

---

### Task 18: UPDATE `src/data/lessons/building/module-5.ts` — Write b-lesson-4

**IMPLEMENT**: Replace placeholder b-lesson-4 "Floor Systems and Slabs"

**CONTENT SCOPE**:
- Compacted earth with lime stabilization — lowest cost
- Concrete slab-on-grade with moisture barrier
- Raised bamboo floor for flood-prone areas
- Ricecrete screed over concrete — insulating floor finish

**TARGET**: ~16 content blocks, ~700 words. Use `heading(2)` per floor type, `list` for advantages/disadvantages, `tip` for Philippine climate considerations.

**VALIDATE**: `pnpm build`

---

### Task 19: UPDATE `src/data/lessons/building/module-5.ts` — Write b-lesson-5

**IMPLEMENT**: Replace placeholder b-lesson-5 "Utilities and Services Integration"

**CONTENT SCOPE**:
- Electrical conduit placement: embedding PVC conduit during ricecrete casting
- Plumbing routes: external vs embedded, access panel placement
- Outlet and switch positioning: planning before casting
- Rainwater harvesting: bamboo gutter systems and storage
- Ventilation: designing air movement in ricecrete walls

**TARGET**: ~18 content blocks, ~800 words. Use `heading(2)` per service type, `step` for conduit installation sequence, `warning` for planning-before-casting critical notes.

**VALIDATE**: `pnpm build`

---

### Task 20: UPDATE `src/data/lessons/building/module-5.ts` — Write b-lesson-6

**IMPLEMENT**: Replace placeholder b-lesson-6 "Module Project: Design a Hybrid Foundation"

**CONTENT SCOPE**:
- Foundation plan: footing locations, sizes, and depths
- Plinth design: height, diameter, reinforcement, bamboo connection detail
- Materials list: concrete volume, rebar, pipe sleeves, moisture barrier
- Construction sequence and timeline
- Cost estimate in Philippine pesos

**TARGET**: ~12 content blocks, ~500 words. Project brief format.

**VALIDATE**: `pnpm build`

---

### Task 21: Final validation

- **VALIDATE**: `pnpm build` — must complete with zero errors
- **VALIDATE**: `pnpm lint` — must pass with zero errors
- **VALIDATE**: Manually verify that no placeholder warnings remain in any building lesson by searching for "This lesson is a placeholder"

---

## TESTING STRATEGY

### Unit Tests

No formal unit test framework is configured for this project. Validation is via TypeScript type-checking and build.

### Integration Tests

None — static content, validated by build process.

### Edge Cases

- Ensure every `LessonContent` object has the correct `type` field matching one of the 8 valid types
- Ensure `heading` blocks include `level: 2` or `level: 3` (not omitted)
- Ensure `list` blocks have non-empty `items` arrays
- Ensure no `videoId` fields accidentally contain `TODO_` prefix text
- Ensure lesson duration strings follow the `"X min"` format

---

## VALIDATION COMMANDS

### Level 1: Syntax & Type Checking

```bash
pnpm build
```

This runs `tsc -b && vite build` — catches all TypeScript errors and produces production bundle.

### Level 2: Linting

```bash
pnpm lint
```

### Level 3: Content Verification

```bash
# Verify no placeholder warnings remain
grep -r "This lesson is a placeholder" src/data/lessons/building/
# Should return zero results

# Verify no TODO paragraphs remain  
grep -r "TODO:" src/data/lessons/building/
# Should return zero results
```

### Level 4: Manual Validation

1. Run `pnpm dev` and navigate to `/learn/building`
2. Click into each module (1–5) and verify all lessons load
3. Verify each lesson renders with multiple sections, not a 4-block stub
4. Check that no yellow "placeholder" warning banners appear in any lesson
5. Verify the lesson page scrolls through substantial content

---

## ACCEPTANCE CRITERIA

- [ ] All 20 placeholder lessons replaced with substantive educational content
- [ ] Each lesson contains 10–25 content blocks (no 4-block stubs)
- [ ] Each lesson uses at least 3 different content types (paragraph, heading, list, tip, etc.)
- [ ] Content is technically accurate for bamboo construction and ricecrete techniques
- [ ] Content is contextualized for the Philippines (local species, typhoon conditions, peso costs)
- [ ] Tone matches PRD: professional, confident, approachable, not academic
- [ ] `pnpm build` passes with zero errors
- [ ] `pnpm lint` passes with zero errors
- [ ] No "TODO:" text remains in any building lesson file
- [ ] No "This lesson is a placeholder" text remains in any building lesson file
- [ ] All lesson durations are reasonable estimates (10–20 min range)
- [ ] Module project lessons (b-lesson-6 in each module) include deliverables lists

---

## COMPLETION CHECKLIST

- [ ] All 20 tasks completed in order (Tasks 1–20)
- [ ] Each task validation passed (`pnpm build`)
- [ ] Final validation commands all pass (Task 21)
- [ ] Manual testing confirms all lessons render correctly
- [ ] All acceptance criteria met
- [ ] Code reviewed for consistency and quality

---

## NOTES

### Content Accuracy

- The Bamboo Construction Manual PDF (`.claude/reference/Bamboo-Construction-Manual-for-Single-Story-Housing.pdf`) is available for reference on bamboo construction techniques
- Philippine bamboo species mentioned should be accurate: Bambusa blumeana (Kawayan Tinik), Dendrocalamus asper (Giant Bamboo), Bambusa vulgaris (Kawayan Kiling)
- Ricecrete content should be consistent with the existing lessons in Module 3 (b-lesson-2 through b-lesson-5 are the most detailed reference)
- Philippine building context: reference NSCP (National Structural Code of the Philippines), typhoon zones, tropical climate

### Execution Strategy

- Process one module at a time (not one lesson at a time) to maintain topical consistency
- Within each module file, replace ALL placeholder content in a single edit to minimize file operations
- Module 3 first (only 1 placeholder) as a warmup, then Module 1, 4, 2, and finally Module 5

### Technical Constraints

- Each lesson's `content` array must conform to `LessonContent[]` type
- Do not add `youtube` blocks without valid video IDs — omit video embeds entirely for now
- Do not add `image` blocks — no lesson images exist yet (Phase 4.5)
- Keep using the same lesson IDs (b-lesson-1 through b-lesson-6) — do not change IDs

### Confidence Score: 8/10

High confidence because:
- All infrastructure is in place (types, renderer, routing)
- Patterns are clearly established in completed lessons
- Content scope is well-defined by placeholder TODO text
- The main risk is content accuracy/depth (domain knowledge), not technical implementation

The -2 is because:
- Technical construction content requires domain accuracy
- 20 lessons is a large volume — maintaining consistent quality across all is challenging
