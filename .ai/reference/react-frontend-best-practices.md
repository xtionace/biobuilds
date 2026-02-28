# React Marketing Site — Best Practices Reference

A concise reference for building a static marketing site with React, Vite, Tailwind CSS, and shadcn/ui.

---

## 1. Project Structure

### Page-Based Structure (Recommended for Marketing Sites)

```
src/
├── components/
│   ├── ui/                    # shadcn/ui primitives (Button, Card, etc.)
│   └── layout/                # Header, Footer, Navigation
├── pages/                     # Section or page components
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Product.tsx
│   ├── WhyEcoBlocks.tsx
│   ├── Gallery.tsx
│   └── Contact.tsx
├── assets/                    # Images, icons
├── lib/
│   └── utils.ts               # cn() helper and utilities
├── App.tsx                    # Root — composes pages/sections
├── main.tsx                   # Entry point
└── index.css                  # Tailwind base
```

### File Naming

| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase `.tsx` | `HeroSection.tsx` |
| Utilities | camelCase `.ts` | `utils.ts` |
| Images | kebab-case | `eco-block-closeup.jpg` |

---

## 2. Component Design

### Keep Components Simple

Marketing site components are mostly presentational. Keep them small and focused.

```tsx
// Good — simple, self-contained section
function ProductFeature({ icon, title, description }: Props) {
  return (
    <div className="flex gap-4">
      {icon}
      <div>
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}
```

### Props over State

For a static marketing site, almost everything is props or hardcoded content. Avoid `useState` / `useEffect` unless genuinely needed (e.g., mobile menu toggle).

### Composition Pattern

```tsx
function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Product />
        <WhyEcoBlocks />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
```

---

## 3. Styling with Tailwind CSS

### Responsive Design (Mobile-First)

```tsx
// Mobile-first — base styles are mobile, then scale up
<div className="px-4 md:px-8 lg:px-16">
  <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold">
    Building Sustainably
  </h1>
</div>
```

### Common Section Pattern

```tsx
function Section({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("py-16 px-4 md:px-8 lg:px-16", className)}>
      <div className="max-w-6xl mx-auto">
        {children}
      </div>
    </section>
  )
}
```

### shadcn/ui Usage

Use shadcn/ui for consistent design tokens (colors, spacing, borders). Key components for marketing:
- `Button` — CTAs
- `Card` — Feature cards, product specs
- `Badge` — Tags, labels
- `Separator` — Visual dividers

### Avoid

- Inline styles
- Arbitrary values when Tailwind classes exist
- Deep nesting of Tailwind classes — extract components instead

---

## 4. Images & Assets

### Optimization

- Use WebP or compressed JPG for photos
- Serve appropriately sized images (don't load 4000px images for 400px displays)
- Use `loading="lazy"` for below-fold images
- Always include `alt` text

```tsx
<img
  src={ecoBlockImage}
  alt="Close-up of BioBuilds eco block showing rice husk texture"
  className="w-full rounded-lg"
  loading="lazy"
/>
```

### Organization

```
src/assets/
├── hero-banner.jpg
├── eco-block-closeup.jpg
├── production-line.jpg
├── logo.svg
└── icons/
```

---

## 5. Navigation

### Simple Scroll Navigation (Single-Page)

```tsx
<nav>
  <a href="#about">About</a>
  <a href="#product">Product</a>
  <a href="#contact">Contact</a>
</nav>

// Target sections
<section id="about">...</section>
```

### Mobile Menu

Use a simple `useState` toggle for hamburger menu — no external libraries needed.

---

## 6. Accessibility

- Semantic HTML: `<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`
- All images have descriptive `alt` text
- Buttons and links have clear labels
- Sufficient color contrast (especially on image overlays)
- `<h1>` through `<h6>` in logical order

---

## 7. Performance

- Lazy load images below the fold
- Keep bundle small — no unnecessary libraries
- Use Vite's built-in code splitting for routes if multi-page
- Compress images before committing
- Minimize third-party dependencies

---

## 8. SEO Basics

```html
<!-- index.html -->
<title>BioBuilds — Sustainable Eco Blocks from Rice Husks</title>
<meta name="description" content="..." />
<meta property="og:title" content="BioBuilds" />
<meta property="og:description" content="..." />
<meta property="og:image" content="/og-image.jpg" />
```

---

## 9. Anti-Patterns (Don't Do)

- Don't add a state management library (no Redux, Zustand, etc.)
- Don't add data fetching libraries (no TanStack Query, SWR, etc.)
- Don't add form libraries (no forms on this site)
- Don't create complex routing — single page or simple routes only
- Don't over-engineer — this is a marketing site, not an app
- Don't use `useEffect` for things that don't need it
