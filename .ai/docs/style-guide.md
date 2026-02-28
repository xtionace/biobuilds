# BioBuilds Style Guide

Concrete design tokens and visual specifications extracted from the codebase. Reference this document when implementing or reviewing UI changes.

---

## Brand Identity

- **Company**: BioBuilds — Natural Home Building Systems
- **Industry**: Eco-friendly construction materials (Philippines)
- **Logo**: Two-tone wordmark — "bio" in dark charcoal, "builds" in warm gold/brown, tagline beneath
- **Brand Voice**: Professional but approachable, confident, sustainability-focused without being preachy, Philippine-proud
- **Visual Tone**: High-end architectural aesthetic, generous whitespace, minimalist typography, natural textures

---

## Color System (oklch)

All colors use the oklch color space for perceptual uniformity. The palette is built around a warm amber hue (80°) that evokes earth, rice husks, and natural building materials.

### Light Mode

| Token | Value | Usage |
|-------|-------|-------|
| `--background` | `oklch(1 0 0)` — Pure white | Page background |
| `--foreground` | `oklch(0.20 0.005 75)` — Near-black, warm | Primary text |
| `--primary` | `oklch(0.588 0.103 80)` — **Warm amber/gold** | CTAs, links, brand emphasis |
| `--primary-foreground` | `oklch(0.98 0 0)` — Near-white | Text on primary backgrounds |
| `--secondary` | `oklch(0.94 0.015 80)` — Very light warm tint | Secondary backgrounds, hover states |
| `--secondary-foreground` | `oklch(0.25 0.02 80)` — Dark warm | Text on secondary backgrounds |
| `--muted` | `oklch(0.96 0.008 75)` — Subtle warm gray | Muted backgrounds, disabled states |
| `--muted-foreground` | `oklch(0.50 0.01 75)` — Mid warm gray | Secondary text, placeholders |
| `--accent` | `oklch(0.88 0.06 80)` — Medium warm accent | Accent backgrounds, highlights |
| `--accent-foreground` | `oklch(0.30 0.03 80)` — Dark warm accent | Text on accent backgrounds |
| `--destructive` | `oklch(0.577 0.245 27.325)` — Red | Error states, destructive actions |
| `--border` | `oklch(0.922 0.005 75)` — Light warm gray | Borders, dividers |
| `--input` | `oklch(0.922 0.005 75)` — Light warm gray | Input borders |
| `--ring` | `oklch(0.588 0.103 80)` — Matches primary | Focus rings |

### Dark Mode

| Token | Value | Usage |
|-------|-------|-------|
| `--background` | `oklch(0.16 0.010 75)` — Very dark warm | Page background |
| `--foreground` | `oklch(0.93 0.008 75)` — Light warm | Primary text |
| `--primary` | `oklch(0.65 0.10 80)` — Brighter amber | CTAs, links (higher lightness for dark bg) |
| `--primary-foreground` | `oklch(0.16 0.010 75)` — Dark | Text on primary backgrounds |
| `--secondary` | `oklch(0.26 0.015 75)` — Dark warm gray | Secondary backgrounds |
| `--muted` | `oklch(0.24 0.012 75)` — Dark warm gray | Muted backgrounds |
| `--muted-foreground` | `oklch(0.65 0.015 75)` — Mid warm gray | Secondary text |
| `--accent` | `oklch(0.30 0.025 80)` — Dark warm accent | Accent backgrounds |
| `--border` | `oklch(1 0.005 75 / 12%)` — Subtle warm | Borders (12% opacity) |
| `--input` | `oklch(1 0.005 75 / 15%)` — Subtle warm | Input borders (15% opacity) |

### Key Color Rules
- **Hue consistency**: All warm tones stay in the 75-80° hue range
- **Never use cool blues or grays** for neutral elements — always warm-tinted
- **Primary amber is the brand anchor** — used for all CTAs and interactive elements
- **Dark mode inverts lightness**, not hue — the warm character is preserved

---

## Typography

### Font Family
- **Primary**: `Inter Variable` (self-hosted via `@fontsource-variable/inter`)
- **Fallback stack**: `ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'`
- **CSS variable**: `--font-sans`

### Type Scale (Tailwind defaults)
| Level | Class | Typical Size | Usage |
|-------|-------|-------------|-------|
| Display | `text-4xl` / `text-5xl` | 36-48px | Hero headlines |
| H1 | `text-3xl` | 30px | Page titles |
| H2 | `text-2xl` | 24px | Section headings |
| H3 | `text-xl` | 20px | Subsection headings |
| H4 | `text-lg` | 18px | Card titles, emphasis |
| Body | `text-base` | 16px | Default body text |
| Small | `text-sm` | 14px | Captions, metadata, secondary info |
| XSmall | `text-xs` | 12px | Badges, fine print |

