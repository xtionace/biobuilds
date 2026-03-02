# Feature: Phase 7C — Lesson Experience Overhaul

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Transform the lesson reading experience with richer content blocks, better navigation aids, and visual hierarchy. This includes extending the `LessonContent` type system with new block types (`callout`, `numbered-steps`), enhancing the existing `step` block visual design, adding a reading progress bar, and integrating a table of contents into the lesson sidebar.

## User Story

As a learner working through a BioBuilds course  
I want a rich, well-organized lesson experience with clear visual hierarchy and easy navigation  
So that I can focus on learning without getting lost in long content pages

## Problem Statement

Lesson pages display content blocks with minimal visual differentiation — `step` blocks are plain muted boxes with no numbering or visual hierarchy. There's no reading progress indicator, no table of contents for long lessons, and no way to quickly scan lesson structure. The content type system lacks blocks for callouts, key concepts, and grouped sequential steps.

## Solution Statement

Extend the content type system with `callout` and `numbered-steps` block types. Redesign the `step` block with numbered indicators and accent styling. Add a reading progress bar at the top of lesson pages. Create a table of contents component that integrates into the existing sidebar. Enhance prev/next navigation with richer card-style links.

## Feature Metadata

**Feature Type**: Enhancement (lesson experience)  
**Estimated Complexity**: Medium-High  
**Primary Systems Affected**: LessonRenderer, LessonPage, types/course.ts, new UI components  
**Dependencies**: Phase 7A must be completed (uses AnimatedSection). Phase 7B is recommended but not strictly required.

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

**Design System (READ FIRST):**
- `.ai/docs/design-principles.md` — Design checklist
- `.ai/docs/style-guide.md` — Color tokens, typography scale

**Dependencies from Phase 7A:**
- `src/components/ui/animated-section.tsx` — Scroll animation wrapper
- `src/hooks/useScrollAnimation.ts` — Intersection Observer hook

**Core Files to Modify:**
- `src/types/course.ts` (67 lines) — `LessonContent` type with discriminated union on `type` field. Current types: `paragraph`, `heading`, `list`, `tip`, `warning`, `step`, `youtube`, `image`, `overview`. Optional fields: `text`, `text_ceb`, `items`, `items_ceb`, `level`, `videoId`, `title`, `title_ceb`, `caption`, `caption_ceb`, `src`, `alt`, `alt_ceb`.
- `src/components/LessonRenderer.tsx` (190 lines) — Content block renderer with `ContentBlock` switch statement. Uses `useLanguage()` hook for Cebuano. Has `getText()` and `getItems()` helper functions for language switching.
- `src/pages/LessonPage.tsx` (382 lines) — Two-column layout: desktop sidebar (w-60) with lesson list + main content area. Mobile: floating "Lessons" sheet button at bottom-right. Has `LessonList` internal component. Breadcrumb bar at top. Prev/next buttons at bottom.

**Existing Patterns in LessonRenderer:**
- `getText(block, "text", lang)` — gets localized text field
- `getItems(block, lang)` — gets localized items array
- Each block type is a case in the switch statement
- `tip` block pattern: colored border + bg + icon + text
- `step` block: minimal `bg-muted/40` box with just text
- `youtube` block: handles `TODO_` placeholder state gracefully

**Existing LessonPage Components:**
- `LessonList` — sidebar lesson navigation with checkmarks/circles
- Mobile `Sheet` with lesson list
- Module quick-jump `<select>`
- Mark as complete button + prev/next navigation

**Example Lesson Data (for understanding content structure):**
- `src/data/lessons/building/module-1.ts` (1105 lines) — Example lesson with Cebuano translations. Each lesson has `content: LessonContent[]` array.

### New Files to Create

- `src/components/ui/reading-progress.tsx` — Thin fixed-top reading progress bar
- `src/components/ui/table-of-contents.tsx` — Auto-generated sticky TOC from heading blocks

### Relevant Documentation

