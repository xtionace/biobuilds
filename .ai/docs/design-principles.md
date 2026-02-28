# BioBuilds Design Principles

Design checklist for the BioBuilds marketing and educational site. Adapted from S-tier design standards (Stripe, Airbnb, Linear) and tailored for a Philippines-based eco-construction brand.

---

## I. Core Design Philosophy

- [ ] **Users First** — Prioritize user needs and ease of use in every design decision
- [ ] **Meticulous Craft** — Precision, polish, and high quality in every UI element and interaction
- [ ] **Speed & Performance** — Fast load times, especially on Philippine mobile networks
- [ ] **Simplicity & Clarity** — Clean, uncluttered interface. Labels and text are unambiguous
- [ ] **Focus & Efficiency** — Help users achieve goals quickly with minimal friction
- [ ] **Consistency** — Uniform design language (colors, typography, components, patterns) across all pages
- [ ] **Accessibility (WCAG AA+)** — Sufficient color contrast, keyboard navigability, screen reader compatibility
- [ ] **Brand Authenticity** — Every visual choice reinforces BioBuilds' identity: earthy, professional, sustainable, Philippine-proud

---

## II. Design System Foundation

### Color Palette
- [ ] **Primary (Warm Amber/Gold)** — Used strategically for CTAs, links, and emphasis. Reflects earth, rice husks, natural materials
- [ ] **Neutrals** — Warm-tinted grays (oklch hue 75°) for text, backgrounds, borders — NOT cool blue-grays
- [ ] **Semantic Colors** — Success (green), Error (red), Warning (amber), Info (blue) — used sparingly
- [ ] **Dark Mode** — Inverted palette maintaining the same warm amber hue family (75-80°)
- [ ] **Contrast Check** — All color combinations meet WCAG AA contrast ratios (4.5:1 text, 3:1 UI elements)

### Typography
- [ ] **Inter Variable** — Sole font family. Clean, legible, modern
- [ ] **Type Scale** — Consistent hierarchy: page titles > section headings > subheadings > body > captions
- [ ] **Font Weights** — Limited set: Regular (400), Medium (500), SemiBold (600), Bold (700)
- [ ] **Line Height** — Generous for readability (1.5-1.7 for body text)
- [ ] **Responsive Sizing** — Text scales appropriately across mobile → tablet → desktop

### Spacing
- [ ] **Base Unit: 4px** — All spacing uses multiples: 4, 8, 12, 16, 20, 24, 32, 48, 64px
- [ ] **Consistent Padding** — Cards, sections, and containers use predictable internal spacing
- [ ] **Section Gaps** — Generous vertical spacing between page sections (64-96px)

### Border Radii
- [ ] **Consistent Rounding** — Base radius 0.625rem (10px), scaled variants for different components
- [ ] **Component Match** — Cards, buttons, inputs all use coordinated radii from the theme

### Core Components (shadcn/ui Base)
- [ ] **Buttons** — Primary (amber), secondary (muted), ghost, destructive; all with hover/active/focus/disabled states
- [ ] **Cards** — Content blocks, course modules, benefit items — consistent padding and shadow
- [ ] **Accordion** — Used in FAQ and course curriculum — smooth open/close transitions
- [ ] **Badge** — Status indicators, course tags, module labels
- [ ] **Dialog/Sheet** — Language selector, mobile nav — proper backdrop and focus trapping
- [ ] **Icons (Lucide)** — Single consistent icon set throughout. Descriptive, clean line icons

---

## III. Layout & Visual Hierarchy

- [ ] **Responsive Grid** — Mobile-first, expanding to multi-column on `md:` (768px) and `lg:` (1024px)
- [ ] **Strategic White Space** — Ample negative space to reduce cognitive load and create visual balance
- [ ] **Clear Visual Hierarchy** — Guide the eye using typography size/weight, spacing, and positioning
- [ ] **Consistent Alignment** — Left-aligned text, centered section headings, consistent grid alignment
- [ ] **Max Width Constraints** — Content doesn't stretch to full viewport width on large screens
- [ ] **Mobile-First** — All layouts designed for 375px first, then enhanced for larger screens

### Page Structure
- [ ] **Sticky Header** — Logo + nav links, visible on scroll, responsive hamburger on mobile
- [ ] **Hero Sections** — Full-width, impactful, with clear headline + CTA
- [ ] **Content Sections** — Alternating layouts for visual variety while maintaining consistency
- [ ] **Footer** — Full nav, social links, contact info, copyright

---

## IV. Interaction Design & Animations

- [ ] **Purposeful Micro-interactions** — Subtle feedback for hovers, clicks, state changes
- [ ] **Quick Animations** — 150-300ms duration, ease-in-out timing
- [ ] **Loading States** — Suspense fallbacks for lazy-loaded routes; skeleton/spinner patterns
- [ ] **Smooth Transitions** — Page transitions, accordion expansions, modal appearances
- [ ] **No Distraction** — Animations enhance usability, never overwhelm or delay
- [ ] **Keyboard Navigation** — All interactive elements keyboard accessible with visible focus states
- [ ] **Scroll Behavior** — Smooth scrolling for anchor navigation on the home page

