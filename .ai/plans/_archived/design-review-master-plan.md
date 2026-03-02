# BioBuilds Design Review — Master Plan

## Overview

Full-site interactive design review, executed **one zone per session** to avoid context limits. Each session follows the same loop: Screenshot → Feedback → Plan → Execute.

**Visual Direction:** Linear.app minimalism + Airbnb warmth
- **From Linear:** Ultra-clean spacing, purposeful animations, dark mode excellence, monochrome base + single strong accent, minimal UI chrome, sharp typography hierarchy
- **From Airbnb:** Warm tones, photography-driven heroes, rounded/friendly cards, approachable feel, excellent responsive behavior

**Primary Focus:** Visual design & aesthetics (colors, typography, spacing, overall look and feel)

**Feedback Method:** Playwright screenshots at desktop (1440px) + mobile (375px) + dark mode, with inline chat comments from owner

---

## Session Workflow (Same for Every Zone)

```
1. SCREENSHOT — Agent captures the zone at 3 viewports:
   - Desktop light (1440px)
   - Mobile light (375px)
   - Desktop dark (1440px)

2. FEEDBACK — Owner reviews screenshots and comments:
   - "I like X"
   - "I don't like Y — it should feel more like Z"
   - "This color/spacing/font is wrong"
   - "Move this, remove that, add this"

3. PLAN — Agent creates a zone-specific implementation plan:
   - File: `.ai/plans/design-zone-{N}-{zone-name}.md`
   - Contains exact files, line numbers, changes, validation

4. EXECUTE — Agent implements the changes (same session or next):
   - Makes all CSS/component changes
   - Takes "after" screenshots to confirm
   - Owner approves or requests adjustments
```

---

## Zone Schedule

Execute zones **in order, one per session**. Each zone is independent — no cross-zone dependencies except Header/Footer which set the global frame.

| Session | Zone | Route/Location | What to Review |
|---------|------|----------------|----------------|
| **1** | Header & Navigation | Global (all pages) | Logo placement, nav links, sticky scroll behavior, mobile hamburger menu, theme toggle, language switcher, overall nav feel |
| **2** | Hero Section | `/` (top) | Headline typography, video background treatment, overlay colors, CTA buttons, spacing, overall impact |
| **3** | Benefits Section | `/` | Icon card grid, card styling, icon choices, colors, spacing rhythm, hover states |
| **4** | Product Section | `/` | Specs display, photo layout, typography, data presentation, overall section feel |
| **5** | Why Rice Husks | `/` | Comparison table design, statistics presentation, visual storytelling |
| **6** | About Section | `/` | Company narrative, team display, imagery treatment, card design |
| **7** | Media Showcase | `/` | Video cards, gallery layout, thumbnail treatment, playback UI |
| **8** | Testimonials | `/` | Quote styling, card design, layout, attribution treatment |
| **9** | Course Banner | `/` | CTA block design, visual treatment, messaging hierarchy |
| **10** | Contact Section | `/` | Contact info layout, CTA prominence, form design (if any), social links |
| **11** | Footer | Global (all pages) | Link organization, branding, social icons, spacing, dark mode |
| **12** | Course Selection | `/learn` | Course card design, grid layout, visual hierarchy, filtering (if any) |
| **13** | Course Landing | `/learn/:slug` | Course hero, curriculum accordion, outcomes section, CTA placement |
| **14** | Module & Lesson Pages | `/learn/.../module/...` `/learn/.../lesson/...` | Content typography, reading experience, navigation, sidebar, media embeds |

---

## Design Principles for This Review

### What "Linear + Airbnb" Means in Practice

**Layout & Space:**
- Generous whitespace (Linear-level breathing room)
- Content max-width constrained, never edge-to-edge text
- Clear visual hierarchy through size contrast, not decoration
- Grid-based alignment with consistent gutters

**Color:**
- Warm amber/gold accent (existing brand) — used sparingly like Linear uses purple
- Monochrome base (warm neutrals, not cool grays) for most UI
- Photography provides the color richness (Airbnb approach)
- Dark mode should feel as intentional as light mode

