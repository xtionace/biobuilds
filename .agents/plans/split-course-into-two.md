# Feature: Split Course Into Two Separate Courses

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Split the current single course ("Learn to Design & Build with BioBuilds") into two independent courses:

1. **Course A: "Building with Bamboo & Ecocrete"** — Material science, structural systems, construction techniques. No software required. Appeals to builders, architects, and anyone buying eco blocks.
2. **Course B: "3D Design for Natural Building"** — SketchUp, Blender, FreeCAD workflows for modeling and documenting natural building designs. Assumes building knowledge from Course A or equivalent.

This restructuring doubles the addressable audience, creates cleaner learning objectives, enables independent pricing, and removes the awkward interleaving of material science with software tutorials.

## User Story

As a prospective learner visiting BioBuilds,
I want to choose between a construction knowledge course and a digital design course,
So that I can learn what's relevant to my goals without wading through unrelated material.

## Problem Statement

The current single course tries to teach two disciplines simultaneously across 6 modules and 42 lessons: building science/construction AND 3D CAD/visualization. This results in:
- Module 1 awkwardly mixing material science with SketchUp onboarding
- Builders who don't need CAD being forced through software tutorials
- Designers who already understand materials hitting redundant content
- Neither discipline getting deep enough treatment
- Case studies isolated in Module 6 instead of integrated throughout

## Solution Statement

Introduce a `Course` entity above the existing `Module` hierarchy. Each course has its own slug, metadata, and set of modules. The existing data model (`Module` → `Lesson` → `LessonContent[]`) stays intact — we just add a grouping layer. Routing gains a `/learn/:courseSlug` segment. The learn page becomes a course selection page. Progress tracking is scoped per course.

## Feature Metadata

**Feature Type**: Enhancement / Refactor
**Estimated Complexity**: High
**Primary Systems Affected**: Data model, routing, LearnPage, ModuleOverviewPage, LessonPage, course progress hook, Header navigation
**Dependencies**: None (no new external libraries needed)

---

## CONTEXT REFERENCES

### Relevant Codebase Files — IMPORTANT: YOU MUST READ THESE FILES BEFORE IMPLEMENTING!

- `src/types/course.ts` — Current type definitions for Module, Lesson, LessonContent, CourseProgress. This is the foundation we're extending.
- `src/data/course.ts` — Current module registry. Exports `modules: Module[]`, helper functions `getModuleById`, `getLessonById`, `getNextLesson`, `getPrevLesson`.
- `src/data/lessons/module-1.ts` through `module-6.ts` — All lesson content. Must understand current structure to plan content reassignment.
- `src/App.tsx` — Router configuration. Currently has `/learn`, `/learn/module/:moduleId`, `/learn/module/:moduleId/lesson/:lessonId`.
- `src/pages/LearnPage.tsx` — Course overview page showing all modules. Will become course selection or redirect.
- `src/pages/ModuleOverviewPage.tsx` — Shows lessons for a module. Needs `courseSlug` in its route context.
- `src/pages/LessonPage.tsx` — Renders lesson content. Needs `courseSlug` for breadcrumbs and navigation.
- `src/hooks/useCourseProgress.ts` — localStorage-based progress tracking. Keys need course scoping.
- `src/hooks/usePageTitle.ts` — Sets document title. May need course name in titles.
- `src/components/layout/Header.tsx` — Navigation. "Learn" link needs to route to course selection.
- `src/components/layout/Footer.tsx` — May have course links.
- `src/sections/CourseBanner.tsx` — Homepage banner referencing the course. CTA links need updating.
- `src/sections/ToolsOverview.tsx` — Homepage section referencing the course. CTA links need updating.
- `src/components/CourseModuleCard.tsx` — Card used on LearnPage to show each module.

### New Files to Create

- `src/types/course.ts` — UPDATE: Add `Course` type definition
- `src/data/courses.ts` — Course registry exporting both courses with helper functions
- `src/data/lessons/building/` — New lesson files for Course A modules
- `src/data/lessons/design/` — New lesson files for Course B modules (can reuse much of existing)
- `src/pages/CourseSelectionPage.tsx` — New page at `/learn` showing both courses
- `src/pages/CoursePage.tsx` — New page at `/learn/:courseSlug` showing modules for one course
- `src/components/CourseCard.tsx` — Card component for course selection page

### Relevant Documentation — YOU SHOULD READ THESE BEFORE IMPLEMENTING!

