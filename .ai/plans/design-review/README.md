# BioBuilds Design Review — Master Plan

## Overview

A full-site interactive design review, organized into **14 zones** (one per session). Each zone is self-contained: the `@design-reviewer` agent reviews code + live DOM, takes snapshots, and produces findings. The owner validates visuals in their own browser. Changes are implemented only after approval.

**Visual Direction:** Linear.app minimalism + Airbnb warmth
- **From Linear:** Ultra-clean spacing, purposeful animations, dark mode excellence, monochrome base + single strong accent, minimal UI chrome, sharp typography hierarchy
- **From Airbnb:** Warm tones, photography-driven heroes, rounded/friendly cards, approachable feel, excellent responsive behavior

**Primary Focus:** Visual design & aesthetics (colors, typography, spacing, overall look and feel)

---

## Pre-Flight: Reference Document Validation

Before any zone review begins, the agent **must** read and confirm it has loaded these documents. This is non-negotiable — the research in these docs is the foundation of every review.

| # | Document | Path | What It Contains |
|---|----------|------|------------------|
| 1 | **Design Principles** | `.ai/docs/design-principles.md` | Full design checklist — visual hierarchy, accessibility, responsive, interactions |
| 2 | **Style Guide** | `.ai/docs/style-guide.md` | Brand tokens — colors (oklch), typography (Inter), spacing (4px), radii, components |
| 3 | **S-Tier Design Checklist** | `.ai/docs/design-review/design-principles-example.md` | Comprehensive checklist from Stripe/Airbnb/Linear standards |
| 4 | **Design Review Agent Reference** | `.ai/docs/design-review/design-review-agent.md` | Detailed review phases and methodology |
| 5 | **Quick Visual Check Method** | `.ai/docs/design-review/design-review-claude-md-snippet.md` | Post-implementation verification workflow |

The agent's first action in every session must be to read the zone plan file AND at minimum docs #1 and #2. The agent must include a "Docs Loaded" confirmation at the top of every review report:

```markdown
### Pre-Flight Check ✓
- [x] Zone plan: `.ai/plans/design-review/zone-{N}-{name}.md`
- [x] Design principles: `.ai/docs/design-principles.md`
- [x] Style guide: `.ai/docs/style-guide.md`
- [x] S-Tier checklist: `.ai/docs/design-review/design-principles-example.md` (if checking design system foundations)
- [x] Agent reference: `.ai/docs/design-review/design-review-agent.md` (if checking review methodology)
```

---

## Session Workflow (Same for Every Zone)

```
1. PRE-FLIGHT — Agent reads zone plan + reference docs, confirms loaded
2. SNAPSHOT — Agent navigates to the zone and captures browser_snapshot at:
   - Desktop (1440px)
   - Mobile (375px)
   - Desktop dark mode (1440px)
3. CODE REVIEW — Agent reads component files, checks:
   - Semantic HTML, ARIA, keyboard nav
   - Design token usage (no hardcoded colors)
   - Responsive behavior at breakpoints
   - Dark mode support
4. FINDINGS — Agent produces a structured report (see Report Format below)
5. FEEDBACK — Owner reviews in their browser, provides comments
6. IMPLEMENT — Agent makes changes based on approved findings
7. VALIDATE — Agent re-snapshots to confirm changes, owner approves
```

---

## Report Format

Every zone review must produce a report in this format:

```markdown
### Pre-Flight Check ✓
[Confirmation of docs loaded]

### Design Review: Zone {N} — {Zone Name}

**Overall Assessment:**
[Positive opening — what's working well]

**Design System Compliance:**
[How well the zone follows design-principles.md and style-guide.md]

### Findings

#### Blockers
- [Problem + Evidence from snapshot + Which design principle it violates]

#### High-Priority
- [Problem + Evidence + Principle]

#### Medium-Priority / Suggestions
- [Problem + Principle]

#### Nitpicks
- Nit: [Problem]

### Recommended Changes
[Specific changes to implement, grouped by file]
```

---

## Zone Schedule

