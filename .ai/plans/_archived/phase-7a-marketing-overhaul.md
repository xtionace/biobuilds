# Feature: Phase 7A — Home Page Marketing Overhaul

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Transform the BioBuilds home page from functional-but-utilitarian to visually compelling. This sub-phase creates the scroll animation foundation used by all subsequent phases, then applies it to every home page section. It also redesigns the Contact section with a form, adds a Testimonials section for social proof, and enhances visual storytelling throughout.

## User Story

As a Philippine builder, contractor, or eco-conscious homeowner visiting biobuildsystems.com  
I want to see a professional, visually rich home page that demonstrates credibility  
So that I trust BioBuilds as a serious company and feel motivated to explore courses

## Problem Statement

The home page loads statically with no animations or micro-interactions. The Contact section is sparse (3 info cards duplicating the footer). There's no social proof (testimonials/trust signals). Marketing sections are text-heavy with minimal visual storytelling. The About section uses hardcoded dark colors that break in dark mode.

## Solution Statement

Create a reusable scroll animation system (hook + wrapper component), then apply it across all home page sections. Redesign the Contact section with a form. Add a Testimonials section. Enhance Benefits, Product, WhyRice, About, and CourseBanner sections with animations, hover effects, and visual polish.

## Feature Metadata

**Feature Type**: Enhancement (visual overhaul)  
**Estimated Complexity**: Medium-High  
**Primary Systems Affected**: All home page sections, HomePage.tsx, new hooks/components  
**Dependencies**: No new npm packages required. Uses existing shadcn/ui components (Input, Label, Textarea, Badge, Card, Button).

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

**Design System (READ FIRST):**
- `.ai/docs/design-principles.md` — Full design checklist, color/spacing/typography rules
- `.ai/docs/style-guide.md` — Brand tokens, oklch color system, type scale, spacing system

**CSS & Theme:**
- `src/index.css` (142 lines) — All CSS custom properties, theme tokens for light/dark mode, base styles. The warm amber primary is `oklch(0.588 0.103 80)` in light, `oklch(0.65 0.10 80)` in dark. Neutrals use hue 75°.

**Core Layout:**
- `src/components/Section.tsx` (35 lines) — Section wrapper with 3 variants: `default` (bg-background), `muted` (bg-muted), `dark` (bg-neutral-900 — **this is hardcoded and should be fixed in Phase 7D**). Uses `cn()` from `@/lib/utils`.
- `src/pages/HomePage.tsx` (25 lines) — Composes sections in order: Hero → Benefits → CourseBanner → Product → WhyRice → About → Contact. Uses `usePageTitle()` hook.

**Sections to Modify:**
- `src/sections/Benefits.tsx` (111 lines) — 8 benefit cards in 4-col grid. Inline `benefits` data array with Lucide icons. Uses `Card`, `CardHeader`, `CardTitle`, `CardDescription`.
- `src/sections/Product.tsx` (268 lines) — Carousel with scroll buttons, 3 manufacturing steps, 3 product specs, 6 use case icons. Has `scrollRef` for carousel scrolling.
- `src/sections/About.tsx` (97 lines) — Uses Section `dark` variant. **Hardcoded colors**: `bg-neutral-800`, `border-neutral-700`, `text-neutral-100`, `text-neutral-300`. These need theme tokens.
- `src/sections/Contact.tsx` (83 lines) — 3 info cards (Phone, Email, Location). Uses Section `muted` variant. Very sparse — needs complete redesign.
- `src/sections/WhyRice.tsx` (208 lines) — Stats grid (4 cards), comparison table, "Why Not Hemp?" callout, CTA. Uses `cn()` for conditional winner highlighting.
- `src/sections/CourseBanner.tsx` (31 lines) — Dark gradient banner. Uses raw `<section>` not the `<Section>` component. Hardcoded `bg-gradient-to-r from-neutral-900`.
- `src/sections/MediaShowcase.tsx` (62 lines) — 4 VideoCards in grid. Already functional — just needs repositioning in page order.