---

## V. Marketing Page Patterns

### Hero Section
- [ ] **Bold Headline** — Immediately communicates value proposition
- [ ] **Background Media** — Video or high-quality image with dark overlay for text contrast
- [ ] **Clear CTA** — Primary and secondary call-to-action buttons above the fold
- [ ] **Professional Photography** — Eco blocks, construction, raw materials — NOT stock photos when possible

### Benefits Grid
- [ ] **Icon Cards** — Consistent icon + title + description layout
- [ ] **Visual Rhythm** — Even grid spacing, consistent card sizes
- [ ] **Scannable** — Users can quickly scan benefits without reading every word

### Product Section
- [ ] **Specifications Display** — Clean, readable specs (dimensions, weight, strength)
- [ ] **Comparison Data** — Eco blocks vs CHB — clear differentiation
- [ ] **Photo Gallery** — High-quality product imagery with proper aspect ratios

### Contact Section
- [ ] **Direct Contact Info** — Phone, email, social links clearly displayed
- [ ] **Accessible** — All links functional, proper mailto: and tel: protocols

---

## VI. Training Course Patterns

### Course Selection Page (`/learn`)
- [ ] **Course Cards** — Consistent layout: image, title, description, module count, CTA
- [ ] **Visual Distinction** — Each course visually identifiable (color accent, icon, imagery)
- [ ] **Progress Indication** — If tracking progress, show completion status per course

### Course Landing Page (`/learn/:courseSlug`)
- [ ] **Course Hero** — Title, description, key outcomes, prominent "Start Learning" CTA
- [ ] **Curriculum Overview** — Module list with lesson counts, expandable for detail
- [ ] **Outcomes Section** — What learners will achieve — clear, scannable list

### Module Overview (`/learn/:courseSlug/module/:moduleId`)
- [ ] **Module Header** — Clear module title and description
- [ ] **Lesson List** — Ordered lessons with progress tracking, clear navigation
- [ ] **Breadcrumb Navigation** — Course → Module → Lesson path always visible

### Lesson Page (`/learn/:courseSlug/module/:moduleId/lesson/:lessonId`)
- [ ] **Content Readability** — Generous line height, max-width for text, proper heading hierarchy
- [ ] **Media Integration** — Videos, images embedded with proper aspect ratios and loading states
- [ ] **Navigation** — Previous/Next lesson buttons, back to module link
- [ ] **YouTube Embeds** — Standard videos only (no Shorts), English only, responsive 16:9 aspect ratio
- [ ] **Step-by-step Instructions** — Numbered steps with clear visual separation
- [ ] **Image Quality** — Lesson screenshots optimized, descriptive alt text

---

## VII. Accessibility Checklist (WCAG 2.1 AA)

- [ ] **Keyboard Navigation** — Tab through all interactive elements in logical order
- [ ] **Focus States** — Visible focus ring on all focusable elements (using `--ring` token)
- [ ] **Color Contrast** — 4.5:1 for normal text, 3:1 for large text and UI components
- [ ] **Alt Text** — All images have descriptive alt text
- [ ] **Semantic HTML** — Proper heading hierarchy (h1 → h2 → h3), landmark elements, lists
- [ ] **Form Labels** — All inputs have associated labels
- [ ] **Skip Navigation** — Skip-to-content link for keyboard users
- [ ] **Motion Preferences** — Respect `prefers-reduced-motion` for animations
- [ ] **Language** — `lang="en"` on HTML element, with language switcher for Cebuano

---

## VIII. Responsive Design Checkpoints

| Viewport | Width | Key Behaviors |
|----------|-------|---------------|
| Mobile | 375px | Single column, hamburger nav, stacked cards, touch-friendly tap targets (44px min) |
| Tablet | 768px (`md:`) | 2-column grids, expanded nav options, side-by-side layouts |
| Desktop | 1024px+ (`lg:`) | Full multi-column layouts, hover interactions, max-width content containers |
| Large | 1440px+ | Content max-width maintained, generous margins, no horizontal scroll |

---

## IX. Performance & Quality

- [ ] **Lazy Loading** — Route-level code splitting via `React.lazy()` + Suspense
- [ ] **Image Optimization** — Compressed images, appropriate formats (WebP where supported)
- [ ] **Font Loading** — Inter Variable self-hosted via `@fontsource-variable`, no FOUT
- [ ] **No Console Errors** — Zero errors or warnings in production
- [ ] **Smooth Scrolling** — No janky scroll behavior, no layout shifts
- [ ] **Dark Mode** — Full dark mode support via theme toggle, all components properly themed
