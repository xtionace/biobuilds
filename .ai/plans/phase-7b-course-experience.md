# Feature: Phase 7B — Course Experience Overhaul

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Elevate the course selection, course landing, and module overview pages from utilitarian to visually engaging and polished. This includes redesigning CourseCard and CourseModuleCard components, enriching the course hero sections, and extracting a shared utility function.

## User Story

As a Philippine builder or aspiring designer visiting the courses section  
I want to see visually rich, engaging course pages that feel like a professional learning platform  
So that I'm motivated to enroll and complete the free courses

## Problem Statement

Course pages are functional but look like documentation — text-on-gradient heroes with no imagery, monotone card layouts, hardcoded badge colors that break in dark mode, and no visual hierarchy to guide the user through the learning journey.

## Solution Statement

Redesign the CourseCard and CourseModuleCard components with thumbnail placeholders, hover animations, and dark-mode-safe badge colors. Enhance the CourseSelectionPage, CoursePage, and ModuleOverviewPage with richer heroes, scroll animations, and better content structure. Extract the duplicated `getDifficulty()` utility.

## Feature Metadata

**Feature Type**: Enhancement (visual overhaul)  
**Estimated Complexity**: Medium  
**Primary Systems Affected**: CourseCard, CourseModuleCard, CourseSelectionPage, CoursePage, ModuleOverviewPage  
**Dependencies**: Phase 7A must be completed first (uses `AnimatedSection` component from `src/components/ui/animated-section.tsx`)

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

**Design System (READ FIRST):**
- `.ai/docs/design-principles.md` — Design checklist, especially sections on cards, visual hierarchy
- `.ai/docs/style-guide.md` — Brand tokens, badge colors, spacing

**Dependencies from Phase 7A (MUST EXIST):**
- `src/components/ui/animated-section.tsx` — Scroll animation wrapper (created in 7A Task A2)
- `src/hooks/useScrollAnimation.ts` — Intersection Observer hook (created in 7A Task A1)

**Components to Modify:**
- `src/components/CourseCard.tsx` (96 lines) — Course card with icon, title, description, badges, CTA button. Has hardcoded `levelColor` map: `bg-green-100 text-green-800`, `bg-amber-100 text-amber-800`, etc. Card is NOT fully clickable — only the CTA button links.
- `src/components/CourseModuleCard.tsx` (110 lines) — Module card with icon, title, topics list, badge, progress bar. Has duplicate `difficultyColor` map with same hardcoded colors. Progress bar is a simple `h-1.5` bar. Card is clickable via `onNavigate` prop.

**Pages to Modify:**
- `src/pages/CourseSelectionPage.tsx` (55 lines) — Dark hero gradient + dot pattern + 2-col CourseCard grid. Simple layout, no animations.
- `src/pages/CoursePage.tsx` (200 lines) — Course landing with dark hero, breadcrumb, module grid, cross-promo banner. Has inline `getDifficulty()` function. Supports Cebuano via LanguageProvider.
- `src/pages/ModuleOverviewPage.tsx` (271 lines) — Module header, breadcrumb, lesson list, prev/next module navigation. Has duplicate `getDifficulty()` function. Supports Cebuano.

**Types:**
- `src/types/course.ts` (67 lines) — `Course`, `Module`, `Lesson`, `LessonContent` types. Course has `slug`, `icon`, `modules`, `level`. Module has `difficulty`, `lessons`, `icon`.

**Data:**
- `src/data/courses.ts` — Course definitions. Two courses: "building" and "design". Used in both CourseSelectionPage and CoursePage.

**Utilities:**
- `src/lib/utils.ts` (6 lines) — Only has `cn()`. New utilities should go here.

**i18n:**
- `src/data/i18n/index.ts` — Translation function `t(key, lang)`. Used in CoursePage and ModuleOverviewPage.

### New Files to Create

None — only modifications to existing files.

### Relevant Documentation

