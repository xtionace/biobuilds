# Feature: Interactive Self-Paced Course at /learn

## Feature Description

Transform the current `/learn` marketing landing page into a working interactive course. Students can navigate modules and lessons, read structured educational content, mark lessons complete, and see their progress tracked in localStorage — all with no backend.

## User Story

As **a DIY builder interested in bamboo/ricecrete design**
I want to **take an actual lesson and learn something today**
So that **I can start designing my own sustainable building project**

---

## CONTEXT REFERENCES

### Existing Files to Read Before Implementing

- `src/App.tsx` — current routing, needs nested routes added
- `src/pages/LearnPage.tsx` — current course dashboard (keep sections, enhance curriculum)
- `src/sections/CourseCurriculum.tsx` — module grid (update to use data + show progress)
- `src/sections/CourseHero.tsx` — hero (add "Continue Learning" button)
- `src/components/CourseModuleCard.tsx` — module card (add progress bar + onClick)
- `src/components/Section.tsx` — section wrapper pattern
- `src/components/ui/card.tsx`, `badge.tsx`, `button.tsx`, `sheet.tsx`, `separator.tsx` — all in use

### New Files to Create

**Types:**
- `src/types/course.ts` — TypeScript interfaces for Module, Lesson, LessonContent, CourseProgress

**Hooks:**
- `src/hooks/useCourseProgress.ts` — localStorage read/write, isLessonComplete, getModuleProgress

**Data:**
- `src/data/lessons/module-1.ts` — 10 full lessons (real educational content)
- `src/data/lessons/module-2.ts` through `module-6.ts` — stub lessons (2 placeholder paragraphs each)
- `src/data/course.ts` — assembles all modules, exports helper functions: getModuleById, getLessonById, getNextLesson, getPrevLesson

**Components:**
- `src/components/LessonRenderer.tsx` — renders LessonContent[] blocks (paragraph, heading, list, tip, warning, step)

**Pages:**
- `src/pages/ModuleOverviewPage.tsx` — lesson list for one module with progress bar
- `src/pages/LessonPage.tsx` — lesson content + sidebar nav + prev/next + mark complete

---

## IMPLEMENTATION PLAN

### Stage 1 — Data Layer (no UI yet)

**Step 1: Create `src/types/course.ts`**

```typescript
import type { LucideIcon } from "lucide-react"

export interface LessonContent {
  type: "paragraph" | "heading" | "list" | "tip" | "warning" | "step"
  text?: string
  items?: string[]
  level?: 2 | 3 | 4
}

export interface Lesson {
  id: string        // "lesson-1"
  title: string
  duration: string  // "7 min"
  content: LessonContent[]
}

export interface Module {
  id: string        // "module-1"
  moduleNumber: number
  title: string
  description: string
  icon: LucideIcon
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "All Levels"
  duration: string
  topics: string[]
  lessons: Lesson[]
}

export interface CourseProgress {
  completedLessons: string[]  // ["module-1/lesson-1", "module-1/lesson-2"]
}
```

**Step 2: Create `src/hooks/useCourseProgress.ts`**

```typescript
import { useState, useEffect } from "react"
import type { CourseProgress } from "@/types/course"

const STORAGE_KEY = "biobuilds-course-progress"

export function useCourseProgress() {
  const [progress, setProgress] = useState<CourseProgress>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : { completedLessons: [] }
    } catch {
      return { completedLessons: [] }
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  }, [progress])

  const markLessonComplete = (moduleId: string, lessonId: string) => {
    const key = `${moduleId}/${lessonId}`
    setProgress(prev =>
      prev.completedLessons.includes(key)
        ? prev
        : { ...prev, completedLessons: [...prev.completedLessons, key] }
    )
  }

  const isLessonComplete = (moduleId: string, lessonId: string): boolean =>
    progress.completedLessons.includes(`${moduleId}/${lessonId}`)

  const getModuleProgress = (moduleId: string, totalLessons: number): number => {
    if (totalLessons === 0) return 0
    const completed = progress.completedLessons.filter(k => k.startsWith(`${moduleId}/`)).length
    return Math.round((completed / totalLessons) * 100)
  }

  return { progress, markLessonComplete, isLessonComplete, getModuleProgress }
}
```

