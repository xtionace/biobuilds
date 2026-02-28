# Feature: Cebuano Language Support for Building Course

The following plan should be complete, but its important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils types and models. Import from the right files etc.

## Feature Description

Add Cebuano (Bisaya) language support to the **Building with Bamboo & Ecocrete** course. When a user first enters the building course, a language selection dialog appears asking them to choose between English and Cebuano. Their choice persists across sessions via `localStorage`. A language switcher is always visible on building course pages so users can change language anytime without re-triggering the popup.

## User Story

As a **Visayan builder or tradesperson**
I want to **read the building course lessons in Cebuano (Bisaya)**
So that **I can learn bamboo and ricecrete construction techniques in my native language**

## Problem Statement

The Building course is only available in English. Many target users — builders, contractors, and DIY enthusiasts in the Visayas and Mindanao — are more comfortable reading technical content in Cebuano. This creates an accessibility barrier for the course's primary Philippine audience.

## Solution Statement

Add a lightweight, client-side language layer scoped to the Building course. On first visit, a dialog prompts language selection. A persistent React context + `localStorage` stores the preference. Lesson content blocks carry Cebuano translations alongside English text, and the `LessonRenderer` renders the active language. A switcher UI on course pages enables instant language changes. No full i18n framework — just a two-language, one-course feature built with React context and data-level translations.

## Feature Metadata

**Feature Type**: New Capability
**Estimated Complexity**: High (mostly content translation volume, architecture is medium)
**Primary Systems Affected**: Types, lesson data files, LessonRenderer, course pages (CoursePage, ModuleOverviewPage, LessonPage), new context/provider/hook
**Dependencies**: shadcn `dialog` component (needs installation)

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

- `src/types/course.ts` (lines 1-55) — **Why**: All types live here. `LessonContent`, `Lesson`, `Module`, `Course` interfaces must be extended with bilingual support. `CourseLanguage` type added here.
- `src/components/LessonRenderer.tsx` (lines 1-164) — **Why**: Renders every content block. Must consume language context and pick the correct text field per locale. This is the core rendering change.
- `src/lib/theme-context.ts` (lines 1-12) — **Why**: Pattern to mirror. Language context follows the exact same `createContext` + separate provider + hook pattern.
- `src/components/ThemeProvider.tsx` (lines 1-43) — **Why**: Pattern to mirror for `LanguageProvider`. Same `localStorage` read/write, `useState`, `useCallback`, `useMemo` structure.
- `src/hooks/useTheme.ts` (lines 1-9) — **Why**: Pattern to mirror for `useCourseLanguage` hook.
- `src/pages/LessonPage.tsx` (lines 1-346) — **Why**: Must wrap with `LanguageProvider`, add language switcher to breadcrumb area. Contains desktop sidebar and mobile sheet where switcher placement matters.
- `src/pages/CoursePage.tsx` (lines 1-156) — **Why**: Must show language switcher and wrap with provider. Course hero text and module cards should be translated.
- `src/pages/ModuleOverviewPage.tsx` (lines 1-229) — **Why**: Must show language switcher and wrap with provider. Module title, description, lesson titles should be translated.
- `src/hooks/useCourseProgress.ts` (lines 1-118) — **Why**: Shows the localStorage key pattern (`biobuilds-progress-{courseSlug}`). Language key mirrors this: `biobuilds-lang-{courseSlug}`.
- `src/data/lessons/building/module-1.ts` (lines 1-544) — **Why**: Largest lesson file. Shows content block structure and how shared lessons are spread with `{ ...module1Lessons[1], id: "b-lesson-1" }`. Translation fields will be added here.
- `src/data/lessons/building/module-2.ts` (lines 1-828) — **Why**: Largest module by content blocks. Good reference for translation volume.
- `src/data/courses.ts` (lines 1-372) — **Why**: Module-level metadata (titles, descriptions, topics) that needs translation. `buildingModules` array is defined here.
- `src/App.tsx` (lines 1-84) — **Why**: Route definitions. Provider placement decision — should wrap building course routes specifically.
- `components.json` — **Why**: shadcn config for installing the `dialog` component.