- [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) — For active heading detection in TOC
- [requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/window/requestAnimationFrame) — For throttling scroll events in progress bar
- [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) — Respect user motion preferences
- [Tailwind CSS scroll-smooth](https://tailwindcss.com/docs/scroll-behavior) — Already enabled in `index.css` via `html { scroll-behavior: smooth; }`

### Patterns to Follow

**LessonContent Block Pattern (from LessonRenderer.tsx):**
```tsx
case "tip":
  return (
    <div className="my-6 flex gap-3 rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-800 dark:bg-blue-950">
      <Info className="mt-0.5 size-5 shrink-0 text-blue-600 dark:text-blue-400" />
      <p className="text-sm leading-6 text-blue-900 dark:text-blue-100">{getText(block, "text", lang)}</p>
    </div>
  )
```

**Language Helper Pattern:**
```tsx
function getText(block: LessonContent, field: "text" | "title" | "caption" | "alt", lang: CourseLanguage): string | undefined {
  if (lang === "ceb") {
    const cebField = `${field}_ceb` as keyof LessonContent
    const val = block[cebField]
    if (typeof val === "string" && val) return val
  }
  return block[field] as string | undefined
}
```

**Sidebar Sticky Pattern (from LessonPage.tsx):**
```tsx
<aside className="hidden w-60 shrink-0 lg:block">
  <div className="sticky top-24">
    {/* content */}
  </div>
</aside>
```

---

## IMPLEMENTATION PLAN

### Phase 1: Type Extension (Task C1)
Extend the LessonContent type to support new block types without breaking existing content.

### Phase 2: Content Rendering (Task C2)
Implement the new and enhanced block renderers in LessonRenderer.

### Phase 3: Navigation Aids (Tasks C3, C4, C5)
Create reading progress bar, table of contents, and integrate into LessonPage.

### Phase 4: Content Enhancement (Task C6)
Add placeholder content entries to lesson data files.

---

## STEP-BY-STEP TASKS

> **IMPORTANT**: Execute every task in order, top to bottom.  
> Existing `step` blocks and all other block types must continue working exactly as before.  
> All new blocks must support Cebuano via `getText()`/`getItems()` pattern.

### Task C1: UPDATE `src/types/course.ts` — Add new content block types

- **IMPLEMENT**: Extend the `LessonContent` interface:
  - Add to the `type` union: `| "callout" | "numbered-steps"`
  - Add new optional fields:
    ```typescript
    // callout block
    variant?: "info" | "key-concept" | "remember" | "example"
    
    // numbered-steps block — a group of sequential steps rendered as a visual timeline
    steps?: Array<{ text: string; text_ceb?: string; image?: string }>
    ```
  - The full type union becomes: `"paragraph" | "heading" | "list" | "tip" | "warning" | "step" | "youtube" | "image" | "overview" | "callout" | "numbered-steps"`

- **GOTCHA**: 
  - The existing `step` type must remain unchanged — it's used extensively in existing lessons.
  - `numbered-steps` is a NEW type for rendering a GROUP of steps as a timeline (different from individual `step` blocks).
  - All new fields are optional to maintain backward compatibility.
  - The `steps` array field name doesn't conflict with existing fields.

- **VALIDATE**: `npx tsc --noEmit` passes. Existing lesson content still type-checks.

### Task C2: UPDATE `src/components/LessonRenderer.tsx` — Enhanced content blocks

- **IMPLEMENT**:

  **1. Redesign `step` block** — Add numbered step indicator:
  - Track step count: Before the switch statement, calculate a step number by counting consecutive `step` blocks. Or: pass the block index and use a counter approach.
  - Better approach: Add a `stepCounter` using a ref or state in the parent `LessonRenderer`, incrementing for each `step` block encountered. Pass it as a prop to `ContentBlock`.
  - Visual redesign:
    ```tsx
    case "step":
      return (
        <div className="mb-4 flex gap-4 rounded-lg border-l-4 border-primary p-4 bg-muted/30">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
            {stepNumber}
          </div>
          <div className="flex-1">
            <p className="text-sm leading-7">{getText(block, "text", lang)}</p>
            {block.src && (
              <img src={block.src} alt={getText(block, "alt", lang) ?? "Step illustration"} loading="lazy" decoding="async" className="mt-3 w-full rounded-lg border" />
            )}
          </div>
        </div>
      )
    ```
  - For step counting: In `LessonRenderer`, pre-compute step numbers:
    ```tsx
    // Before render, compute step numbers
    let stepCount = 0
    const stepNumbers = content.map((block) => {
      if (block.type === "step") {
        stepCount++
        return stepCount
      }
      return 0
    })
    // Pass to ContentBlock:
    <ContentBlock key={index} block={block} stepNumber={stepNumbers[index]} />
    ```

  **2. Add `callout` block** — Branded box with icon and title:
  ```tsx
  case "callout": {
    const variant = block.variant ?? "info"
    const variantStyles = {
      info: { border: "border-blue-200 dark:border-blue-800", bg: "bg-blue-50 dark:bg-blue-950", icon: Info, iconColor: "text-blue-600 dark:text-blue-400", titleColor: "text-blue-900 dark:text-blue-100", textColor: "text-blue-800 dark:text-blue-200" },
      "key-concept": { border: "border-amber-200 dark:border-amber-800", bg: "bg-amber-50 dark:bg-amber-950", icon: Lightbulb, iconColor: "text-amber-600 dark:text-amber-400", titleColor: "text-amber-900 dark:text-amber-100", textColor: "text-amber-800 dark:text-amber-200" },
      remember: { border: "border-green-200 dark:border-green-800", bg: "bg-green-50 dark:bg-green-950", icon: Bookmark, iconColor: "text-green-600 dark:text-green-400", titleColor: "text-green-900 dark:text-green-100", textColor: "text-green-800 dark:text-green-200" },
      example: { border: "border-muted-foreground/20", bg: "bg-muted/50", icon: FileText, iconColor: "text-muted-foreground", titleColor: "text-foreground", textColor: "text-muted-foreground" },
    }
    const s = variantStyles[variant]
    const CalloutIcon = s.icon
    const title = getText(block, "title", lang)
    const text = getText(block, "text", lang)
    return (
      <div className={cn("my-6 rounded-lg border p-5", s.border, s.bg)}>
        <div className="mb-2 flex items-center gap-2">
          <CalloutIcon className={cn("size-5", s.iconColor)} />
          {title && <h4 className={cn("text-sm font-bold", s.titleColor)}>{title}</h4>}
        </div>
        {text && <p className={cn("text-sm leading-6", s.textColor)}>{text}</p>}
        {block.items && (
          <ul className="mt-2 ml-6 list-disc space-y-1">
            {getItems(block, lang)?.map((item, i) => (
              <li key={i} className={cn("text-sm leading-6", s.textColor)}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    )
  }
  ```

  **3. Add `numbered-steps` block** — Vertical timeline:
  ```tsx
  case "numbered-steps": {
    const stepsData = block.steps ?? []
    return (
      <div className="my-8 space-y-0">
        {stepsData.map((step, i) => {
          const stepText = lang === "ceb" && step.text_ceb ? step.text_ceb : step.text
          return (
            <div key={i} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {i + 1}
                </div>
                {i < stepsData.length - 1 && <div className="w-0.5 flex-1 bg-border" />}
              </div>
              <div className="pb-8 last:pb-0">
                <p className="text-sm leading-7">{stepText}</p>
                {step.image && (
                  <img src={step.image} alt="" loading="lazy" decoding="async" className="mt-3 max-w-sm rounded-lg border" />
                )}
              </div>
            </div>
          )
        })}
      </div>
    )
  }
  ```

  **New Imports needed at top of file:**
  ```tsx
  import { Info, AlertTriangle, Video, BookOpen, Lightbulb, Bookmark, FileText } from "lucide-react"
  ```

- **GOTCHA**: 
  - `ContentBlock` component signature needs to accept `stepNumber` prop.
  - `Lightbulb`, `Bookmark`, `FileText` must be valid Lucide icon names — verify at build time.
  - The `steps` field on `LessonContent` is the array for `numbered-steps`. The individual `step` type uses `text` directly.
  - Existing `step` blocks don't have `stepNumber` in the data — it's computed at render time.

- **VALIDATE**: `pnpm build` succeeds. Existing lessons render unchanged (step blocks now have numbers + accent). Create a temporary test with callout/numbered-steps blocks to verify.

### Task C3: CREATE `src/components/ui/reading-progress.tsx` — Reading progress bar

- **IMPLEMENT**: A thin fixed-position progress bar:
  ```tsx
  import { useEffect, useState } from "react"
  
  export function ReadingProgress() {
    const [progress, setProgress] = useState(0)
    
    useEffect(() => {
      // Check prefers-reduced-motion
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (prefersReducedMotion) return
      
      let rafId: number
      
      const updateProgress = () => {
        const scrollTop = window.scrollY
        const docHeight = document.documentElement.scrollHeight - window.innerHeight
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
        setProgress(Math.min(100, Math.max(0, scrollPercent)))
      }
      
      const onScroll = () => {
        cancelAnimationFrame(rafId)
        rafId = requestAnimationFrame(updateProgress)
      }
      
      window.addEventListener("scroll", onScroll, { passive: true })
      updateProgress() // Initial
      
      return () => {
        window.removeEventListener("scroll", onScroll)
        cancelAnimationFrame(rafId)
      }
    }, [])
    
    if (progress === 0) return null
    
    return (
      <div
        className="fixed left-0 top-16 z-40 h-0.5 bg-primary transition-[width] duration-150"
        style={{ width: `${progress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Reading progress"
      />
    )
  }
  ```
  - Positioned at `top-16` (below the 4rem/64px header).
  - Uses `requestAnimationFrame` for performance.
  - Respects `prefers-reduced-motion`.
  - `h-0.5` (2px) for subtlety — or `h-[3px]` per the original plan.

- **VALIDATE**: `pnpm build` succeeds. Progress bar visually updates when scrolling a long page.

### Task C4: CREATE `src/components/ui/table-of-contents.tsx` — Sticky TOC

- **IMPLEMENT**: A component that generates a TOC from lesson content heading blocks:
  ```tsx
  import { useEffect, useState } from "react"
  import { cn } from "@/lib/utils"
  import type { LessonContent, CourseLanguage } from "@/types/course"
  
  interface TocItem {
    id: string
    text: string
    level: number
  }
  
  interface TableOfContentsProps {
    content: LessonContent[]
    lang: CourseLanguage
  }
  
  export function TableOfContents({ content, lang }: TableOfContentsProps) {
    const [activeId, setActiveId] = useState<string>("")
    
    // Extract headings from content
    const headings: TocItem[] = content
      .filter((block) => block.type === "heading" && (block.level === 2 || block.level === 3))
      .map((block, i) => {
        const text = lang === "ceb" && block.text_ceb ? block.text_ceb : block.text ?? ""
        const id = `heading-${i}-${text.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`
        return { id, text, level: block.level ?? 2 }
      })
    
    // Observe headings for active state
    useEffect(() => {
      if (headings.length === 0) return
      
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveId(entry.target.id)
            }
          }
        },
        { rootMargin: "-80px 0px -70% 0px", threshold: 0 }
      )
      
      for (const heading of headings) {
        const el = document.getElementById(heading.id)
        if (el) observer.observe(el)
      }
      
      return () => observer.disconnect()
    }, [headings])
    
    if (headings.length < 2) return null // Don't show TOC for short lessons
    
    return (
      <nav aria-label="Table of contents" className="text-sm">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          On this page
        </h3>
        <ul className="space-y-1.5">
          {headings.map((heading) => (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                className={cn(
                  "block rounded-md px-2 py-1 text-sm transition-colors hover:text-foreground",
                  heading.level === 3 && "pl-4",
                  activeId === heading.id
                    ? "font-medium text-primary"
                    : "text-muted-foreground"
                )}
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById(heading.id)?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                {heading.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    )
  }
  ```

  **IMPORTANT**: The TOC relies on heading elements having matching `id` attributes. The `LessonRenderer` heading blocks currently DON'T have IDs. Task C2 or this task must also update the heading renderer to add matching IDs:
  
  In `LessonRenderer.tsx`, update the heading block to add `id`:
  ```tsx
  case "heading": {
    const level = block.level ?? 2
    const text = getText(block, "text", lang)
    // Generate matching ID for TOC
    const headingIndex = /* need to pass index or compute */
    const id = `heading-${headingIndex}-${(text ?? "").toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`
    
    if (level === 2) {
      return <h2 id={id} className="mb-3 mt-8 scroll-mt-20 text-xl font-bold tracking-tight first:mt-0">{text}</h2>
    }
    // ... etc with id and scroll-mt-20 on each
  }
  ```
  
  The heading index needs to be passed from `LessonRenderer` (similar to how step numbers are passed). Pre-compute heading indices in the parent.

- **GOTCHA**: 
  - The `id` generation must be identical between `TableOfContents` and the heading elements. Use the same slugification logic.
  - Add `scroll-mt-20` to headings so they don't hide behind the sticky header.
  - The `headings` array extraction depends on the `content` prop, so it updates if content changes (language switch).
  - TOC should only appear for lessons with 2+ headings.

- **VALIDATE**: TOC renders, links scroll to correct headings, active heading highlights on scroll.

### Task C5: UPDATE `src/pages/LessonPage.tsx` — Integrate new components

- **IMPLEMENT**:
  - **Add `ReadingProgress` bar**: Import and add at the top of the return, before the breadcrumb:
    ```tsx
    import { ReadingProgress } from "@/components/ui/reading-progress"
    // In render:
    <>
      <ReadingProgress />
      {/* Breadcrumb */}
      ...
    </>
    ```
  
  - **Add `TableOfContents`** to the desktop sidebar, below the lesson list:
    ```tsx
    import { TableOfContents } from "@/components/ui/table-of-contents"
    // In sidebar:
    <aside className="hidden w-60 shrink-0 lg:block">
      <div className="sticky top-24">
        {/* Module quick-jump */}
        ...
        <LessonList ... />
        
        {/* Table of Contents */}
        <div className="mt-6 border-t pt-4">
          <TableOfContents content={lesson.content} lang={lang} />
        </div>
      </div>
    </aside>
    ```
  
  - **Add estimated reading time** in the lesson header:
    ```tsx
    // Calculate word count from content
    const wordCount = lesson.content.reduce((count, block) => {
      const text = getText(block, "text", lang) ?? ""
      const items = getItems(block, lang) ?? []
      return count + text.split(/\s+/).length + items.join(" ").split(/\s+/).length
    }, 0)
    const readingTime = Math.max(1, Math.ceil(wordCount / 200))
    
    // Display near duration:
    <span className="flex items-center gap-1 text-sm text-muted-foreground">
      <Clock className="size-4" />
      ~{readingTime} min read
    </span>
    ```
    Note: `getText` and `getItems` are defined in `LessonRenderer.tsx`, not in `LessonPage.tsx`. Either export them or duplicate the simple logic. Better: **export** `getText` and `getItems` from `LessonRenderer.tsx` or create a shared utility.
  
  - **Redesign prev/next navigation** — Replace plain buttons with card-like links:
    ```tsx
    <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch sm:justify-between">
      {prevLesson ? (
        <button
          onClick={() => navigate(`/learn/${courseSlug}/module/${prevLesson.moduleId}/lesson/${prevLesson.lessonId}`)}
          className="flex flex-1 items-center gap-3 rounded-lg border p-4 text-left transition-colors hover:bg-muted"
        >
          <ArrowLeft className="size-5 text-muted-foreground" />
          <div>
            <div className="text-xs text-muted-foreground">{t("previous", lang)}</div>
            <div className="text-sm font-medium">{/* prev lesson title */}</div>
          </div>
        </button>
      ) : <div />}
      {nextLesson ? (
        <button
          onClick={() => navigate(`/learn/${courseSlug}/module/${nextLesson.moduleId}/lesson/${nextLesson.lessonId}`)}
          className="flex flex-1 items-center justify-end gap-3 rounded-lg border p-4 text-right transition-colors hover:bg-muted"
        >
          <div>
            <div className="text-xs text-muted-foreground">{t("next", lang)}</div>
            <div className="text-sm font-medium">{/* next lesson title */}</div>
          </div>
          <ArrowRight className="size-5 text-muted-foreground" />
        </button>
      ) : <div />}
    </div>
    ```
    To get the prev/next lesson titles, you'll need to look them up from the course data. `getNextLessonInCourse` returns `{ moduleId, lessonId }` — you can find the lesson title via `getLessonInCourse(courseSlug, moduleId, lessonId)`.

  - **Add AnimatedSection** to the main content for subtle entrance:
    ```tsx
    <AnimatedSection>
      <LessonRenderer content={lesson.content} />
    </AnimatedSection>
    ```

- **IMPORTS**: Add `ReadingProgress`, `TableOfContents`, `AnimatedSection`
- **GOTCHA**: 
  - The `getText`/`getItems` functions are internal to `LessonRenderer.tsx`. For reading time calculation, either export them or compute word count differently. Simplest: just sum up all `text` fields (ignore _ceb for word count — it's an estimate anyway).
  - Prev/next lesson title lookup needs `getLessonInCourse` which is already imported.
  - `ReadingProgress` is fixed-positioned so it appears on every scroll regardless of layout.
  - The mobile floating "Lessons" button is at `bottom-6 right-4`. No conflict with reading progress (which is at top).

- **VALIDATE**: Progress bar shows at top when scrolling. TOC appears in sidebar. Prev/next are card-styled. Reading time displays. All still works on mobile (TOC hidden, progress bar visible).

### Task C6: ADD placeholder content to building course lessons (modules 1-3)

- **IMPLEMENT**: Go through the building course lesson data files and add placeholder `image` and `youtube` blocks where they'd significantly improve comprehension:
  - `src/data/lessons/building/module-1.ts` — Add 2-3 placeholders per lesson
  - `src/data/lessons/building/module-2.ts` — Add 2-3 placeholders per lesson
  - `src/data/lessons/building/module-3.ts` — Add 2-3 placeholders per lesson
  
  For each lesson, identify key moments (usually after `step` blocks or before/after technique descriptions) where a visual would help. Add blocks like:
  ```typescript
  { 
    type: "image", 
    src: "/images/lessons/building/b-m1/placeholder-mixing-ratio.png", 
    alt: "Diagram showing correct rice husk to lime mixing ratio",
    alt_ceb: "Dayagram nga nagpakita sa husto nga ratio sa pagsagol sa rice husk ug lime",
    caption: "Recommended mixing ratios for eco block production",
    caption_ceb: "Girekomendar nga ratio sa pagsagol para sa produksyon sa eco block"
  }
  ```
  
  And placeholder videos:
  ```typescript
  {
    type: "youtube",
    videoId: "TODO_mixing-demonstration",
    title: "Suggested Video: Rice Husk and Lime Mixing Process",
    title_ceb: "Gisugyot nga Video: Proseso sa Pagsagol sa Rice Husk ug Lime",
    caption: "Visual demonstration of the mixing process",
    caption_ceb: "Biswal nga demonstrasyon sa proseso sa pagsagol"
  }
  ```

  **DO NOT add to lessons that already have images/videos** — only fill content gaps.
  
  Focus on: safety procedures, mixing techniques, block formation steps, curing processes.

- **GOTCHA**: 
  - Each file has extensive Cebuano translations. You MUST add `_ceb` variants for all new fields.
  - The files are large (1000+ lines each). Be surgical — add blocks at specific positions, don't rewrite.
  - Use `TODO_` prefix for video IDs so the placeholder renderer activates.
  - Image `src` paths should follow existing pattern: `/images/lessons/building/b-mX/descriptive-name.png`
  - Actual image files don't need to exist — the LessonRenderer img tag will just show a broken image. That's acceptable for placeholders.

- **VALIDATE**: Affected lessons render without errors. Placeholder videos show the "Coming soon" state. Images show (or gracefully handle missing files).

---

## TESTING STRATEGY

### Visual Testing (Primary)
- Screenshots of a lesson page at 1440px and 375px
- Verify reading progress bar at various scroll positions
- Verify TOC highlights correctly in sidebar
- Check all new block types render correctly

### Functional Testing
- Step numbering: consecutive steps are numbered 1, 2, 3...
- Step numbering resets after a non-step block
- Callout variants all render with correct icons and colors
- Numbered-steps timeline connects properly
- TOC links scroll to correct headings
- TOC active state updates on manual scroll
- Prev/next card navigation works
- Reading time displays reasonable estimate
- Language switch (EN/CEB) works on all new blocks

### Regression Testing
- `pnpm build` succeeds
- Existing lesson content renders unchanged (plus new step numbers)
- Progress tracking still works (localStorage)
- Mobile lesson drawer still works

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
1. Navigate to a building course lesson with many headings
2. Verify reading progress bar at top (scrolling)
3. Verify TOC in sidebar with active state
4. Check step blocks have numbered circles
5. Navigate to prev/next lessons via the card links
6. Verify placeholder images/videos render in lessons
7. Toggle EN/CEB and verify new blocks update
8. Check dark mode on lesson page

---

## ACCEPTANCE CRITERIA

- [ ] `LessonContent` type extended with `callout` and `numbered-steps` types
- [ ] `step` blocks have numbered circle indicators and left border accent
- [ ] `callout` blocks render 4 variants: info, key-concept, remember, example
- [ ] `numbered-steps` blocks render vertical timeline with connected numbered circles
- [ ] Reading progress bar shows on lesson pages (thin, fixed, primary color)
- [ ] Table of contents renders in sidebar from heading blocks
- [ ] TOC highlights active heading on scroll
- [ ] TOC only shows for lessons with 2+ headings
- [ ] Prev/next navigation uses card-style links with lesson titles
- [ ] Estimated reading time displays in lesson header
- [ ] Placeholder images/videos added to building modules 1-3
- [ ] All new content blocks support Cebuano
- [ ] Headings have `id` attributes and `scroll-mt-20` for TOC linking
- [ ] `pnpm build` succeeds with zero errors
- [ ] Existing lesson content not broken
- [ ] `prefers-reduced-motion` respected in reading progress

---

## COMPLETION CHECKLIST

- [ ] Task C1: LessonContent type extended
- [ ] Task C2: LessonRenderer enhanced with new blocks
- [ ] Task C3: Reading progress bar created
- [ ] Task C4: Table of contents created
- [ ] Task C5: LessonPage integrated with new components
- [ ] Task C6: Placeholder content added to building modules 1-3
- [ ] All validation commands pass
- [ ] Dark mode verified
- [ ] Cebuano language support verified

---

## NOTES

### Design Decisions

1. **Step numbering computed at render time** — Not stored in data because lessons may reorder steps. Auto-counting consecutive `step` blocks is more maintainable.
2. **TOC in existing sidebar** — Adding below the lesson list, not replacing it. The sidebar already has the right layout. A "On this page" section below the lesson nav is conventional.
3. **Reading progress at `top-16`** — Below the header (which is `h-16`). The `z-40` ensures it shows above content but below the header's `z-50`.
4. **Heading IDs match between TOC and renderer** — Both use the same slugification. This is critical — if they diverge, links break.
5. **C6 is optional** — Adding placeholder content is tedious busywork. If time is short, skip it and add real media later.

### Risk Assessment

| Risk | Mitigation |
|------|------------|
| Heading ID collision | Include index in ID: `heading-0-introduction` |
| TOC active state flickers | Use `rootMargin: "-80px 0px -70% 0px"` to bias toward top section |
| Step counter resets unexpectedly | Counter resets to 0 for any non-step block (by design) |
| C6 breaks lesson data | Add blocks conservatively, build-test after each file |

**Confidence Score: 8/10** — Good confidence. Main risk is C6 being tedious and error-prone. C1-C5 are well-patterned.