**Step 3: Create `src/data/lessons/module-1.ts` — Full educational content**

10 lessons with real content (~400–700 words each as structured blocks):

| # | Title | Duration |
|---|-------|----------|
| 1 | Why Digital Design for Natural Building? | 7 min |
| 2 | Understanding Bamboo as a Building Material | 8 min |
| 3 | Key Design Principles for Bamboo Structures | 10 min |
| 4 | Introduction to Ricecrete and Limecrete | 8 min |
| 5 | The Design Workflow: From Sketch to Build | 10 min |
| 6 | Setting Up SketchUp Free | 12 min |
| 7 | Essential SketchUp Tools | 14 min |
| 8 | Your First 3D Model: A Bamboo Pole | 15 min |
| 9 | Exploring 3D Warehouse | 6 min |
| 10 | Module Project: Simple Bamboo Frame | 30 min |

Each lesson content uses `LessonContent[]` blocks. Tips for practical notes. Steps for numbered instructions. Lists for key points. Real factual content researched from:
- BamboouU course structure and bamboo construction knowledge
- Bamboo structural properties: tensile ~160 N/mm², dry density 500–800 kg/m³
- SketchUp Free interface: web-based, key tools (Push/Pull, Move, Rotate, Scale)
- Ricecrete: rice husk ash replaces 10–20% cement, up to 43% compressive strength gain
- Design workflow: concept → structural system → 3D model → physical model → test → build

**Step 4: Create `src/data/lessons/module-2.ts` through `module-6.ts`**

Placeholder lessons — each module gets realistic lesson titles/durations but content is 2 paragraphs:
- "This lesson is in development. When published, it will cover [specific topic]."
- "Check back soon or contact us at sales@biobuildsystems.com to express your interest."

**Step 5: Create `src/data/course.ts`**

Assembles all 6 modules. Exports:
```typescript
export const modules: Module[]
export function getModuleById(id: string): Module | undefined
export function getLessonById(moduleId: string, lessonId: string): Lesson | undefined
export function getNextLesson(moduleId: string, lessonId: string): { moduleId: string; lessonId: string } | null
export function getPrevLesson(moduleId: string, lessonId: string): { moduleId: string; lessonId: string } | null
export const totalLessons: number  // sum of all lessons across all modules
```

Helper functions handle cross-module navigation (end of module 1 lesson → first lesson of module 2).

---

### Stage 2 — Presentation Components

**Step 6: Create `src/components/LessonRenderer.tsx`**

Renders `LessonContent[]` as styled React elements. No markdown library — pure JSX switch:

| Block type | Renders as |
|------------|-----------|
| `paragraph` | `<p>` with `mb-4 text-base leading-7` |
| `heading` | `<h2>` / `<h3>` with appropriate size classes |
| `list` | `<ul>` with disc items |
| `tip` | Blue callout box with `Info` icon |
| `warning` | Amber callout box with `AlertCircle` icon |
| `step` | Numbered step with primary-colored circle badge |

**Step 7: Update `src/components/CourseModuleCard.tsx`**

Add two new optional props:
- `completionPercentage?: number` — shows a thin progress bar at the bottom
- `onNavigate?: () => void` — makes entire card clickable (cursor-pointer, hover border)

Progress bar: `h-1.5 rounded-full bg-muted` with `bg-primary` fill at `width: X%`

---

### Stage 3 — New Pages

**Step 8: Create `src/pages/ModuleOverviewPage.tsx`**

Layout:
```
[ breadcrumb: Learn / Module 1 ]
[ module header: icon, title, description, difficulty, duration, lesson count, X% complete ]
[ progress bar ]
[ lesson list: each item is a Card with circle/checkmark icon, lesson number, title, duration ]
```

- Uses `useParams<{ moduleId: string }>()`
- Gets module from `getModuleById(moduleId)`
- 404 gracefully if moduleId unknown
- Each lesson card navigates to `/learn/module/:moduleId/lesson/:lessonId`

**Step 9: Create `src/pages/LessonPage.tsx`**

