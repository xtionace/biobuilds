# BioBuilds Marketing Site

A marketing website for BioBuilds — a Philippines-based company producing eco-friendly building blocks made from rice husks and lime (limecrete/eco blocks).

## Tech Stack

- **Framework**: React 19, Vite 7, TypeScript
- **Styling**: Tailwind CSS 4, shadcn/ui components
- **Package Manager**: pnpm
- **No backend** — static marketing site, no forms, no API, no database

## Project Structure

```
biobuilds/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── ui/               # shadcn/ui primitives
│   │   └── layout/           # Header, Footer, Navigation
│   ├── pages/                # Route-level page components
│   ├── assets/               # Images, icons, static files
│   ├── lib/                  # Utility functions
│   ├── App.tsx               # Root component with routing
│   ├── main.tsx              # Entry point
│   └── index.css             # Tailwind base styles
├── public/                   # Static assets (favicon, etc.)
├── components.json           # shadcn/ui config
├── package.json
├── vite.config.ts
├── tsconfig.json
└── .claude/
    ├── PRD.md                # Product requirements
    └── reference/            # Best practices docs
```

## Commands

```bash
# Install dependencies
pnpm install

# Development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Lint
pnpm lint
```

## Reference Documentation

| Document | When to Read |
|----------|--------------|
| `.claude/PRD.md` | Understanding site goals, pages, content strategy |
| `.claude/reference/react-frontend-best-practices.md` | Components, styling, project organization |

## Code Conventions

### General
- TypeScript for all files — use proper types, avoid `any`
- Prefer named exports over default exports
- Keep components small and focused on one responsibility

### Components
- Page-based folder structure under `src/pages/`
- Shared/reusable components in `src/components/`
- shadcn/ui primitives in `src/components/ui/`
- Layout components (Header, Footer, Nav) in `src/components/layout/`

### Styling
- Tailwind CSS utility classes — no separate CSS files
- Use shadcn/ui components as the base design system
- Responsive-first: mobile layout first, then `md:` and `lg:` breakpoints
- Consistent spacing and typography via Tailwind theme

### Images & Assets
- Product/marketing images in `src/assets/` or `public/`
- Use descriptive filenames: `eco-block-closeup.jpg` not `img1.jpg`
- Always include `alt` text for accessibility

### Navigation
- Use React Router (or simple anchor links for single-page sections)
- Keep navigation simple and clear — marketing site, not an app

### YouTube Videos in Training Courses
- **NO YouTube Shorts** — only full-length standard YouTube videos
- **ONLY English-language videos** — no non-English audio/narration
- Verify every YouTube video before adding: watch it to confirm it is a standard video (not a Short) and is entirely in English
- If a suitable English full-length video cannot be found for a topic, omit the video rather than using a Short or non-English video

### Playwright MCP (Screenshot Automation)
- **Config**: `.vscode/mcp.json` — launches `@playwright/mcp@latest`
- **Purpose**: Automate SketchUp for Web screenshots for course lesson images
- **Auth**: SketchUp for Web requires Trimble ID login (Google OAuth) — manual auth once per session
- **Screenshot storage**: `public/images/lessons/{course}/{module}/` (e.g., `design/d-m1/`)
- **Workflow**: Navigate → interact with tools → capture screenshot → optimize → add to lesson data
- **Priority**: Module 1 & 2 screenshots first (SketchUp basics)