### Weight Usage
| Weight | Class | Usage |
|--------|-------|-------|
| Regular (400) | `font-normal` | Body text, descriptions |
| Medium (500) | `font-medium` | Labels, navigation items, subtle emphasis |
| SemiBold (600) | `font-semibold` | Card titles, subheadings |
| Bold (700) | `font-bold` | Headlines, strong emphasis |

---

## Spacing System

Based on Tailwind's default 4px base unit:

| Token | Size | Common Usage |
|-------|------|-------------|
| `1` | 4px | Icon gaps, fine adjustments |
| `2` | 8px | Tight padding, inline spacing |
| `3` | 12px | Input padding, compact card padding |
| `4` | 16px | Standard padding, component gaps |
| `5` | 20px | Card padding |
| `6` | 24px | Section internal padding |
| `8` | 32px | Component separation |
| `12` | 48px | Section gaps |
| `16` | 64px | Major section separation |
| `24` | 96px | Page section vertical rhythm |

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius` | `0.625rem` (10px) | Base radius (= `--radius-lg`) |
| `--radius-sm` | `0.375rem` (6px) | Small elements: badges, tags |
| `--radius-md` | `0.5rem` (8px) | Inputs, buttons |
| `--radius-lg` | `0.625rem` (10px) | Cards, dialogs |
| `--radius-xl` | `0.875rem` (14px) | Large cards, sections |
| `--radius-2xl` | `1.125rem` (18px) | Hero elements, featured cards |

---

## Component Patterns

### shadcn/ui Style
- **Variant**: `new-york-v4` (latest shadcn style)
- **Base color**: `neutral` (adapted with warm hue in CSS tokens)
- **Icon library**: Lucide React (`lucide-react`)

### Button Variants
| Variant | Appearance | Usage |
|---------|-----------|-------|
| `default` | Amber background, white text | Primary actions: "Contact Us", "Start Learning" |
| `secondary` | Light warm background, dark text | Secondary actions |
| `ghost` | Transparent, hover reveals background | Tertiary actions, nav items |
| `destructive` | Red background | Dangerous actions |
| `outline` | Border only, transparent fill | Alternative secondary |
| `link` | Text only, underline on hover | Inline navigation |

### Card Usage
- Course selection cards — image + title + description + module count
- Course module cards — module number + title + lesson count + progress
- Benefit icon cards — icon + title + description
- Product info cards — spec data in structured layout

---

## Responsive Breakpoints

| Breakpoint | Prefix | Width | Notes |
|-----------|--------|-------|-------|
| Mobile | (default) | < 768px | Single column, stacked layouts |
| Tablet | `md:` | ≥ 768px | 2-column grids, expanded content |
| Desktop | `lg:` | ≥ 1024px | Full multi-column, hover states |
| Wide | `xl:` | ≥ 1280px | Max-width containers, generous margins |

### Mobile-First Rules
- Design for 375px width first
- Add complexity at larger breakpoints with `md:` and `lg:` prefixes
- Touch targets minimum 44x44px on mobile
- Hamburger nav on mobile, horizontal nav on desktop

---

## Dark Mode

- **Toggle**: Theme toggle in header (sun/moon icon)
- **Implementation**: `.dark` class on root element, CSS custom properties swap
- **Provider**: `ThemeProvider` component wrapping the app
- **Persistence**: Theme preference stored in localStorage
- **Rule**: Every component must look correct in both light and dark mode
- **Warm character preserved**: Dark mode uses warm hue 75° grays, not neutral grays

---

## Image Standards

- **Lesson screenshots**: Stored in `public/images/lessons/{course}/{module}/`
- **Marketing images**: `src/assets/images/` or direct in `public/`
- **Naming**: Descriptive filenames (`eco-block-closeup.jpg` not `img1.jpg`)
- **Alt text**: Required on all `<img>` elements — descriptive, not decorative
- **Optimization**: Run through Sharp-based optimization script (`scripts/optimize-assets.mjs`)
- **Formats**: JPEG for photos, PNG for screenshots with UI elements, SVG for icons/logos
- **Aspect ratios**: Maintain consistent ratios within card grids (e.g., 16:9 for video thumbnails)

---

## Video Standards

- **YouTube embeds only** — no self-hosted video (except hero background)
- **No YouTube Shorts** — standard full-length videos only
- **English only** — no non-English audio/narration
- **Responsive**: 16:9 aspect ratio container, width: 100%
- **Hero video**: Muted, autoplay, loop, with poster fallback image