Layout:
```
[ breadcrumb: Learn / Module 1 / Lesson 3 ]
[ desktop: sidebar (sticky) | content ]
[ mobile: content only + floating "Lessons" button → Sheet sidebar ]

SIDEBAR:
  Module icon + title
  Each lesson: circle/check + number + title + duration
  Current lesson highlighted in primary color

CONTENT:
  Badge: "Lesson N of M" + duration
  H1: lesson title
  <LessonRenderer content={lesson.content} />
  <Separator />
  [ Mark as Complete button ] + [ ← Previous ] [ Next → ]
```

- Uses `useParams<{ moduleId: string; lessonId: string }>()`
- `Mark as Complete` calls `markLessonComplete()`, button then shows ✓ Completed (disabled)
- `Next` after marking complete auto-scrolls to top
- Mobile: floating `Menu` button bottom-right triggers Sheet with lesson list

---

### Stage 4 — Wire Everything Together

**Step 10: Update `src/App.tsx`**

Add two nested routes under Layout:
```typescript
<Route path="/learn/module/:moduleId" element={<ModuleOverviewPage />} />
<Route path="/learn/module/:moduleId/lesson/:lessonId" element={<LessonPage />} />
```

**Step 11: Update `src/sections/CourseCurriculum.tsx`**

- Import `modules` from `@/data/course` instead of local array
- Import `useCourseProgress` hook
- Import `useNavigate` from react-router-dom
- Pass `completionPercentage` and `onNavigate` to each `CourseModuleCard`

**Step 12: Update `src/sections/CourseHero.tsx`**

Add "Continue Learning" smart CTA:
- If `progress.completedLessons.length > 0`: show "Continue Learning" button that navigates to first incomplete lesson
- If no progress: keep existing "View Curriculum" button
- Logic: iterate modules/lessons in order, find first where `isLessonComplete()` returns false

---

## VALIDATION

```bash
pnpm tsc -b      # Zero TypeScript errors
pnpm lint        # Zero ESLint errors
pnpm build       # Production build succeeds

# Manual routes to test in browser:
# http://localhost:5173/learn                              → Course dashboard with module cards
# http://localhost:5173/learn/module/module-1             → Module 1 overview, lesson list
# http://localhost:5173/learn/module/module-1/lesson/lesson-1  → Lesson 1 content
# Click "Mark as Complete" → checkmark appears, button disabled
# Click "Next" → navigates to lesson 2
# Refresh page → progress retained from localStorage
# Navigate back to /learn → module card shows X% progress bar
```

---

## FILE SUMMARY

| File | Action |
|------|--------|
| `src/types/course.ts` | CREATE |
| `src/hooks/useCourseProgress.ts` | CREATE |
| `src/data/lessons/module-1.ts` | CREATE — 10 real lessons |
| `src/data/lessons/module-2.ts` | CREATE — placeholder |
| `src/data/lessons/module-3.ts` | CREATE — placeholder |
| `src/data/lessons/module-4.ts` | CREATE — placeholder |
| `src/data/lessons/module-5.ts` | CREATE — placeholder |
| `src/data/lessons/module-6.ts` | CREATE — placeholder |
| `src/data/course.ts` | CREATE — assembles modules + helpers |
| `src/components/LessonRenderer.tsx` | CREATE |
| `src/components/CourseModuleCard.tsx` | UPDATE — add progress + onClick |
| `src/pages/ModuleOverviewPage.tsx` | CREATE |
| `src/pages/LessonPage.tsx` | CREATE |
| `src/App.tsx` | UPDATE — add 2 nested routes |
| `src/sections/CourseCurriculum.tsx` | UPDATE — use data + progress |
| `src/sections/CourseHero.tsx` | UPDATE — smart CTA |

**Total: 10 new files, 6 updated files**

---

## NOTES

- **No new dependencies** — uses existing React Router, shadcn/ui, Lucide React, localStorage API
- **Course content is real** — researched from BamboouU, bamboo structural engineering, SketchUp docs, ricecrete/limecrete material science
- **Modules 2–6 are stubs** — structure is complete so navigation/progress work; content fills in later
- **Progress is persistent** — localStorage survives page refresh, browser close/reopen
- **Mobile-first** — Sheet sidebar on mobile, sticky sidebar on desktop (lg breakpoint)