**Existing Hooks (follow pattern):**
- `src/hooks/useTheme.ts` (10 lines) — Simple context hook: `useContext(ThemeContext)`, throws if outside provider. Follow this pattern for new hooks.
- `src/hooks/usePageTitle.ts` — Sets document title.

**Utilities:**
- `src/lib/utils.ts` (6 lines) — Only has `cn()` (clsx + twMerge). New utilities go here.

**shadcn/ui Components Available:**
- `src/components/ui/input.tsx` — Input component
- `src/components/ui/label.tsx` — Label component  
- `src/components/ui/textarea.tsx` — Textarea component
- `src/components/ui/card.tsx` — Card, CardHeader, CardContent, CardTitle, CardDescription
- `src/components/ui/badge.tsx` — Badge component
- `src/components/ui/button.tsx` — Button component

### New Files to Create

- `src/hooks/useScrollAnimation.ts` — Intersection Observer hook for scroll-triggered animations
- `src/components/ui/animated-section.tsx` — Wrapper component using the hook
- `src/sections/Testimonials.tsx` — New social proof section with placeholder content

### Relevant Documentation

- [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) — For scroll-triggered visibility detection
- [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) — Must respect user motion preferences
- [Tailwind CSS Transitions](https://tailwindcss.com/docs/transition-property) — `transition-all`, `duration-*`, `ease-*`
- [FormSubmit.co](https://formsubmit.co/) — Zero-dependency form backend: `action="https://formsubmit.co/email"` with POST method

### Patterns to Follow

**Hook Pattern (from `src/hooks/useTheme.ts`):**
```typescript
import { useContext } from "react"
import { ThemeContext } from "@/lib/theme-context"

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider")
  return ctx
}
```

**Section Heading Pattern (from Benefits.tsx, WhyRice.tsx, etc.):**
```tsx
<div className="text-center">
  <Badge variant="secondary" className="mb-4">Tag Label</Badge>
  <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Section Title</h2>
  <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">Description text...</p>
</div>
```

**Card Pattern (from Benefits.tsx):**
```tsx
<Card key={item.title}>
  <CardHeader>
    <item.icon className="mb-2 size-8 text-primary" />
    <CardTitle>{item.title}</CardTitle>
    <CardDescription>{item.description}</CardDescription>
  </CardHeader>
</Card>
```

**Import Conventions:**
- Path alias: `@/` maps to `src/`
- Lucide icons: `import { IconName } from "lucide-react"`
- shadcn/ui: `import { Component } from "@/components/ui/component-name"`
- Hooks: `import { useHook } from "@/hooks/useHook"`

**Naming Conventions:**
- Components: PascalCase files (`AnimatedSection.tsx` → NOT `animated-section.tsx` for components, BUT shadcn/ui files use kebab-case)
- Actually, for `src/components/ui/` files, use kebab-case (matching existing: `video-card.tsx`, `button.tsx`)
- Hooks: `use` prefix, camelCase (`useScrollAnimation.ts`)
- Sections: PascalCase, singular noun (`Testimonials.tsx`)

---

## IMPLEMENTATION PLAN

### Phase 1: Animation Foundation (Tasks A1-A2)
Create the reusable scroll animation hook and wrapper component that all sections will use.

### Phase 2: Section Enhancements (Tasks A3, A4, A5, A10)
Apply animations and visual improvements to Benefits, Product, About, and WhyRice sections.

### Phase 3: New Content (Tasks A6, A7, A8)
Redesign Contact with form, create Testimonials section, enhance CourseBanner.

### Phase 4: Integration (Task A9)
Reorder sections on HomePage and integrate Testimonials.

---

## STEP-BY-STEP TASKS

> **IMPORTANT**: Execute every task in order, top to bottom.  
> All changes must work in both light and dark mode.

### Task A1: CREATE `src/hooks/useScrollAnimation.ts` — Intersection Observer hook

- **IMPLEMENT**: Custom hook that returns a `ref` and `isVisible` boolean.
  - Uses `IntersectionObserver` with configurable `threshold` (default `0.1`) and `rootMargin` (default `"0px"`).
  - On intersection, sets `isVisible` to `true` and disconnects the observer (animate once, not toggle).
  - Checks `window.matchMedia("(prefers-reduced-motion: reduce)")` — if user prefers reduced motion, immediately returns `isVisible: true` (no animation delay).
  - Cleans up observer in `useEffect` return.
  - Type signature: `function useScrollAnimation(options?: { threshold?: number; rootMargin?: string }): { ref: React.RefObject<HTMLDivElement | null>; isVisible: boolean }`
- **PATTERN**: Follow `src/hooks/useTheme.ts` structure — simple, single-purpose hook
- **IMPORTS**: `import { useEffect, useRef, useState } from "react"`
- **VALIDATE**: `pnpm build` succeeds, no type errors

### Task A2: CREATE `src/components/ui/animated-section.tsx` — Scroll animation wrapper

- **IMPLEMENT**: A wrapper component that applies CSS transition classes based on `useScrollAnimation`.
  - Props:
    - `direction`: `"up" | "left" | "right" | "fade"` (default `"up"`)
    - `delay`: number (ms, default `0`)
    - `duration`: number (ms, default `600`)
    - `className`: optional string
    - `children`: ReactNode
  - Renders a `<div>` with:
    - `transition-all` and `ease-out` base classes
    - Dynamic `style={{ transitionDuration: '${duration}ms', transitionDelay: '${delay}ms' }}`
    - When NOT visible: `opacity-0` + transform based on direction:
      - `"up"` → `translate-y-8`
      - `"left"` → `translate-x-8`
      - `"right"` → `-translate-x-8`
      - `"fade"` → no transform, just opacity
    - When visible: `opacity-100 translate-y-0 translate-x-0`
  - Uses `cn()` from `@/lib/utils` for class merging
- **PATTERN**: Compose with existing `<Section>` — AnimatedSection wraps content INSIDE Section
- **IMPORTS**: `import { cn } from "@/lib/utils"`, `import { useScrollAnimation } from "@/hooks/useScrollAnimation"`
- **VALIDATE**: `pnpm build` succeeds

### Task A3: UPDATE `src/sections/Benefits.tsx` — Visual redesign with animations

- **IMPLEMENT**:
  - Import `AnimatedSection` from `@/components/ui/animated-section`
  - Wrap the section header `<div className="text-center">` in `<AnimatedSection>`
  - Wrap each `<Card>` in `<AnimatedSection>` with staggered delays: row 1 (indices 0-3) at `delay={i * 100}`, row 2 (indices 4-7) at `delay={(i - 4) * 100 + 200}`
  - Add to each Card: `hover:-translate-y-1 hover:shadow-lg transition-all duration-300`
  - Add a subtle border transition: `border border-transparent hover:border-primary/20`
  - Make icon containers larger: change `size-8` to `size-12` on the icon, and wrap in a rounded container `<div className="mb-3 flex size-14 items-center justify-center rounded-xl bg-primary/10">`
  - Add a placeholder image area above each card icon — a `h-28 rounded-t-lg bg-muted/60 flex items-center justify-center` area with the icon centered at `size-10 text-muted-foreground/40`
  - Move the existing icon in CardHeader below this placeholder area
  - Keep the `benefits` data array inline as-is
- **GOTCHA**: Card needs structural change — add the image placeholder before CardHeader. The Card component wraps children, so add a div before CardHeader.
- **VALIDATE**: Visual check at desktop (1440px) and mobile (375px), both light/dark mode

### Task A4: UPDATE `src/sections/Product.tsx` — Carousel dots and animations

- **IMPLEMENT**:
  - Add pagination dots below the carousel:
    - Track `activeIndex` state via `IntersectionObserver` on each carousel item, OR via scroll position calculation
    - Render dots as: `<div className="flex justify-center gap-2 mt-4">` with each dot being a `<button>` of `size-2.5 rounded-full transition-colors` that is `bg-primary` when active, `bg-muted-foreground/30` otherwise
    - Clicking a dot scrolls to that item
  - Add keyboard navigation: attach `onKeyDown` to the carousel container for left/right arrow keys when focused. Add `tabIndex={0}` and `role="region"` with `aria-label="Product photo gallery"`.
  - Add `aria-label="Previous image"` and `aria-label="Next image"` to the arrow buttons (update existing `aria-label` values)
  - Wrap the "How They're Made", "Product Specifications", and "Where To Use" sub-sections each in `<AnimatedSection>`
  - Import `AnimatedSection` from `@/components/ui/animated-section`
- **GOTCHA**: Scroll position tracking: use an `IntersectionObserver` on each image div with `threshold: 0.5` inside the scroll container. Or calculate from `scrollLeft / (scrollWidth - clientWidth)` on scroll event (throttle with `requestAnimationFrame`).
- **VALIDATE**: Dots update on scroll, keyboard arrows work, animations trigger on scroll

### Task A5: UPDATE `src/sections/About.tsx` — Theme-aware colors + animations

- **IMPLEMENT**:
  - Replace ALL hardcoded color classes with theme tokens:
    - Cards: `border-neutral-700 bg-neutral-800 text-neutral-100` → `bg-card text-card-foreground border` (the Section `dark` variant provides the dark background)
    - Card titles: `text-neutral-100` → remove (inherits from card-foreground)
    - Card body text: `text-neutral-300` → `text-muted-foreground`
    - Section subtitle: `text-neutral-300` → `text-muted-foreground`
    - "Why We Exist" body: `text-neutral-300` → `text-muted-foreground`
    - Badge: `bg-white/10 text-white hover:bg-white/20` → keep as-is since it's on the dark Section variant and these work
  - Add team/location photo placeholders: a 2-col grid between the mission/vision cards and the "Why We Exist" text:
    ```tsx
    <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
      <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted/10 border border-border/20">
        <span className="text-sm text-muted-foreground/60">Team photo</span>
      </div>
      <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-muted/10 border border-border/20">
        <span className="text-sm text-muted-foreground/60">Location / factory photo</span>
      </div>
    </div>
    ```
  - Wrap each content block in `<AnimatedSection>`: header, cards grid, photos, story, CTA
  - Import `AnimatedSection` from `@/components/ui/animated-section`
- **GOTCHA**: The Section `dark` variant uses `bg-neutral-900` which is also hardcoded, but that fix belongs to Phase 7D (Task D4). For now, just fix the INNER content colors.
- **VALIDATE**: Check both light and dark mode. In dark mode, the About section should still be visually distinct (darker than page bg) with readable card content.

### Task A6: REDESIGN `src/sections/Contact.tsx` — Contact form + info layout

- **IMPLEMENT**: Complete rewrite with split layout:
  - **LEFT side (form, ~60% on desktop):**
    - Form with `action="https://formsubmit.co/sales@biobuildsystems.com"` and `method="POST"`
    - Add hidden honeypot: `<input type="text" name="_honey" className="hidden" />`
    - Add hidden redirect: `<input type="hidden" name="_next" value="https://biobuildsystems.com/#contact" />`
    - Fields using shadcn components:
      - `<Label htmlFor="name">Name</Label>` + `<Input id="name" name="name" required placeholder="Your name" />`
      - `<Label htmlFor="email">Email</Label>` + `<Input id="email" name="email" type="email" required placeholder="you@example.com" />`
      - `<Label htmlFor="message">Message</Label>` + `<Textarea id="message" name="message" required rows={5} placeholder="Tell us about your project..." />`
      - `<Button type="submit" size="lg" className="w-full sm:w-auto">Send Message</Button>`
    - Add client-side validation via HTML5 `required` and `type="email"` attributes (no JS validation needed initially)
  - **RIGHT side (info, ~40% on desktop):**
    - Keep existing phone, email, location cards but in a stacked vertical layout
    - Add social media placeholders: Facebook, Instagram icons (use Lucide `Facebook`, and for Instagram use a generic approach — Lucide doesn't have Instagram, so use `Globe` or `ExternalLink` with text label). Actually check Lucide: `Instagram` IS available. Use `Facebook` and `Instagram` from lucide-react.
    - Add map placeholder: `<div className="aspect-[4/3] rounded-xl bg-muted/60 border border-dashed border-muted-foreground/30 flex items-center justify-center">` with MapPin icon and "Google Maps embed" text
  - Layout: `grid grid-cols-1 gap-8 lg:grid-cols-5` with form in `lg:col-span-3` and info in `lg:col-span-2`
  - Wrap in `<AnimatedSection>`
  - Import `AnimatedSection`, `Input`, `Label`, `Textarea` from their respective paths
- **IMPORTS**: 
  ```tsx
  import { Phone, Mail, MapPin, Send, Facebook, Instagram } from "lucide-react"
  import { Input } from "@/components/ui/input"
  import { Label } from "@/components/ui/label"
  import { Textarea } from "@/components/ui/textarea"
  import { AnimatedSection } from "@/components/ui/animated-section"
  ```
- **GOTCHA**: `Facebook` and `Instagram` may not exist in Lucide. Run `pnpm build` to check. If not available, use generic icons or omit social links.
- **VALIDATE**: Form renders, required validation works (try submitting empty), responsive at 375px (stacked), 1024px+ (side-by-side)

### Task A7: CREATE `src/sections/Testimonials.tsx` — Social proof section

- **IMPLEMENT**: New section with:
  - Use Section `variant="muted"`
  - Section header: Badge "What People Say" + H2 "Trusted by Builders" + subtitle
  - 3 testimonial cards in `grid grid-cols-1 gap-6 md:grid-cols-3`:
    - Each card is a `<Card>` with:
      - Large quote icon: `<Quote className="size-8 text-primary/20" />` (import `Quote` from lucide-react)
      - Placeholder quote text (2-3 sentences about BioBuilds)
      - `<Separator className="my-4" />`
      - Author name (bold), role (muted), location (muted, smaller)
      - 5 filled stars: map 5 items of `<Star className="size-4 fill-primary text-primary" />`
    - Wrap each card in `<AnimatedSection direction="up" delay={i * 150}>`
  - Below cards: a "Trusted Partners" strip:
    - `<div className="mt-12 flex flex-wrap items-center justify-center gap-8">`
    - 4 placeholder boxes: `<div className="flex h-12 w-32 items-center justify-center rounded-lg bg-background border text-xs text-muted-foreground">Partner Logo</div>`
  - Placeholder data:
    ```typescript
    const testimonials = [
      {
        quote: "BioBuilds eco blocks transformed how we approach sustainable construction. The thermal performance alone is worth the switch.",
        author: "Juan D.",
        role: "General Contractor",
        location: "Cebu City",
      },
      {
        quote: "We saved significantly on material and labor costs while building a home that stays cool in the tropical heat. Highly recommend.",
        author: "Maria S.",
        role: "Homeowner",
        location: "Negros Occidental",
      },
      {
        quote: "As an architect, I'm always looking for sustainable materials that don't compromise on quality. BioBuilds delivers on both fronts.",
        author: "Carlos R.",
        role: "Architect",
        location: "Manila",
      },
    ]
    ```
- **IMPORTS**:
  ```tsx
  import { Quote, Star } from "lucide-react"
  import { Section } from "@/components/Section"
  import { Card, CardContent } from "@/components/ui/card"
  import { Badge } from "@/components/ui/badge"
  import { Separator } from "@/components/ui/separator"
  import { AnimatedSection } from "@/components/ui/animated-section"
  ```
- **PATTERN**: Follow existing section heading pattern (Badge → H2 → p in centered div)
- **VALIDATE**: Check light/dark mode, 3-col on desktop, 1-col on mobile

### Task A8: UPDATE `src/sections/CourseBanner.tsx` — Visual enhancement

- **IMPLEMENT**:
  - Add a subtle CSS gradient mesh background effect using pseudo-element or additional divs:
    - A radial gradient blob at low opacity: add a `<div className="absolute inset-0 overflow-hidden">` with 2 positioned gradient blobs:
      ```tsx
      <div className="absolute -top-1/2 -right-1/4 size-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-1/2 -left-1/4 size-96 rounded-full bg-primary/5 blur-3xl" />
      ```
    - Add `relative` to the `<section>` and `relative z-10` to the content div
  - Add an illustration placeholder on the right side (visible on md+ screens):
    - `<div className="hidden md:flex size-48 shrink-0 items-center justify-center rounded-2xl bg-white/5 border border-white/10">` with text "Course illustration"
  - Wrap content in `<AnimatedSection>`
  - Add a subtle glow on "Free Courses" label: `text-primary drop-shadow-[0_0_8px_oklch(0.588_0.103_80/0.4)]` (or just `text-primary` if the drop-shadow is too much)
- **IMPORTS**: `import { AnimatedSection } from "@/components/ui/animated-section"`
- **VALIDATE**: Check light/dark mode appearance. Blobs should be very subtle.

### Task A9: UPDATE `src/pages/HomePage.tsx` — Add Testimonials + reorder sections

- **IMPLEMENT**:
  - Import `Testimonials` from `@/sections/Testimonials`
  - Import `MediaShowcase` from `@/sections/MediaShowcase` (already imported? Check — it's currently NOT in HomePage.tsx, so add the import)
  - New section order:
    ```tsx
    <Hero />
    <Benefits />
    <MediaShowcase />
    <CourseBanner />
    <Product />
    <WhyRice />
    <Testimonials />
    <About />
    <Contact />
    ```
  - This means adding `MediaShowcase` and `Testimonials` imports. MediaShowcase is already a component at `src/sections/MediaShowcase.tsx`.
- **GOTCHA**: Check if MediaShowcase is already imported in HomePage.tsx — based on the current file, it is NOT. Add the import.
- **VALIDATE**: Full page loads without errors, section flow is logical (Hero → Benefits → Videos → CTA banner → Product detail → Why Rice → Social proof → About → Contact)

### Task A10: UPDATE `src/sections/WhyRice.tsx` — Table and animation polish

- **IMPLEMENT**:
  - Add alternating row backgrounds: on `<tr>`, add class `even:bg-muted/30`
  - Add hover state on data rows: `hover:bg-muted/50 transition-colors`
  - Add a checkmark icon in the winning eco column: when `row.winner === "eco"`, prepend `<Check className="inline size-4 mr-1" />` before the eco block text. Import `Check` from lucide-react.
  - Wrap the "Why Not Hemp?" callout in a more card-like style: add `<HelpCircle>` icon above the title, change the container classes to have an icon, center-aligned.
  - Wrap each content block in AnimatedSection: the header, stats grid, comparison table div, hemp callout, and CTA
  - Import `AnimatedSection` from `@/components/ui/animated-section`
  - Import `Check, HelpCircle` from lucide-react (Check may already be unused but Lucide has it)
- **GOTCHA**: The table must still be horizontally scrollable on mobile. Don't remove the `overflow-x-auto` wrapper.
- **VALIDATE**: Table readability on mobile (scroll still works), check icons render in correct cells

---

## TESTING STRATEGY

### Visual Testing (Primary)
- Take full-page screenshots of the home page at 1440px and 375px width
- Verify light mode and dark mode for each viewport
- Check that scroll animations trigger when sections enter viewport
- Verify no layout shifts from animations

### Functional Testing
- Contact form: fill in all fields, verify HTML5 validation triggers on empty required fields
- Carousel dots: click each dot, verify scroll position
- Carousel keyboard: focus carousel, press left/right arrows
- All anchor links from header still scroll to correct sections
- MediaShowcase videos still play on click

### Regression Testing
- `pnpm build` succeeds with zero errors
- `pnpm lint` passes
- No console errors on any page
- Existing pages (Course, Module, Lesson) unaffected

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
2. Navigate to `/` (home page)
3. Take full page screenshot at 1440px width (light mode)
4. Toggle dark mode, retake screenshot
5. Resize to 375px, retake both modes
6. Scroll through page to verify animation triggers
7. Test contact form submission
8. Test carousel dots and keyboard nav

---

## ACCEPTANCE CRITERIA

- [ ] `useScrollAnimation` hook works with Intersection Observer and respects `prefers-reduced-motion`
- [ ] `AnimatedSection` wrapper applies fade/slide transitions
- [ ] Benefits cards have hover effects (`-translate-y-1`, shadow) and staggered scroll animations
- [ ] Benefits cards have image/illustration placeholder areas
- [ ] Product carousel has pagination dots that update on scroll
- [ ] Product carousel supports keyboard navigation (left/right arrows)
- [ ] About section uses theme tokens (no hardcoded neutral colors on inner content)
- [ ] About section has team/location photo placeholders
- [ ] Contact section has a working form with Name, Email, Message fields
- [ ] Contact section has social media link placeholders
- [ ] Contact form has proper labels, required validation, honeypot spam protection
- [ ] Testimonials section exists with 3 placeholder cards and partner logo strip
- [ ] CourseBanner has subtle gradient mesh effect and illustration placeholder
- [ ] WhyRice table has alternating rows, hover states, and checkmark icons
- [ ] MediaShowcase is positioned after Benefits in section order
- [ ] Testimonials is positioned between WhyRice and About
- [ ] All animations respect `prefers-reduced-motion`
- [ ] `pnpm build` succeeds with zero errors
- [ ] Dark mode works correctly on all modified sections
- [ ] No horizontal scroll at 375px

---

## COMPLETION CHECKLIST

- [ ] Task A1: useScrollAnimation hook created
- [ ] Task A2: AnimatedSection wrapper created
- [ ] Task A3: Benefits section redesigned
- [ ] Task A4: Product carousel enhanced
- [ ] Task A5: About section theme-aware
- [ ] Task A6: Contact section redesigned with form
- [ ] Task A7: Testimonials section created
- [ ] Task A8: CourseBanner enhanced
- [ ] Task A9: HomePage reordered with new sections
- [ ] Task A10: WhyRice table polished
- [ ] All validation commands pass
- [ ] Dark mode verified on all sections
- [ ] Mobile responsive verified

---

## NOTES

### Design Decisions

1. **CSS-only animations** — Intersection Observer + CSS transitions. No framer-motion dependency.
2. **FormSubmit.co for contact form** — Zero dependency, works via HTML `action` attribute with POST. Includes honeypot spam protection. Can upgrade to Web3Forms/Formspree later.
3. **Placeholder strategy** — All image slots use muted boxes with descriptive text. Makes it obvious what needs real assets.
4. **Testimonial placeholders** — Real testimonials come later. Layout is established now.
5. **MediaShowcase repositioned** — Moving it after Benefits adds visual variety (video content) before the text-heavy Product section.

### Risk Assessment

| Risk | Mitigation |
|------|------------|
| Lucide missing `Facebook`/`Instagram` icons | Check at build time; fall back to generic icons |
| Animation performance on mobile | `prefers-reduced-motion`, CSS transforms only (GPU-accelerated) |
| FormSubmit.co rate limits | Acceptable for low-traffic marketing site |
| Dark mode regressions in About | Test both modes after every change |

### What This Plan Does NOT Cover (Deferred to 7D)

- Fixing Section component's hardcoded `dark` variant (Task D4)
- Header glassmorphism and active link (Task D1)
- Footer theme-aware colors and social links (Task D2)

**Confidence Score: 8/10** — High confidence. All patterns documented, no new dependencies, each task is atomic.
