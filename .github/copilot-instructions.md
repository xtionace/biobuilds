# BioBuilds — Copilot Project Instructions

## Project Overview

BioBuilds is a marketing and educational website for a Philippines-based company producing eco-friendly building blocks from rice husks and lime. Static site — no backend, no forms, no API.

**Tech stack**: React 19, Vite 7, TypeScript, Tailwind CSS 4, shadcn/ui, pnpm

## Key References

| Document | Purpose |
|----------|---------|
| `.ai/docs/design-principles.md` | Design checklist — visual hierarchy, accessibility, responsive, interactions |
| `.ai/docs/style-guide.md` | Brand tokens — colors, typography, spacing, border radii, component patterns |
| `.ai/PRD.md` | Product requirements — site goals, pages, content strategy |
| `.ai/reference/react-frontend-best-practices.md` | Component patterns, styling, project organization |

## Design System

- **Color palette**: Warm amber/gold primary (oklch hue 80°), warm-tinted neutrals (hue 75°). Never use cool blue grays.
- **Typography**: Inter Variable — sole font family. Use the defined type scale and weights.
- **Spacing**: 4px base unit. All spacing in multiples: 4, 8, 12, 16, 24, 32, 48, 64px.
- **Components**: shadcn/ui (`new-york-v4` style) with Lucide icons.
- **Responsive**: Mobile-first. Base → `md:` (768px) → `lg:` (1024px).
- **Dark mode**: Full support via `.dark` class. Always verify both themes.

When making visual changes, always consult `.ai/docs/design-principles.md` and `.ai/docs/style-guide.md` to ensure consistency.

## Code Conventions

- TypeScript for all files — proper types, no `any`
- Named exports over default exports
- Small, focused components (one responsibility each)
- Tailwind utility classes only — no separate CSS files
- Page components in `src/pages/`, shared in `src/components/`, shadcn primitives in `src/components/ui/`

## Available Prompts

- `design-review` — Full design review with accessibility/responsive/visual compliance checks
- `visual-check` — Quick post-implementation visual validation

## YouTube Rules (Training Courses)

- **NO YouTube Shorts** — standard full-length videos only
- **English only** — no non-English audio/narration
- Verify before adding: watch to confirm it's standard-length and English