### New Files to Create

- `src/lib/language-context.ts` — Language context definition (mirrors `theme-context.ts`)
- `src/components/LanguageProvider.tsx` — Provider component with localStorage persistence (mirrors `ThemeProvider.tsx`)
- `src/hooks/useCourseLanguage.ts` — Hook to consume language context (mirrors `useTheme.ts`)
- `src/components/LanguageDialog.tsx` — First-visit language selection modal
- `src/components/LanguageSwitcher.tsx` — Compact toggle for course pages
- `src/components/ui/dialog.tsx` — shadcn dialog primitive (installed via CLI)
- `src/data/i18n/ceb/ui-strings.ts` — Cebuano translations for UI strings (button labels, breadcrumb text, badges)
- `src/data/i18n/en/ui-strings.ts` — English UI strings (extracted from hardcoded text in pages)
- `src/data/i18n/index.ts` — Barrel export + helper function `t(key, lang)` for UI strings

### Relevant Documentation

- [shadcn/ui Dialog](https://ui.shadcn.com/docs/components/dialog) — Dialog primitive needed for the language selection popup. Install via `pnpm dlx shadcn@latest add dialog`.
- [Radix UI Dialog](https://www.radix-ui.com/primitives/docs/components/dialog) — Underlying primitive. Supports `onOpenChange`, focus trap, `aria-describedby` out of the box.
- [React Context](https://react.dev/reference/react/createContext) — Pattern used for theme, replicated for language.

### Patterns to Follow

**Context pattern** (from `theme-context.ts` + `ThemeProvider.tsx` + `useTheme.ts`):
```
1. Create context in  src/lib/language-context.ts  with createContext<ContextValue | null>(null)
2. Create provider in  src/components/LanguageProvider.tsx  with useState + localStorage + useMemo
3. Create hook in  src/hooks/useCourseLanguage.ts  with useContext + null check
```

**localStorage key pattern** (from `useCourseProgress.ts`):
- Key format: `biobuilds-lang-building` (mirrors `biobuilds-progress-building`)
- For the dialog "shown" flag: `biobuilds-lang-building-chosen` (truthy when user has made a selection)

**Named exports** — Every component uses named exports, never default exports.

**Naming conventions**: PascalCase components, camelCase functions/hooks, kebab-case files.

---

## IMPLEMENTATION PLAN

### Phase 1: Foundation — Types, Context, & Dialog Component

Set up the language infrastructure: types, React context, provider, hook, and install the shadcn dialog component. No UI changes yet.

**Tasks:**
- Install shadcn `dialog` component
- Add `CourseLanguage` type to `src/types/course.ts`
- Add bilingual fields to `LessonContent` type
- Create language context (`src/lib/language-context.ts`)
- Create `LanguageProvider` component
- Create `useCourseLanguage` hook

### Phase 2: UI Components — Dialog & Switcher

Build the language selection dialog (first-visit popup) and the persistent language switcher (for course pages).

**Tasks:**
- Create `LanguageDialog` component
- Create `LanguageSwitcher` component  
- Create UI string translation system

### Phase 3: Integration — Wire Into Course Pages

Wrap building course pages with the `LanguageProvider`, add the dialog and switcher, and update the `LessonRenderer` to consume language context.

**Tasks:**
- Update `LessonRenderer` to use language context
- Wrap `CoursePage` with provider + dialog + switcher
- Wrap `ModuleOverviewPage` with provider + switcher
- Wrap `LessonPage` with provider + switcher
- Translate course-level metadata (module titles, descriptions, topics)

### Phase 4: Content Translation — Cebuano Lesson Data

Add Cebuano translations to all 33 building course lessons (~684 content blocks). This is the largest phase by volume.

**Tasks:**
- Translate Module 1 lessons (6 lessons, ~127 blocks)
- Translate Module 2 lessons (6 lessons, ~136 blocks)
- Translate Module 3 lessons (6 lessons, ~147 blocks)
- Translate Module 4 lessons (6 lessons, ~118 blocks)
- Translate Module 5 lessons (6 lessons, ~129 blocks)
- Translate Module 6 lessons (3 lessons, ~27 blocks)

### Phase 5: Testing & Validation

Verify everything works end-to-end, including edge cases and accessibility.

---

## STEP-BY-STEP TASKS

IMPORTANT: Execute every task in order, top to bottom. Each task is atomic and independently testable.

---

### Task 1: INSTALL shadcn dialog component

```bash
pnpm dlx shadcn@latest add dialog
```

- **VALIDATE**: File `src/components/ui/dialog.tsx` exists after install
- **VALIDATE**: `pnpm build` still succeeds

---

### Task 2: UPDATE `src/types/course.ts` — Add language type and bilingual content fields

- **ADD** `CourseLanguage` type: `export type CourseLanguage = "en" | "ceb"`
- **UPDATE** `LessonContent` interface — add optional Cebuano fields alongside existing English fields:
  - `text_ceb?: string` — Cebuano translation of `text`
  - `items_ceb?: string[]` — Cebuano translation of `items`
  - `title_ceb?: string` — Cebuano translation of `title`
  - `caption_ceb?: string` — Cebuano translation of `caption`
  - `alt_ceb?: string` — Cebuano translation of `alt`
- **UPDATE** `Lesson` interface — add `title_ceb?: string`
- **UPDATE** `Module` interface — add optional Cebuano fields:
  - `title_ceb?: string`
  - `description_ceb?: string`
  - `topics_ceb?: string[]`
- **UPDATE** `Course` interface — add optional Cebuano fields:
  - `title_ceb?: string`
  - `subtitle_ceb?: string`
  - `description_ceb?: string`
- **RATIONALE**: The `_ceb` suffix pattern keeps types flat and readable. Every Cebuano field is optional so the design course (English-only) needs zero changes. No breaking changes to existing data.
- **GOTCHA**: Do NOT change existing field names. `text` stays `text` (it IS the English value). The `_ceb` suffix is the Cebuano override.
- **VALIDATE**: `pnpm build` — no type errors

---

### Task 3: CREATE `src/lib/language-context.ts` — Language context definition

- **MIRROR**: `src/lib/theme-context.ts` pattern exactly
- **IMPLEMENT**:
  ```typescript
  import { createContext } from "react"
  import type { CourseLanguage } from "@/types/course"

  export interface LanguageContextValue {
    language: CourseLanguage
    setLanguage: (lang: CourseLanguage) => void
    hasChosen: boolean  // true once user has made an explicit choice
  }

  export const LanguageContext = createContext<LanguageContextValue | null>(null)
  ```
- **VALIDATE**: `pnpm build` — no errors

---

### Task 4: CREATE `src/components/LanguageProvider.tsx` — Provider with localStorage

- **MIRROR**: `src/components/ThemeProvider.tsx` pattern
- **IMPLEMENT**:
  - Props: `courseSlug: string` and `children: React.ReactNode`
  - localStorage keys: `biobuilds-lang-{courseSlug}` for language, `biobuilds-lang-{courseSlug}-chosen` for whether dialog has been dismissed
  - Default language: `"en"` if no stored value
  - `setLanguage` writes to both `localStorage` keys and updates state
  - `hasChosen` derived from localStorage flag
  - Wrap children with `<LanguageContext value={value}>`
- **GOTCHA**: `courseSlug` changes (e.g. navigating between courses) must re-read localStorage for the new course. Handle with the same `prevKey` pattern used in `useCourseProgress.ts` (lines 75-79).
- **VALIDATE**: `pnpm build`

---

### Task 5: CREATE `src/hooks/useCourseLanguage.ts` — Hook to consume context

- **MIRROR**: `src/hooks/useTheme.ts`
- **IMPLEMENT**:
  ```typescript
  import { useContext } from "react"
  import { LanguageContext } from "@/lib/language-context"

  export function useCourseLanguage() {
    const ctx = useContext(LanguageContext)
    if (!ctx) throw new Error("useCourseLanguage must be used within LanguageProvider")
    return ctx
  }
  ```
- **VALIDATE**: `pnpm build`

---

### Task 6: CREATE `src/data/i18n/en/ui-strings.ts` — English UI strings

- **IMPLEMENT**: Extract all hardcoded English UI text from course pages into a typed object:
  ```typescript
  export const en = {
    // Course page
    freeCourse: "Free Course",
    selfPaced: "Self-Paced",
    modules: "modules",
    hours: "hours",
    lessons: "lessons",
    courseCurriculum: "Course Curriculum",
    allCourses: "All Courses",
    lookingFor: "Looking for",
    digitalDesignSkills: "digital design skills",
    browse: "Browse",

    // Module overview
    moduleLabel: "Module",
    lessonsLabel: "Lessons",
    complete: "complete",
    backTo: "Back to",

    // Lesson page
    lessonLabel: "Lesson",
    of: "of",
    completed: "Completed",
    markAsComplete: "Mark as Complete",
    previous: "Previous",
    next: "Next",
    videoComingSoon: "Video coming soon",
    videoNextUpdate: "Will be added in the next update",
    whatYoullLearn: "What You'll Learn",

    // Breadcrumb
    courses: "Courses",

    // Language dialog
    chooseLanguage: "Choose your language",
    chooseLanguageDesc: "Select your preferred language for this course. You can change this anytime.",
    english: "English",
    cebuano: "Cebuano (Bisaya)",

    // Language switcher
    language: "Language",

    // Difficulty labels
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
    allLevels: "All Levels",
  } as const

  export type UIStringKey = keyof typeof en
  ```
- **VALIDATE**: `pnpm build`

---

### Task 7: CREATE `src/data/i18n/ceb/ui-strings.ts` — Cebuano UI strings

- **IMPLEMENT**: Cebuano translations for all keys in `en/ui-strings.ts`:
  ```typescript
  import type { UIStringKey } from "../en/ui-strings"

  export const ceb: Record<UIStringKey, string> = {
    freeCourse: "Libre nga Kurso",
    selfPaced: "Kaugalingon nga Paso",
    modules: "mga module",
    hours: "ka oras",
    lessons: "mga leksyon",
    courseCurriculum: "Curriculum sa Kurso",
    allCourses: "Tanang Kurso",
    lookingFor: "Nangita ka ba og",
    digitalDesignSkills: "kahanas sa digital design",
    browse: "Tan-awa",

    moduleLabel: "Module",
    lessonsLabel: "Mga Leksyon",
    complete: "nahuman",
    backTo: "Balik sa",

    lessonLabel: "Leksyon",
    of: "sa",
    completed: "Nahuman",
    markAsComplete: "Markahi nga Nahuman",
    previous: "Nauna",
    next: "Sunod",
    videoComingSoon: "Moabot pa ang video",
    videoNextUpdate: "Idugang sa sunod nga update",
    whatYoullLearn: "Unsay Imong Makat-onan",

    courses: "Mga Kurso",

    chooseLanguage: "Pilia ang imong pinulongan",
    chooseLanguageDesc: "Pilia ang imong gusto nga pinulongan alang niini nga kurso. Mahimo nimong usbon kini bisan kanus-a.",
    english: "English",
    cebuano: "Cebuano (Bisaya)",

    language: "Pinulongan",

    beginner: "Nagsugod",
    intermediate: "Tungatunga",
    advanced: "Abante",
    allLevels: "Tanang Lebel",
  } as const
  ```
- **GOTCHA**: Cebuano translations should be natural, not machine-like. Technical terms like "module", "curriculum", "digital design" are acceptable in English when no common Cebuano equivalent exists.
- **VALIDATE**: `pnpm build`

---

### Task 8: CREATE `src/data/i18n/index.ts` — Translation helper

- **IMPLEMENT**:
  ```typescript
  import type { CourseLanguage } from "@/types/course"
  import type { UIStringKey } from "./en/ui-strings"
  import { en } from "./en/ui-strings"
  import { ceb } from "./ceb/ui-strings"

  const strings: Record<CourseLanguage, Record<UIStringKey, string>> = { en, ceb }

  export function t(key: UIStringKey, lang: CourseLanguage): string {
    return strings[lang]?.[key] ?? strings.en[key] ?? key
  }

  export type { UIStringKey }
  ```
- **VALIDATE**: `pnpm build`

---

### Task 9: CREATE `src/components/LanguageDialog.tsx` — First-visit language selection modal

- **IMPLEMENT**: A dialog using shadcn `Dialog` that:
  - Is shown when `hasChosen` is `false` (from `useCourseLanguage` context)
  - Is NOT closable by clicking outside or pressing Escape — user must choose a language
  - Shows two large buttons: "English" and "Cebuano (Bisaya)" with descriptive text
  - On selection: calls `setLanguage(choice)` which also sets `hasChosen = true`
  - Has bilingual header: "Choose your language / Pilia ang imong pinulongan"
  - Accessible: focus trap (Dialog provides this), `aria-label`, keyboard navigable buttons
- **IMPORTS**: `Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription` from `@/components/ui/dialog`; `useCourseLanguage` from hook; `Globe` icon from lucide-react
- **PATTERN**: Use Radix Dialog's `onOpenChange` — pass a no-op or filter so only language selection closes it. Set `onPointerDownOutside` and `onEscapeKeyDown` to `e.preventDefault()`.
- **VALIDATE**: `pnpm build`

---

### Task 10: CREATE `src/components/LanguageSwitcher.tsx` — Compact language toggle

- **IMPLEMENT**: A small toggle/button group visible on all building course pages:
  - Shows current language with a globe icon
  - Clicking toggles between `"en"` and `"ceb"`
  - Compact: e.g. `🌐 EN | CEB` with the active one highlighted
  - Uses `useCourseLanguage` hook
- **STYLING**: Match existing Badge/Button styling. Use `variant="outline"` style, small text.
- **PLACEMENT**: This component will be inserted by each course page — typically next to the breadcrumb or in the course hero.
- **VALIDATE**: `pnpm build`

---

### Task 11: UPDATE `src/components/LessonRenderer.tsx` — Consume language context

- **UPDATE**: Add language-aware text resolution:
  - Import `useCourseLanguage` hook (with a try-catch fallback to `"en"` so the renderer still works outside a provider, e.g., in the design course)
  - Create a helper function inside the component: `getText(block, field)` that returns `block[field + '_ceb']` if language is `"ceb"` and the field exists, otherwise falls back to `block[field]`
  - Apply this to every text rendering point:
    - `paragraph`: `getText(block, 'text')`
    - `heading`: `getText(block, 'text')`
    - `list` items: `getItems(block)` — returns `block.items_ceb ?? block.items`
    - `tip`: `getText(block, 'text')`
    - `warning`: `getText(block, 'text')`
    - `step`: `getText(block, 'text')`
    - `youtube` title/caption: `getText(block, 'title')`, `getText(block, 'caption')`
    - `image` alt/caption: `getText(block, 'alt')`, `getText(block, 'caption')`
    - `overview` items: `getItems(block)` — returns `block.items_ceb ?? block.items`
    - `overview` heading "What You'll Learn": use `t('whatYoullLearn', language)`
- **GOTCHA**: The renderer is also used by the design course. Since design lessons won't have `_ceb` fields, fallback to English is automatic. But `useCourseLanguage` will throw if no provider. Use optional context: `useContext(LanguageContext)` directly with a `?? { language: "en" as const }` fallback instead of the hook that throws.
- **VALIDATE**: `pnpm build` — design course pages must still render correctly

---

### Task 12: UPDATE `src/pages/CoursePage.tsx` — Add language provider, dialog, and switcher

- **WRAP**: The entire page content with `<LanguageProvider courseSlug={courseSlug}>` (only when `courseSlug === "building"`)
- **ADD**: `<LanguageDialog />` inside the provider (renders itself conditionally based on `hasChosen`)
- **ADD**: `<LanguageSwitcher />` in the hero section — next to the breadcrumb or in the metadata row
- **TRANSLATE**: Course title, description, badge text, module count text, etc. using `t()` helper and language context
- **CONDITIONAL**: Only apply language features when `courseSlug === "building"`. Design course renders as before.
- **GOTCHA**: The `LanguageProvider` must wrap the returned JSX but only for building. Use a wrapper component or conditional rendering.
- **VALIDATE**: `pnpm build`, then manual: navigate to `/learn/building` — dialog should appear. Navigate to `/learn/design` — no dialog, no switcher.

---

### Task 13: UPDATE `src/pages/ModuleOverviewPage.tsx` — Add language provider and switcher

- **WRAP**: With `<LanguageProvider courseSlug={courseSlug}>` when building course
- **ADD**: `<LanguageSwitcher />` near breadcrumb
- **TRANSLATE**: Module title, description, lesson titles, difficulty label, topic list using language context
- **NO DIALOG**: Dialog only shows on CoursePage (first entry point). ModuleOverviewPage just needs the switcher.
- **VALIDATE**: `pnpm build`

---

### Task 14: UPDATE `src/pages/LessonPage.tsx` — Add language provider and switcher

- **WRAP**: With `<LanguageProvider courseSlug={courseSlug}>` when building course
- **ADD**: `<LanguageSwitcher />` in the breadcrumb bar area
- **TRANSLATE**: Lesson title (h1), "Mark as Complete" button, "Previous"/"Next" buttons, "Lesson X of Y" badge, sidebar lesson titles, "Lessons" sheet title
- **NOTE**: `LessonRenderer` already handles content translation (Task 11), so lesson body content is automatically translated
- **VALIDATE**: `pnpm build`, then manual: open a building lesson, switch language, verify content changes

---

### Task 15: ADD Cebuano translations to `src/data/courses.ts` — Building course metadata

- **UPDATE** `buildingModules` array: Add `title_ceb`, `description_ceb`, `topics_ceb` to each of the 6 module objects
- **UPDATE** `buildingCourse` object: Add `title_ceb`, `subtitle_ceb`, `description_ceb`
- **DO NOT TOUCH** `designModules` or `designCourse` — those stay English-only
- **VALIDATE**: `pnpm build`

---

### Task 16–21: ADD Cebuano translations to building lesson content files

One task per module. For each lesson in the module, add `_ceb` variants to every translatable content block.

**General rules for ALL lesson translations:**
- `text_ceb` for every block that has `text`
- `items_ceb` for every block that has `items`
- `title_ceb` for lessons and youtube blocks
- `caption_ceb` for image/youtube blocks that have captions
- `alt_ceb` for image blocks
- YouTube `videoId` stays the same — videos are English, only the title/caption gets translated
- Image `src` stays the same — images are universal
- Technical terms without common Cebuano equivalents stay in English (e.g., "ricecrete", "formwork", "post-and-beam", "SketchUp", "pH level")
- Use natural conversational Cebuano, not stiff formal Bisaya
- Construction terminology familiar to Visayan builders

### Task 16: UPDATE `src/data/lessons/building/module-1.ts` — Cebuano translations

- 6 lessons, ~127 content blocks
- **GOTCHA**: 2 lessons are spread from `../module-1.ts`. You need to either: (a) add `_ceb` fields to the shared source (affects design course — NO, design has no Cebuano), or (b) override the spread by explicitly adding `content` with `_ceb` fields to the building versions. **Choose (b)**: copy the content array from the shared lesson and add `_ceb` fields, so the building version has its own full content with translations while the design version's shared source stays English-only.
- **VALIDATE**: `pnpm build`

### Task 17: UPDATE `src/data/lessons/building/module-2.ts` — Cebuano translations

- 6 lessons, ~136 content blocks
- All lessons are defined directly (no shared imports)
- **VALIDATE**: `pnpm build`

### Task 18: UPDATE `src/data/lessons/building/module-3.ts` — Cebuano translations

- 6 lessons, ~147 content blocks
- All lessons defined directly
- **VALIDATE**: `pnpm build`

### Task 19: UPDATE `src/data/lessons/building/module-4.ts` — Cebuano translations

- 6 lessons, ~118 content blocks
- **GOTCHA**: 1 lesson spread from `../module-3.ts`. Same strategy as Task 16(b) — copy content and add `_ceb` fields to the building version.
- **VALIDATE**: `pnpm build`

### Task 20: UPDATE `src/data/lessons/building/module-5.ts` — Cebuano translations

- 6 lessons, ~129 content blocks
- All lessons defined directly
- **VALIDATE**: `pnpm build`

### Task 21: UPDATE `src/data/lessons/building/module-6.ts` — Cebuano translations

- 3 lessons, ~27 content blocks
- **GOTCHA**: 2 lessons spread from `../module-6.ts`. Same strategy — copy content and add `_ceb` fields.
- **VALIDATE**: `pnpm build`

---

### Task 22: ADD Cebuano lesson titles to building lesson files

- For every lesson across all 6 building module files, add `title_ceb` field to each `Lesson` object
- These are the lesson titles shown in sidebars, module overview cards, and breadcrumbs
- **VALIDATE**: `pnpm build`

---

## TESTING STRATEGY

### Unit Tests

No test framework is currently configured in this project. Skip automated unit tests. Validation is via TypeScript compilation (`pnpm build`) and manual testing.

### Manual Testing Checklist

1. **First visit to `/learn/building`** — Language dialog appears. Cannot be closed without choosing.
2. **Choose English** — Dialog closes. All content in English. Switcher shows "EN" active.
3. **Switch to Cebuano via switcher** — Content re-renders in Cebuano immediately (no page reload).
4. **Navigate to a module overview** — Module title, description, lesson titles in Cebuano. Switcher visible.
5. **Navigate to a lesson** — Lesson content rendered in Cebuano. Sidebar lesson titles in Cebuano.
6. **Navigate to `/learn/design`** — No dialog, no switcher, all English. Language context does not leak.
7. **Refresh page while on building course** — Language preference persists (no dialog re-shown).
8. **Clear localStorage, revisit `/learn/building`** — Dialog re-appears.
9. **Switch language on lesson page, navigate back to module overview** — Language persists.
10. **Mobile viewport** — Dialog is usable, switcher is visible and tappable.

### Edge Cases

- Missing `_ceb` translation for a block → falls back to English text (no crash)
- User visits `/learn/building/module/b-module-1` directly (deep link) without going through CoursePage first → dialog should still appear OR language defaults to English with switcher available
- Design course lessons that are shared with building course render English-only in design context
- `localStorage` is disabled (private browsing in some browsers) → defaults to English, dialog shows every visit (graceful degradation)

---

## VALIDATION COMMANDS

### Level 1: TypeScript Compilation

```bash
pnpm build
```

Must exit with code 0. Zero type errors.

### Level 2: Lint

```bash
pnpm lint
```

Zero errors (warnings acceptable).

### Level 3: Dev Server Smoke Test

```bash
pnpm dev
```

Open browser. Navigate through:
- `/` (home — unchanged)
- `/learn` (course selection — unchanged)
- `/learn/building` (dialog appears)
- `/learn/building/module/b-module-1` (switcher visible)
- `/learn/building/module/b-module-1/lesson/b-lesson-1` (content renders, switcher works)
- `/learn/design` (no dialog, no switcher)

### Level 4: Production Build Test

```bash
pnpm build && pnpm preview
```

Verify production build works identically to dev.

---

## ACCEPTANCE CRITERIA

- [ ] Language selection dialog appears on first visit to any building course page
- [ ] Dialog cannot be dismissed without choosing a language (no close button, no outside click, no Escape)
- [ ] Language choice stored in `localStorage` and persists across page refreshes and navigation
- [ ] Language switcher visible on all building course pages (CoursePage, ModuleOverviewPage, LessonPage)
- [ ] Switching language re-renders content immediately without page reload
- [ ] All 33 building course lessons have Cebuano translations for all text content blocks
- [ ] Course-level metadata (module titles, descriptions, topics) translated to Cebuano
- [ ] UI strings (buttons, badges, labels) translated to Cebuano
- [ ] Design course is completely unaffected — no dialog, no switcher, no Cebuano fields needed
- [ ] Marketing/home pages are completely unaffected
- [ ] Missing translations fall back to English gracefully (no crashes)
- [ ] `pnpm build` passes with zero errors
- [ ] `pnpm lint` passes with zero errors
- [ ] Accessible: dialog has focus trap, keyboard navigable, proper ARIA labels
- [ ] Mobile-responsive: dialog and switcher work on mobile viewports

---

## COMPLETION CHECKLIST

- [ ] All tasks completed in order (Tasks 1–22)
- [ ] Each task validation passed immediately
- [ ] `pnpm build` succeeds
- [ ] `pnpm lint` succeeds
- [ ] Manual testing confirms all acceptance criteria
- [ ] Design course verified unaffected
- [ ] Home page verified unaffected

---

## NOTES

### Design Decision: `_ceb` suffix vs `translations` map

Chose `_ceb` suffix (e.g., `text_ceb`) over a `translations: { en: "...", ceb: "..." }` map because:
1. **Readability**: Lesson data files are already dense. Flat fields are easier to author and scan than nested objects.
2. **Backward compatibility**: Existing `text` field IS the English value — zero changes to existing content structure.
3. **TypeScript ergonomics**: Optional flat fields are simpler to type-check than generic `Record<CourseLanguage, string>` maps.
4. **Authoring workflow**: Content authors can add `text_ceb` right next to `text` in the same object literal.
5. **Limitation**: If a third language is ever added, this pattern becomes repetitive. But PRD explicitly scopes this to two languages, one course.

### Shared Lessons Strategy

5 of 33 building lessons are spread from shared files (also used by design course). Rather than adding `_ceb` to the shared source (which would clutter design course data with unused fields), we copy the content into building-specific definitions and add `_ceb` there. This slightly increases file size but keeps the design course data clean.

### Translation Quality

The plan includes placeholder Cebuano translations in the UI strings file. **All lesson content translations should be reviewed by a native Cebuano speaker** before launch. Machine-translated Cebuano (especially for construction terminology) may sound unnatural. Technical terms like "ricecrete", "formwork", "post-and-beam" should remain in English where they're industry-standard.

### Provider Placement

The `LanguageProvider` wraps each building course page individually rather than wrapping at the route level in `App.tsx`. This is because:
1. The provider needs `courseSlug` as a prop (to scope localStorage key)
2. `courseSlug` is only available inside the route via `useParams`
3. Wrapping at the individual page level keeps the design course completely isolated

An alternative is creating a wrapper route component, but individual page wrapping is simpler and explicit.

### Confidence Score: 7/10

Architecture and integration are well-understood from codebase patterns. The risk factors are:
- **Translation volume**: ~684 content blocks × Cebuano is the largest single effort
- **Translation quality**: AI-generated Cebuano will need human review
- **Shared lesson handling**: Copying content from shared modules introduces duplication that must stay in sync