Execute zones **in order, one per session**. Start with Header/Footer (zones 1 & 11) to set the global frame, then proceed through the homepage and course pages.

| Zone | Route | Files | What to Review |
|------|-------|-------|----------------|
| **1** | All pages | `Header.tsx`, `Logo.tsx`, `ThemeToggle.tsx` | Navigation, sticky scroll, mobile menu, theme toggle |
| **2** | `/` | `Hero.tsx` | Headline, video background, overlay, CTAs, dark hero |
| **3** | `/` | `Benefits.tsx` | Icon card grid, spacing, hover states |
| **4** | `/` | `Product.tsx` | Specs display, carousel, data presentation |
| **5** | `/` | `WhyRice.tsx` | Comparison table, stats, visual storytelling |
| **6** | `/` | `About.tsx` | Company narrative, card design, dark variant |
| **7** | `/` | `MediaShowcase.tsx`, `video-card.tsx` | Video cards, grid layout, thumbnails |
| **8** | `/` | `Testimonials.tsx` | Quote styling, semantics, layout |
| **9** | `/` | `CourseBanner.tsx` | CTA block, visual treatment |
| **10** | `/` | `Contact.tsx` | Contact form, info layout, social links |
| **11** | All pages | `Footer.tsx` | Links, branding, social icons, dark mode |
| **12** | `/learn` | `CourseSelectionPage.tsx`, `CourseCard.tsx` | Course cards, hero, visual hierarchy |
| **13** | `/learn/:slug` | `CoursePage.tsx`, `CourseModuleCard.tsx` | Course hero, curriculum, outcomes |
| **14** | `/learn/.../module/...`, `/learn/.../lesson/...` | `ModuleOverviewPage.tsx`, `LessonPage.tsx`, `LessonRenderer.tsx` | Content typography, navigation, reading experience |

---

## How to Start a Zone Session

```
@design-reviewer Review Zone {N}: {Zone Name}

Context:
- Zone plan: `.ai/plans/design-review/zone-{N}-{name}.md`
- Visual direction: Linear.app minimalism + Airbnb.com warmth
- Focus: Visual design & aesthetics

Steps:
1. Read the zone plan file and reference docs (pre-flight check)
2. Start the dev server if not running (pnpm dev)
3. Navigate to the zone route(s) with Playwright
4. Capture browser_snapshot at desktop (1440px), mobile (375px), desktop dark mode
5. Review the component code for design system compliance
6. Produce findings report with the standard structure
7. After I give feedback, implement approved changes
8. Re-snapshot to confirm
```

---

## Known Issues from Codebase Audit

These issues were identified before the review started. Zone reviews should verify and address them:

| Issue | Affected Files | Zone |
|-------|---------------|------|
| Hardcoded `neutral-900/800/700` gradient in hero | `Hero.tsx` | 2 |
| Hardcoded `bg-white/10 text-white` badges in dark heros | `Hero.tsx`, `About.tsx`, `CourseSelectionPage.tsx`, `CoursePage.tsx` | 2, 6, 12, 13 |
| Hardcoded `neutral-300/400/600` text on dark heroes | `CourseSelectionPage.tsx`, `CoursePage.tsx` | 12, 13 |
| `About.tsx` dark variant badge uses `bg-white/10` | `About.tsx` | 6 |
| No scroll animations on several sections | Multiple | All |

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
- [ ] Final: Cross-zone consistency walkthrough

---

## Context Budget Rules

To avoid 413 "Request body too large" errors:

1. **Prefer `browser_snapshot` over screenshots** — Snapshots are text (~500 tokens). Screenshots are base64 images (~10,000+ tokens each). Only screenshot when the user explicitly asks.
2. **One zone per session** — Never combine zones into a single session.
3. **Load reference docs on demand** — Read design-principles.md and style-guide.md at start. Only read the S-Tier checklist or agent reference docs when checking specific areas.
4. **Max 3-4 Playwright calls per viewport** — Navigate, snapshot, resize, snapshot. Don't chain dozens of interactions.