- [Tailwind CSS Transitions](https://tailwindcss.com/docs/transition-property) — hover animations
- [SVG stroke-dasharray](https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/stroke-dasharray) — for circular progress ring

### Patterns to Follow

**Existing Card Click Pattern (from CourseModuleCard.tsx):**
```tsx
<Card
  className={cn("...", onNavigate && "cursor-pointer hover:border-primary/50")}
  onClick={onNavigate}
  role={onNavigate ? "button" : undefined}
  tabIndex={onNavigate ? 0 : undefined}
  onKeyDown={onNavigate ? (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      onNavigate()
    }
  } : undefined}
>
```

**Badge Color Pattern (current — needs fixing):**
```tsx
// BROKEN in dark mode:
const levelColor: Record<string, string> = {
  Beginner: "bg-green-100 text-green-800",
  // ...
}
// FIX: Use theme-aware approach
```

**Language-aware text pattern (from CoursePage.tsx):**
```tsx
const courseTitle = lang === "ceb" && course.title_ceb ? course.title_ceb : course.title
```

**Import Conventions:**
- Path alias: `@/` maps to `src/`
- Types: `import type { Course } from "@/types/course"`
- i18n: `import { t } from "@/data/i18n"`

---

## IMPLEMENTATION PLAN

### Phase 1: Shared Utility (Task B6)
Extract `getDifficulty()` to avoid duplication before modifying the pages.

### Phase 2: Component Redesign (Tasks B1, B2)
Redesign CourseCard and CourseModuleCard with visual enhancements.

### Phase 3: Page Enhancements (Tasks B3, B4, B5)
Enhance the three course-related pages.

---

## STEP-BY-STEP TASKS

> **IMPORTANT**: Execute every task in order, top to bottom.  
> All changes must maintain Cebuano language support for the Building course.

### Task B6: REFACTOR — Extract `getDifficulty()` utility to `src/lib/utils.ts`

- **IMPLEMENT**: The `getDifficulty()` function is duplicated in:
  - `src/pages/CoursePage.tsx` (line ~19-27)
  - `src/pages/ModuleOverviewPage.tsx` (line ~19-27)
  
  Extract to `src/lib/utils.ts`:
  ```typescript
  import { t } from "@/data/i18n"
  import type { CourseLanguage } from "@/types/course"

  export function getDifficulty(difficulty: string, lang: CourseLanguage): string {
    const map: Record<string, string> = {
      Beginner: t("beginner", lang),
      Intermediate: t("intermediate", lang),
      Advanced: t("advanced", lang),
      "All Levels": t("allLevels", lang),
    }
    return map[difficulty] ?? difficulty
  }
  ```
  
  Update both `CoursePage.tsx` and `ModuleOverviewPage.tsx` to import from `@/lib/utils`:
  ```typescript
  import { cn, getDifficulty } from "@/lib/utils"
  ```
  Remove the local `getDifficulty` function from both files.
- **GOTCHA**: `utils.ts` currently only imports `clsx` and `twMerge`. You'll need to add imports for `t` and `CourseLanguage` type. Make sure imports don't create circular dependencies — `@/data/i18n` and `@/types/course` should be safe to import from `utils.ts`.
- **VALIDATE**: `pnpm build` succeeds. Both `/learn/building` and `/learn/design` render correctly.

### Task B1: UPDATE `src/components/CourseCard.tsx` — Visual redesign

- **IMPLEMENT**:
  - **Add thumbnail placeholder** at the top of the card (before CardHeader):
    ```tsx
    <div className="flex aspect-[16/9] items-center justify-center rounded-t-xl bg-muted/60">
      <Icon className="size-12 text-muted-foreground/30" />
    </div>
    ```
    Note: The Card's default `rounded-xl` should clip this. If not, add `overflow-hidden` to the Card.
  
  - **Make entire card clickable**: Wrap the entire Card in a `<Link to={'/learn/${course.slug}'}'>` instead of just the CTA button. Keep the CTA button as visual affordance but make it non-interactive (or remove its Link wrapper since the whole card links).
    - Better approach: Add `onClick` and keyboard handlers to the Card itself (like CourseModuleCard does), navigate programmatically:
    ```tsx
    import { useNavigate } from "react-router-dom"
    // In component:
    const navigate = useNavigate()
    // On Card:
    <Card className="... cursor-pointer" onClick={() => navigate(`/learn/${course.slug}`)} role="button" tabIndex={0} onKeyDown={...}>
    ```
  
  - **Add hover animation**: `hover:-translate-y-1 hover:shadow-xl transition-all duration-300`
  
  - **Add top border accent**: `border-t-4 border-t-primary` (thin primary-colored top border)
  
  - **Fix dark-mode badge colors**: Replace hardcoded `levelColor` map:
    ```typescript
    const levelColor: Record<string, string> = {
      Beginner: "bg-primary/10 text-primary",
      Intermediate: "bg-primary/10 text-primary",
      Advanced: "bg-destructive/10 text-destructive",
      "All Levels": "bg-primary/10 text-primary",
    }
    ```
    Or simpler: just use `bg-primary/10 text-primary` for all levels since the badge text already says the level. The color distinction is unnecessary if the label is clear.

  - **Add overflow-hidden** to the Card so the thumbnail placeholder respects border radius.

- **GOTCHA**: CourseCard is used in `CourseSelectionPage.tsx` and potentially in `CourseCurriculum.tsx` (check). Adding `useNavigate()` requires it to be inside a Router — it always is since the page is a route component's child.
- **VALIDATE**: Dark mode badges readable, card click navigates to course, hover effect works, responsive layout still 1-col mobile → 2-col desktop.

### Task B2: UPDATE `src/components/CourseModuleCard.tsx` — Visual + progress ring

- **IMPLEMENT**:
  - **Add thumbnail gradient area** at top of card:
    ```tsx
    <div className="h-16 rounded-t-xl bg-gradient-to-br from-primary/5 to-primary/10" />
    ```
    Add `overflow-hidden` to Card.
  
  - **Replace progress bar with circular progress ring** using SVG:
    ```tsx
    function ProgressRing({ percentage }: { percentage: number }) {
      const size = 48
      const strokeWidth = 4
      const radius = (size - strokeWidth) / 2
      const circumference = 2 * Math.PI * radius
      const offset = circumference - (percentage / 100) * circumference
      
      return (
        <div className="relative flex size-12 items-center justify-center" role="progressbar" aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100}>
          <svg width={size} height={size} className="-rotate-90">
            <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="currentColor" strokeWidth={strokeWidth} className="text-muted" />
            <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" className="text-primary transition-all duration-500" />
          </svg>
          <span className="absolute text-xs font-semibold">{percentage}%</span>
        </div>
      )
    }
    ```
    Show this component instead of the linear progress bar when `completionPercentage > 0`.
  
  - **Fix badge colors**: Same approach as CourseCard — `bg-primary/10 text-primary` for all difficulty levels.
  
  - **Add hover animation**: `hover:-translate-y-0.5 hover:shadow-md transition-all duration-200`
  
  - **Add chevron affordance**: Add `<ChevronRight className="size-4 text-muted-foreground" />` at the right side of the CardHeader when `onNavigate` is provided, in the header row next to the module number.

- **IMPORTS**: `import { ChevronRight } from "lucide-react"` (add to existing imports)
- **GOTCHA**: The `ProgressRing` is a local component within the file. Don't extract to a separate file unless it's needed elsewhere.
- **VALIDATE**: Progress ring renders at 0% (hidden), 50%, 100%. Dark mode. Keyboard nav still works.

### Task B3: UPDATE `src/pages/CourseSelectionPage.tsx` — Richer hero + layout

- **IMPLEMENT**:
  - **Add course stats** below the hero subtitle:
    ```tsx
    <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-neutral-400">
      <span>2 courses</span>
      <span className="text-neutral-600">·</span>
      <span>12 modules</span>
      <span className="text-neutral-600">·</span>
      <span>65+ lessons</span>
      <span className="text-neutral-600">·</span>
      <span className="text-primary font-semibold">100% free</span>
    </div>
    ```
  
  - **Add animated scroll indicator** below hero text:
    ```tsx
    <div className="mt-8 animate-bounce">
      <ChevronDown className="mx-auto size-6 text-neutral-400" />
    </div>
    ```
    Import `ChevronDown` from lucide-react.
  
  - **Wrap course cards in AnimatedSection** with stagger:
    ```tsx
    {courses.map((course, i) => (
      <AnimatedSection key={course.id} delay={i * 150}>
        <CourseCard course={course} />
      </AnimatedSection>
    ))}
    ```
  
  - **Add "Why learn with us?" mini-section** below the cards:
    ```tsx
    <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3 text-center">
      <div className="flex flex-col items-center gap-2">
        <div className="flex size-12 items-center justify-center rounded-full bg-primary/10">
          <DollarSign className="size-6 text-primary" />
        </div>
        <h3 className="font-semibold">100% Free</h3>
        <p className="text-sm text-muted-foreground">No fees, no subscriptions, no paywalls.</p>
      </div>
      {/* ... Self-Paced, Philippine-Focused */}
    </div>
    ```
    Import `DollarSign, Timer, MapPin` (or similar) from lucide-react.

- **IMPORTS**: `import { ChevronDown, DollarSign, Clock, MapPin } from "lucide-react"`, `import { AnimatedSection } from "@/components/ui/animated-section"`
- **VALIDATE**: Full page screenshot at desktop (1440px) and mobile (375px). Stats display correctly. Bounce animation on chevron.

### Task B4: UPDATE `src/pages/CoursePage.tsx` — Richer course landing

- **IMPLEMENT**:
  - **Ensure `getDifficulty` is imported from utils** (should already be done from Task B6).
  
  - **Add "What you'll learn" section** between hero and module grid:
    ```tsx
    <Section>
      <AnimatedSection>
        <div className="mb-12 rounded-xl border bg-card p-6">
          <h2 className="mb-4 text-xl font-bold">{t("whatYoullLearn", lang)}</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {course.modules.slice(0, 4).map((mod) => {
              const modDesc = lang === "ceb" && mod.description_ceb ? mod.description_ceb : mod.description
              return (
                <div key={mod.id} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span className="text-sm text-muted-foreground">{modDesc}</span>
                </div>
              )
            })}
          </div>
        </div>
      </AnimatedSection>
    ```
    Import `Check` from lucide-react.
  
  - **Wrap module cards in AnimatedSection** with stagger:
    ```tsx
    {course.modules.map((mod, i) => (
      <AnimatedSection key={mod.id} delay={i * 100}>
        <CourseModuleCard ... />
      </AnimatedSection>
    ))}
    ```
  
  - **Enhance cross-promotion banner**: Replace the plain text with a card-like design:
    - Add the other course's icon
    - Use a `<Card>` with a horizontal layout
    - Style as a visual CTA rather than plain text
  
  - **Add estimated time in hero**: The hero already shows `~X hours`. Make it more prominent or add a "Start learning" CTA button.

- **IMPORTS**: `import { AnimatedSection } from "@/components/ui/animated-section"`, `import { Check } from "lucide-react"`
- **GOTCHA**: Both `/learn/building` and `/learn/design` must render. Test both after changes. The building course wraps in LanguageProvider.
- **VALIDATE**: Both course pages render, "What you'll learn" section shows module descriptions, animations trigger on scroll.

### Task B5: UPDATE `src/pages/ModuleOverviewPage.tsx` — Visual enhancement

- **IMPLEMENT**:
  - **Ensure `getDifficulty` is imported from utils** (should already be done from Task B6).
  
  - **Add module hero placeholder** at top (between breadcrumb and module header):
    ```tsx
    <div className="mb-8 flex aspect-[3/1] items-center justify-center rounded-xl bg-muted/60">
      <Icon className="size-16 text-muted-foreground/20" />
    </div>
    ```
  
  - **Enhance progress bar**: Show "X of Y complete" alongside:
    ```tsx
    {progress > 0 && (
      <div className="mb-10">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            {Math.round((progress / 100) * module.lessons.length)} {t("of", lang)} {module.lessons.length} {t("lessonsComplete", lang)}
          </span>
          <span className="font-medium">{progress}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
          <div className="h-full bg-primary transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>
    )}
    ```
  
  - **Wrap lesson cards in AnimatedSection** with stagger:
    ```tsx
    {module.lessons.map((lesson, index) => (
      <AnimatedSection key={lesson.id} delay={index * 75}>
        <Card ...>...</Card>
      </AnimatedSection>
    ))}
    ```
  
  - **Add description preview** to lesson cards if available (lesson titles are already shown):
    - Below the lesson title, show first sentence of lesson content (first paragraph block) as a 1-line preview in `text-xs text-muted-foreground truncate`
    - Get it from: `lesson.content.find(b => b.type === "paragraph")?.text?.slice(0, 100) + "..."`

- **IMPORTS**: `import { AnimatedSection } from "@/components/ui/animated-section"`
- **GOTCHA**: Lesson preview text needs to handle Cebuano — use `getText` pattern or inline: `lang === "ceb" && block.text_ceb ? block.text_ceb : block.text`
- **VALIDATE**: Check with 0% progress (no bar shown) and >0% progress (bar + text). Animations stagger on scroll.

---

## TESTING STRATEGY

### Visual Testing (Primary)
- Screenshots of `/learn`, `/learn/building`, `/learn/design`, `/learn/building/module/building-m1` at 1440px and 375px
- Light mode and dark mode for each
- Verify scroll animations on each page

### Functional Testing
- CourseCard click navigates to correct course
- CourseModuleCard click navigates to correct module
- Progress ring shows correct percentage
- Language switching works on building course pages
- "What you'll learn" section shows correct module descriptions
- Lesson card preview text shows correctly

### Regression Testing
- `pnpm build` succeeds
- `pnpm lint` passes
- No console errors
- Home page sections unaffected
- Lesson pages unaffected

---

## VALIDATION COMMANDS

### Level 1: Syntax & Style
```bash
pnpm lint
pnpm build
```

### Level 2: Type Checking
```bash
npx tsc --noEmit
```

### Level 3: Visual Validation
1. Start dev server: `pnpm dev`
2. Navigate to `/learn` — verify course cards with thumbnails
3. Navigate to `/learn/building` — verify module grid with animations
4. Navigate to `/learn/design` — verify it also works
5. Navigate to `/learn/building/module/building-m1` — verify lesson list with previews
6. Toggle dark mode on each page
7. Resize to 375px and check all pages

---

## ACCEPTANCE CRITERIA

- [ ] CourseCard has thumbnail placeholder and is fully clickable
- [ ] CourseCard has hover animation (-translate-y-1, shadow-xl)
- [ ] CourseCard badges use theme-aware colors (work in dark mode)
- [ ] CourseCard has top border accent
- [ ] CourseModuleCard has gradient header area
- [ ] CourseModuleCard has circular progress ring (SVG) instead of linear bar
- [ ] CourseModuleCard has proper ARIA attributes on progress ring
- [ ] CourseModuleCard badges use theme-aware colors
- [ ] CourseSelectionPage has course stats in hero
- [ ] CourseSelectionPage has scroll indicator
- [ ] CourseSelectionPage has "Why learn with us?" mini-section
- [ ] CoursePage has "What you'll learn" section
- [ ] CoursePage module cards have staggered animations
- [ ] ModuleOverviewPage has module hero placeholder
- [ ] ModuleOverviewPage progress bar shows "X of Y complete"
- [ ] ModuleOverviewPage lesson cards have staggered animations
- [ ] `getDifficulty()` extracted to `src/lib/utils.ts` (no duplication)
- [ ] Both `/learn/building` and `/learn/design` render correctly
- [ ] Cebuano language switching still works
- [ ] `pnpm build` succeeds with zero errors
- [ ] Dark mode works on all course pages

---

## COMPLETION CHECKLIST

- [ ] Task B6: getDifficulty extracted to utils
- [ ] Task B1: CourseCard redesigned
- [ ] Task B2: CourseModuleCard redesigned with progress ring
- [ ] Task B3: CourseSelectionPage enhanced
- [ ] Task B4: CoursePage enhanced
- [ ] Task B5: ModuleOverviewPage enhanced
- [ ] All validation commands pass
- [ ] Dark mode verified on all course pages
- [ ] Mobile responsive verified

---

## NOTES

### Design Decisions

1. **Progress ring over linear bar** — Circular visualizations are more engaging for module-level progress. The linear bar was only 1.5px tall and easy to miss.
2. **Theme-aware badge colors** — Using `bg-primary/10 text-primary` for all difficulty levels simplifies maintenance and works in both color modes. The text label (Beginner/Intermediate/Advanced) already communicates difficulty.
3. **Fully clickable cards** — Using `onClick` + keyboard handlers on Card (following existing CourseModuleCard pattern) rather than wrapping in `<Link>` to avoid nesting issues.
4. **"What you'll learn" from module descriptions** — Reusing existing data rather than adding new fields. Module descriptions are already good summaries.

### Risk Assessment

| Risk | Mitigation |
|------|------------|
| ProgressRing SVG math wrong | Test at 0%, 25%, 50%, 75%, 100% |
| Card click + internal links conflict | Card has single click handler; CTA button removed or made non-interactive |
| Cebuano support breaks | Test EN/CEB toggle after every change |

**Confidence Score: 9/10** — Straightforward component modifications with well-documented patterns.