**Typography:**
- Inter Variable — clean and legible
- Bold size contrast between headings and body (Linear's sharp hierarchy)
- Generous line height for readability
- Limited weight usage: 400, 500, 600, 700

**Cards & Components:**
- Rounded corners (Airbnb warmth, not sharp Linear edges)
- Subtle shadows or borders, not heavy elevation
- Consistent padding using 4px grid
- Hover states that feel responsive but not distracting

**Animations:**
- Purposeful, not decorative (Linear philosophy)
- Fast: 150-250ms transitions
- Scroll-triggered reveals should be subtle
- Respect `prefers-reduced-motion`

**Photography & Media:**
- Large, high-quality images (Airbnb's photography-first ethos)
- Dark overlays on hero imagery for text contrast
- Consistent aspect ratios across card grids
- Optimized for mobile bandwidth

---

## Files Quick Reference

| File | Role |
|------|------|
| `src/App.tsx` | Routes and layout shell |
| `src/index.css` | Tailwind theme tokens, CSS custom properties |
| `src/components/layout/Header.tsx` | Header/nav |
| `src/components/layout/Footer.tsx` | Footer |
| `src/sections/Hero.tsx` | Hero section |
| `src/sections/Benefits.tsx` | Benefits grid |
| `src/sections/Product.tsx` | Product section |
| `src/sections/WhyRice.tsx` | Why Rice Husks section |
| `src/sections/About.tsx` | About section |
| `src/sections/MediaShowcase.tsx` | Media/video showcase |
| `src/sections/Testimonials.tsx` | Testimonials |
| `src/sections/CourseBanner.tsx` | Course CTA banner |
| `src/sections/Contact.tsx` | Contact section |
| `src/pages/CourseSelectionPage.tsx` | `/learn` |
| `src/pages/CoursePage.tsx` | `/learn/:slug` |
| `src/pages/ModuleOverviewPage.tsx` | Module overview |
| `src/pages/LessonPage.tsx` | Lesson content |
| `.ai/docs/design-principles.md` | Design checklist |
| `.ai/docs/style-guide.md` | Brand tokens |

---

## How to Start a Zone Session

Copy-paste this prompt at the start of each zone session:

```
@design-reviewer Review Zone {N}: {Zone Name}

Context:
- Master plan: `.ai/plans/design-review-master-plan.md`
- Visual direction: Linear.app minimalism + Airbnb.com warmth
- Focus: Visual design & aesthetics

Steps:
1. Start the dev server if not running (pnpm dev)
2. Use Playwright to screenshot the zone at desktop (1440px), mobile (375px), and desktop dark mode
3. Show me the screenshots and ask for my feedback
4. After I give feedback, create the zone plan at `.ai/plans/design-zone-{N}-{zone-name}.md`
5. Implement the changes
6. Take "after" screenshots for my approval
```

---

## Progress Tracker

- [ ] Zone 1: Header & Navigation
- [ ] Zone 2: Hero Section
- [ ] Zone 3: Benefits Section
- [ ] Zone 4: Product Section
- [ ] Zone 5: Why Rice Husks
- [ ] Zone 6: About Section
- [ ] Zone 7: Media Showcase
- [ ] Zone 8: Testimonials
- [ ] Zone 9: Course Banner
- [ ] Zone 10: Contact Section
- [ ] Zone 11: Footer
- [ ] Zone 12: Course Selection Page
- [ ] Zone 13: Course Landing Page
- [ ] Zone 14: Module & Lesson Pages

---

## Notes

- **Context safety:** Each zone is scoped to 1-3 component files max. This keeps sessions well within context limits.
- **Cumulative consistency:** After Zone 1 (Header) and Zone 11 (Footer) are done, those global elements frame all subsequent zone reviews accurately.
- **Dark mode:** Reviewed in every zone, not as a separate pass.
- **Responsive:** Desktop + mobile captured in every zone, not as a separate pass.
- **After all 14 zones:** Do one final full-site walkthrough to catch cross-zone inconsistencies.
