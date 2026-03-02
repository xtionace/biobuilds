# BioBuilds Design Review System

This directory contains the design review methodology and reference standards for the BioBuilds marketing and education site. The system ensures design consistency, accessibility compliance, and visual quality across all pages and components.

## How It Works

The design review system uses the `@design-reviewer` agent (`.github/agents/design-reviewer.agent.md`) to conduct zone-by-zone reviews of the site using Playwright MCP for live DOM inspection.

**Core Methodology:**
- **Zone-Based Reviews**: The site is divided into 14 zones (one per session to stay within context limits). Each zone has its own plan file in `.ai/plans/design-review/`.
- **Live Environment Testing**: Uses [Playwright MCP](https://github.com/microsoft/playwright-mcp) to navigate the running dev server and capture `browser_snapshot` (text-based accessibility tree) for each zone at desktop, mobile, and dark mode viewports.
- **Standards-Based Evaluation**: Every review checks against the BioBuilds design principles (`.ai/docs/design-principles.md`) and style guide (`.ai/docs/style-guide.md`), plus the S-tier checklist in this directory.
- **Mandatory Document Validation**: The agent must confirm it has read the core design docs before producing findings. This ensures the research context is always used.

**Key Files:**
- **Master Plan**: `.ai/plans/design-review/README.md` — Zone schedule, session workflow, known issues tracker
- **Zone Plans**: `.ai/plans/design-review/zone-{NN}-{name}.md` — Per-zone scope, files, checklists, known issues
- **Agent Config**: `.github/agents/design-reviewer.agent.md` — Agent prompt with pre-flight validation rules

## Documents in This Directory

| Document | Purpose | When to Read |
|----------|---------|-------------|
| [design-principles-example.md](./design-principles-example.md) | S-tier SaaS design checklist (Stripe, Airbnb, Linear standards) — comprehensive checklist covering color, typography, spacing, layout, interactions, accessibility, and code health | When reviewing design system foundations, data tables, or component patterns |
| [design-review-agent.md](./design-review-agent.md) | Detailed agent configuration and review phases — the original template this system was adapted from | When you need the full phase-by-phase methodology reference |
| [design-review-claude-md-snippet.md](./design-review-claude-md-snippet.md) | Quick visual check methodology — the fast post-implementation verification workflow | After implementing changes, to verify they meet standards |
| [design-review-slash-command.md](./design-review-slash-command.md) | On-demand review format using git diff — for reviewing changes on a branch | When reviewing a PR or batch of changes (not zone-based) |

## Origin

These documents were adapted from [Patrick Ellis' design review workflow](https://www.youtube.com/watch?v=xOO8Wt_i72s) for Claude Code. They have been customized for BioBuilds' specific design system (warm amber/gold oklch palette, Inter Variable typography, shadcn/ui components, Tailwind CSS 4) but retain the comprehensive review methodology from the original.