- [React Router v7 Docs — Nested Routes](https://reactrouter.com/en/main/start/concepts#nested-routes)
  - Specific section: Nested routing and layout routes
  - Why: We're adding a route nesting level
- [React Router v7 Docs — useParams](https://reactrouter.com/en/main/hooks/use-params)
  - Why: New `courseSlug` param needed throughout

### Patterns to Follow

**File Naming**: kebab-case for files, PascalCase for components (observed: `ModuleOverviewPage.tsx`, `LessonPage.tsx`)

**Data Export Pattern** (from `src/data/course.ts`):
```typescript
// Each module lesson file exports a named Lesson[] array
// course.ts collects them into Module[] with metadata
export const modules: Module[] = [...]
export function getModuleById(moduleId: string): Module | undefined
```

**Route Pattern** (from `src/App.tsx`):
```typescript
// Lazy loaded pages with React.lazy
const LearnPage = lazy(() => import("@/pages/LearnPage").then(m => ({ default: m.LearnPage })))
// Routes nested under Layout
<Route path="/learn" element={<LearnPage />} />
```

**Progress Hook Pattern** (from `src/hooks/useCourseProgress.ts`):
```typescript
// Uses localStorage with JSON serialization
// Stores completedLessons: string[]
```

**Component Pattern**: Functional components with TypeScript props, Tailwind classes, Lucide icons, named exports

---

## IMPLEMENTATION PLAN

### Phase 1: Data Model & Type Foundation

Extend the type system with a `Course` entity. This is non-breaking — existing types stay, we add above them.

**Tasks:**
- Add `Course` type to `src/types/course.ts`
- Create course data file with both course definitions
- Add helper functions scoped by course slug

### Phase 2: Content Restructuring

Reorganize the 6 existing modules into the two-course structure. This is primarily a data reorganization — lesson content files stay mostly intact, but modules may be split or renumbered.

**Current → New mapping:**

**Course A: "Building with Bamboo & Ecocrete"** (slug: `building`)
| New Module | Source | Content |
|-----------|--------|---------|
| A1: Bamboo as a Building Material | M1 L2-3 + expanded | Species, treatment, structural properties, grading, key design principles |
| A2: Bamboo Structural Systems | M2 L1 + expanded | Post-and-beam, trusses, joinery, connections, load paths |
| A3: Ricecrete / Ecocrete | M1 L4 + M3 L1 + expanded | Mix design, curing, casting, material properties |
| A4: Formwork & Wall Systems | M3 L2, L4 + expanded | Formwork design, wall openings, doors & windows, reinforcement |
| A5: Foundations & Hybrid Systems | New content | Bamboo+concrete foundations, bamboo+ecocrete combos |
| A6: Case Studies & Project Planning | M6 L1-3 + M6 L5 | Real builds, costs, sourcing, next steps |

**Course B: "3D Design for Natural Building"** (slug: `design`)
| New Module | Source | Content |
|-----------|--------|---------|
| B1: SketchUp Fundamentals | M1 L1, L5-10 | Why digital design, workflow, setup, tools, first model, 3D warehouse, project |
| B2: Modeling Bamboo Structures | M2 L2-7 | Component libraries, floor plans, roofs, connections, takeoffs, pavilion project |
| B3: Modeling Ecocrete Walls & Formwork | M3 L3, L5-6 | Formwork in SketchUp, material quantities, wall system project |
| B4: Visualization in Blender | M4 L1-7 (all) | Interface, import, materials, lighting, camera, Cycles, render project |
| B5: Technical Drawings in FreeCAD | M5 L1-7 (all) | Interface, import, floor plans, sections, dimensions, export, drawing set project |
| B6: Capstone: Full Design Package | M6 L4 + expanded | Complete design → render → drawings pipeline |

**NOTE TO IMPLEMENTER**: The content mapping above is approximate. The human must review and finalize which specific lessons go where before implementation begins. Create a content mapping review checklist as the first subtask.

**Tasks:**
- Create content mapping document for human review
- Create new lesson data files following existing pattern
- Reassign/duplicate lesson content to new modules
- Renumber module and lesson IDs

### Phase 3: Routing & Navigation

Add the `/learn/:courseSlug` route level. Update all course-related routes.

**New route structure:**
```
/learn                                          → CourseSelectionPage
/learn/:courseSlug                               → CoursePage (module list)
/learn/:courseSlug/module/:moduleId              → ModuleOverviewPage
/learn/:courseSlug/module/:moduleId/lesson/:lessonId → LessonPage
```

**Tasks:**
- Update `App.tsx` with new route structure
- Create `CourseSelectionPage`
- Create `CoursePage` (evolved from LearnPage)
- Update `ModuleOverviewPage` to be course-aware
- Update `LessonPage` to be course-aware
- Update `Header` navigation
- Update all internal links (CourseBanner, ToolsOverview, Footer, etc.)

### Phase 4: Progress Tracking

Scope progress tracking per course so completion in one course doesn't affect the other.

**Tasks:**
- Update `useCourseProgress` hook to accept `courseSlug` parameter
- Scope localStorage key: `biobuilds-progress-${courseSlug}`
- Add migration logic for existing progress data

### Phase 5: UI Polish & Course Selection

Build a compelling course selection experience.

**Tasks:**
- Design `CourseCard` component with course metadata, icon, module count, estimated duration
- Style `CourseSelectionPage` with responsive grid
- Add course-specific hero/header to `CoursePage`
- Update breadcrumbs throughout to include course name
- Add "Other Courses" cross-promotion on each course page

### Phase 6: Testing & Validation

**Tasks:**
- Verify all routes resolve correctly
- Test progress tracking isolation between courses
- Verify no broken links
- Test mobile responsiveness
- Verify SEO (page titles, meta)

---

## STEP-BY-STEP TASKS

IMPORTANT: Execute every task in order, top to bottom. Each task is atomic and independently testable.

---

### Task 1: UPDATE `src/types/course.ts` — Add Course type

- **IMPLEMENT**: Add a `Course` interface above the existing `Module` type:
  ```typescript
  export interface Course {
    id: string
    slug: string
    title: string
    subtitle: string
    description: string
    icon: LucideIcon
    modules: Module[]
    estimatedHours: number
    level: "Beginner" | "Intermediate" | "Advanced" | "All Levels"
    prerequisites: string[]
  }
  ```
- **PATTERN**: Follow existing type export pattern in `src/types/course.ts`
- **GOTCHA**: Don't break existing `Module` type — only add new interfaces
- **VALIDATE**: `npx tsc --noEmit`

---

### Task 2: CREATE Content Mapping Review Document

- **CREATE**: `.agents/plans/course-content-mapping.md`
- **IMPLEMENT**: Create a detailed table mapping showing:
  - Every existing lesson (Module 1-6, all 42 lessons) with its title
  - Proposed destination course and module
  - Confidence level (definite / needs-review / needs-new-content)
  - Notes on any content that needs splitting (e.g., Module 1 lessons that mix building + software)
- **GOTCHA**: This document must be reviewed by a human before proceeding to Task 3. Flag lessons that clearly belong to both courses (these need duplication or splitting).
- **VALIDATE**: Document exists and covers all 42 lessons

---

### Task 3: CREATE `src/data/courses.ts`

- **IMPLEMENT**: Define both courses with their module definitions, importing lesson content from reorganized lesson files
- **IMPLEMENT**: Export helper functions:
  ```typescript
  export const courses: Course[] = [buildingCourse, designCourse]
  export function getCourseBySlug(slug: string): Course | undefined
  export function getModuleInCourse(courseSlug: string, moduleId: string): Module | undefined
  export function getLessonInCourse(courseSlug: string, moduleId: string, lessonId: string): Lesson | undefined
  export function getNextLessonInCourse(courseSlug: string, moduleId: string, lessonId: string): {...} | null
  export function getPrevLessonInCourse(courseSlug: string, moduleId: string, lessonId: string): {...} | null
  export function getTotalLessonsInCourse(courseSlug: string): number
  ```
- **PATTERN**: Mirror `src/data/course.ts` helper function pattern
- **GOTCHA**: Module IDs must be unique across both courses. Use prefix: `b-` for building, `d-` for design (e.g., `b-module-1`, `d-module-1`). Lesson IDs similarly.
- **GOTCHA**: YouTube video IDs from existing lessons must be preserved and mapped to correct new lessons
- **VALIDATE**: `npx tsc --noEmit`

---

### Task 4: CREATE Reorganized Lesson Files

- **CREATE**: `src/data/lessons/building/` directory with module files (`module-1.ts` through `module-6.ts`)
- **CREATE**: `src/data/lessons/design/` directory with module files (`module-1.ts` through `module-6.ts`)
- **IMPLEMENT**: Move/copy lesson content from existing flat `src/data/lessons/module-*.ts` files into the appropriate course subdirectory
- **PATTERN**: Follow existing lesson file export pattern (e.g., `export const module1Lessons: Lesson[] = [...]`)
- **GOTCHA**: Lessons that exist in the current data and map cleanly to one course should be moved. Lessons that need splitting become two separate lessons — one with building content, one with software content.
- **GOTCHA**: Some modules in Course A (A2: Bamboo Structural Systems, A5: Foundations & Hybrid Systems) need significant NEW content that doesn't exist yet. Create placeholder lessons with clear TODO markers for these.
- **VALIDATE**: `npx tsc --noEmit`

---

### Task 5: CREATE `src/pages/CourseSelectionPage.tsx`

- **IMPLEMENT**: Page at `/learn` showing both courses as cards in a responsive grid
- **IMPLEMENT**: Each card shows: course title, subtitle, description, module count, estimated hours, level badge, prerequisites, CTA button linking to `/learn/{courseSlug}`
- **PATTERN**: Follow page component pattern from existing `src/pages/LearnPage.tsx`
- **PATTERN**: Use existing shadcn/ui Card, Badge, Button components
- **IMPORTS**: `courses` from `src/data/courses`, `Link` from `react-router-dom`, Lucide icons
- **GOTCHA**: Must call `usePageTitle("Learn — BioBuilds")`
- **VALIDATE**: `npx tsc --noEmit` and visual check in browser at `/learn`

---

### Task 6: CREATE `src/components/CourseCard.tsx`

- **IMPLEMENT**: Reusable card component for course display
- **PROPS**: `course: Course`
- **PATTERN**: Follow component patterns from `src/components/CourseModuleCard.tsx`
- **IMPLEMENT**: Should include:
  - Icon (from course data)
  - Title and subtitle
  - Description (truncated)
  - Stats row: modules count, estimated hours, level
  - Prerequisites list (if any)
  - CTA Link button
- **PATTERN**: Use existing Card component from `src/components/ui/card.tsx`
- **VALIDATE**: `npx tsc --noEmit`

---

### Task 7: REFACTOR `src/pages/LearnPage.tsx` → `src/pages/CoursePage.tsx`

- **IMPLEMENT**: Rename/refactor the existing LearnPage to become CoursePage
- **IMPLEMENT**: Accept `courseSlug` from `useParams()` instead of showing all modules
- **IMPLEMENT**: Look up course by slug using `getCourseBySlug(courseSlug)`
- **IMPLEMENT**: Show 404/redirect if course not found
- **IMPLEMENT**: Display only modules belonging to the selected course
- **IMPLEMENT**: Update breadcrumbs: Home → Learn → {Course Title}
- **IMPLEMENT**: Add "Browse Other Courses" link
- **PATTERN**: Follow existing LearnPage structure but filter by course
- **GOTCHA**: Update `usePageTitle` to include course name
- **VALIDATE**: `npx tsc --noEmit`

---

### Task 8: UPDATE `src/pages/ModuleOverviewPage.tsx`

- **IMPLEMENT**: Add `courseSlug` to `useParams()` destructuring
- **IMPLEMENT**: Look up module within course context using `getModuleInCourse(courseSlug, moduleId)`
- **IMPLEMENT**: Update all internal links to include `courseSlug`:
  - Back link: `/learn/${courseSlug}`
  - Lesson links: `/learn/${courseSlug}/module/${moduleId}/lesson/${lessonId}`
- **IMPLEMENT**: Update breadcrumbs: Home → Learn → {Course} → {Module}
- **GOTCHA**: Handle case where module exists but not in this course (redirect to 404)
- **VALIDATE**: `npx tsc --noEmit`

---

### Task 9: UPDATE `src/pages/LessonPage.tsx`

- **IMPLEMENT**: Add `courseSlug` to `useParams()` destructuring
- **IMPLEMENT**: Look up lesson within course context using `getLessonInCourse(courseSlug, moduleId, lessonId)`
- **IMPLEMENT**: Update all navigation links (prev/next lesson, back to module, back to course) to include `courseSlug`
- **IMPLEMENT**: Update breadcrumbs: Home → Learn → {Course} → {Module} → {Lesson}
- **GOTCHA**: Next/prev lesson navigation must stay within the same course — use `getNextLessonInCourse` / `getPrevLessonInCourse`
- **VALIDATE**: `npx tsc --noEmit`

---

### Task 10: UPDATE `src/App.tsx` — New Route Structure

- **IMPLEMENT**: Replace existing learn routes with:
  ```tsx
  <Route path="/learn" element={<CourseSelectionPage />} />
  <Route path="/learn/:courseSlug" element={<CoursePage />} />
  <Route path="/learn/:courseSlug/module/:moduleId" element={<ModuleOverviewPage />} />
  <Route path="/learn/:courseSlug/module/:moduleId/lesson/:lessonId" element={<LessonPage />} />
  ```
- **IMPLEMENT**: Add lazy imports for new pages (`CourseSelectionPage`, `CoursePage`)
- **IMPLEMENT**: Remove old `LearnPage` import if fully replaced
- **PATTERN**: Follow existing lazy loading pattern in App.tsx
- **GOTCHA**: Ensure `Suspense` wrapping still applies to new lazy components
- **VALIDATE**: `npx tsc --noEmit` and `pnpm dev` — navigate all route levels

---

### Task 11: UPDATE `src/hooks/useCourseProgress.ts`

- **IMPLEMENT**: Add `courseSlug` parameter to hook:
  ```typescript
  export function useCourseProgress(courseSlug: string) { ... }
  ```
- **IMPLEMENT**: Scope localStorage key: `biobuilds-progress-${courseSlug}`
- **IMPLEMENT**: Add migration function that checks for old key (`biobuilds-course-progress` or similar) and maps old lesson IDs to new course-scoped IDs
- **GOTCHA**: Must handle case where user has existing progress under old key scheme — don't lose their data
- **GOTCHA**: Migration should only run once (set a `biobuilds-progress-migrated` flag)
- **VALIDATE**: `npx tsc --noEmit` and manual localStorage inspection in DevTools

---

### Task 12: UPDATE `src/components/layout/Header.tsx`

- **IMPLEMENT**: Update "Learn" navigation link behavior:
  - Links to `/learn` (course selection page)
  - Optionally show both courses in mobile sheet menu
- **PATTERN**: Follow existing Header component patterns
- **GOTCHA**: Mobile sheet menu must also reflect new structure
- **VALIDATE**: Visual check — desktop and mobile navigation

---

### Task 13: UPDATE Homepage Sections & Footer

- **UPDATE** `src/sections/CourseBanner.tsx`: Update CTA links to point to `/learn` (course selection) or specific course
- **UPDATE** `src/sections/ToolsOverview.tsx`: Update CTA links
- **UPDATE** `src/components/layout/Footer.tsx`: Update any course links to new route structure
- **VALIDATE**: `grep -rn "/learn" src/sections/ src/components/layout/` confirms all links updated

---

### Task 14: CLEANUP Old Data Files

- **REFACTOR**: Update or remove old `src/data/course.ts` — either redirect exports to new `src/data/courses.ts` or remove entirely
- **REFACTOR**: Keep old `src/data/lessons/module-*.ts` as-is initially (they can serve as source-of-truth during transition), or move to an archive
- **IMPLEMENT**: Ensure no imports reference old module paths
- **VALIDATE**: `npx tsc --noEmit` and `grep -rn "from.*data/course\"" src/` shows no stale imports

---

### Task 15: SEO & Accessibility

- **UPDATE**: Page titles via `usePageTitle` for all new/updated pages
- **IMPLEMENT**: Ensure each page has appropriate heading hierarchy (h1 for page, h2 for sections)
- **GOTCHA**: Old URLs (`/learn/module/module-1`) will 404 — consider adding redirect routes in App.tsx that map old paths to new ones (e.g., `/learn/module/:moduleId` → try to find it in either course and redirect)
- **UPDATE**: `public/sitemap.xml` with new course URLs
- **VALIDATE**: Manual check of page titles, heading hierarchy

---

## TESTING STRATEGY

### Manual Testing Matrix

| Route | Expected Behavior |
|-------|------------------|
| `/learn` | Shows course selection with 2 cards |
| `/learn/building` | Shows Course A modules (6 modules) |
| `/learn/design` | Shows Course B modules (6 modules) |
| `/learn/building/module/b-module-1` | Shows M1 lessons for building course |
| `/learn/building/module/b-module-1/lesson/b-lesson-1` | Shows first lesson |
| `/learn/design/module/d-module-4` | Shows Blender module lessons |
| `/learn/nonexistent` | Shows 404 page |
| `/learn/building/module/d-module-1` | Shows 404 (design module on building course URL) |
| `/learn/module/module-1` (old URL) | Redirects or 404 gracefully |

### Edge Cases

- User has existing progress from single-course era → migration works
- User navigates directly to deep lesson URL → breadcrumbs correct
- Mobile navigation works for both courses
- Previous/Next lesson at module boundaries works correctly within course
- Last lesson of last module shows "Course Complete" not "Next Lesson"
- Cross-course links (e.g., "Take Course B" link on Course A completion) work

---

## VALIDATION COMMANDS

### Level 1: Syntax & Types
```bash
npx tsc --noEmit
```

### Level 2: Linting
```bash
pnpm lint
```

### Level 3: Build
```bash
pnpm build
```

### Level 4: Manual Validation
```bash
pnpm dev
# Then test all routes in the testing matrix above
```

### Level 5: Link Audit
```bash
# Check for any remaining references to old route structure
grep -rn "\/learn\/module\/" src/
# Should return 0 results or only redirect mappings

# Check for old data imports
grep -rn "from.*data\/course\"" src/
# Should be empty (all migrated to data/courses)
```

---

## ACCEPTANCE CRITERIA

- [ ] Two distinct courses visible at `/learn`
- [ ] Each course has 6 modules with appropriate lessons
- [ ] All 42 original lessons preserved (redistributed across courses, some may be duplicated/split)
- [ ] All YouTube video embeds preserved and working
- [ ] Route structure includes `courseSlug` at all course-related levels
- [ ] Progress tracking works independently per course
- [ ] Existing user progress migrated to new scheme
- [ ] Navigation (header, footer, breadcrumbs) reflects two-course structure
- [ ] All internal links updated — zero broken links
- [ ] Mobile responsive — course selection and all pages
- [ ] TypeScript compiles with zero errors
- [ ] Lint passes with zero errors
- [ ] Build succeeds
- [ ] Page titles include course name
- [ ] 404 handling works for invalid course slugs, module IDs, lesson IDs

---

## COMPLETION CHECKLIST

- [ ] All tasks completed in order (1-15)
- [ ] TypeScript compilation passes
- [ ] Lint passes
- [ ] Production build succeeds
- [ ] All routes tested manually
- [ ] Mobile tested
- [ ] Progress migration tested
- [ ] No broken links
- [ ] Content mapping reviewed by human (Task 2)
- [ ] All acceptance criteria met

---

## NOTES

### Critical Human Decision Points

1. **Task 2 — Content Mapping**: The exact assignment of existing 42 lessons to new courses MUST be reviewed by a domain expert. The mapping in Phase 2 is approximate. Some lessons (especially in Module 1 and Module 3) mix building knowledge with software tutorials and need to be **split** into separate building and design lessons.

2. **New Content Needed**: Course A Modules 2 and 5 (Bamboo Structural Systems, Foundations & Hybrid Systems) will likely need **new lesson content** that doesn't exist yet. Plan for this as a follow-up phase.

3. **URL Migration**: If this site has been indexed by search engines or shared on social media, the old URLs (`/learn/module/module-1/lesson/lesson-1`) will break. Consider implementing redirect routes in App.tsx that catch old paths and redirect to the appropriate course.

### Design Decisions

- **Module ID scheme**: Prefix with `b-` / `d-` (e.g., `b-module-1`, `d-module-1`) to make course affiliation obvious in code and URLs.
- **Course slugs**: Short slugs (`building`, `design`) for clean URLs. Full titles in page content.
- **Progress isolation**: Completely separate localStorage keys per course rather than one object with course sub-keys. Simpler to reason about and debug.
- **No shared modules**: Even if content overlaps, maintain separate copies. This allows each course to evolve independently without coupling.

### Dependency: Visual Assets Phase (PRD Phase 4.5)

The PRD includes a **Phase 4.5: Course Visual Assets** that should ideally be completed BEFORE this split. That phase adds inline images and diagrams to all 42 existing lessons — work that carries forward automatically into both courses after the split. If Phase 4.5 is done first, the split only needs to handle data restructuring, not content enrichment.

If the split is done first, images will need to be added to ~84+ lessons (42 × 2 courses, minus shared content) instead of 42. The `image` content block type and `LessonRenderer` already exist and are fully functional — zero lessons currently use them.

See PRD Phase 4.5 for the full visual assets plan.

### Future Considerations

- **Course bundling/pricing**: The data model supports adding `price`, `isFree`, `bundleId` fields later
- **Course prerequisites**: Course B could show a "Recommended: Complete Course A first" banner
- **Completion certificates**: Per-course completion tracking enables per-course certificates
- **Third course**: The architecture supports adding more courses trivially
