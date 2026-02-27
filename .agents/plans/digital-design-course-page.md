# Feature: Digital Design Course Page at /learn

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Create a comprehensive digital design course landing page at `/learn` that teaches users how to digitally design bamboo structures and cast-in-place ricecrete/ecocrete forms using free 3D design tools (SketchUp, Blender, FreeCAD). This page will be hidden from main navigation initially but accessible via direct URL. The course serves as a free educational resource and lead generation tool for BioBuilds, expanding their offering beyond eco-blocks to include bamboo and cast-in-place ricecrete applications.

## User Story

As a **DIY enthusiast or small-scale builder**
I want to **learn how to digitally design sustainable structures using free 3D tools**
So that **I can plan and visualize bamboo and ricecrete building projects before construction**

## Problem Statement

BioBuilds currently focuses marketing only on pre-formed eco-blocks, but sustainable construction encompasses broader techniques including bamboo structural systems and cast-in-place ricecrete (poured formwork similar to hempcrete). There's no educational resource teaching people how to digitally design these structures. Potential customers and DIY builders lack:

1. Knowledge of which free 3D design tools work best for natural building materials
2. Structured learning path for designing bamboo and ricecrete structures digitally
3. Understanding of how to translate sustainable building concepts into 3D models
4. Access to case studies and examples of bamboo/ricecrete digital design

By creating a free digital design course, BioBuilds can:
- Educate the market on sustainable building techniques beyond just blocks
- Generate leads from people interested in bamboo and ricecrete construction
- Position BioBuilds as thought leaders in Philippine sustainable construction
- Build a community around natural building materials

## Solution Statement

Create a dedicated course landing page at `/learn` modeled after [BamboouU's Digital Design Course](https://www.bamboou.com/digital-design-course), adapted for BioBuilds' focus on bamboo and ricecrete/ecocrete. The page will feature:

1. **Hero section** with course overview and value proposition
2. **Course curriculum** organized into 6 modules covering tools and techniques
3. **What You'll Learn** section highlighting key skills and outcomes
4. **Tools Overview** section introducing SketchUp, Blender, and FreeCAD
5. **FAQ accordion** addressing common questions
6. **CTA sections** for getting started (contact/email list for when course launches)

The page will be built as a new React Router route (`/learn`) using existing component patterns and shadcn/ui design system, maintaining visual consistency with the main BioBuilds site while incorporating course-specific layouts inspired by BamboouU.

## Feature Metadata

**Feature Type**: New Capability
**Estimated Complexity**: Medium
**Primary Systems Affected**: Routing (new), Components (new course page components), Navigation (future - when unhidden)
**Dependencies**:
- React Router DOM (needs to be installed - not currently in project)
- Existing shadcn/ui components (Button, Card, Badge, Separator, Accordion)
- Lucide React icons

---

## CONTEXT REFERENCES

### Relevant Codebase Files — IMPORTANT: YOU MUST READ THESE FILES BEFORE IMPLEMENTING!

- [src/App.tsx](c:\Users\xtion\src\biobuilds\src\App.tsx) (lines 1-28) - Why: Current single-page structure; needs conversion to React Router with routes
- [src/components/Section.tsx](c:\Users\xtion\src\biobuilds\src\components\Section.tsx) (lines 1-37) - Why: Reusable section wrapper pattern with variants (default, muted, dark) to use on course page
- [src/sections/Hero.tsx](c:\Users\xtion\src\biobuilds\src\sections\Hero.tsx) (lines 1-90) - Why: Hero section pattern with video background, dark overlay, badge, CTA buttons - adapt for course hero
- [src/components/layout/Header.tsx](c:\Users\xtion\src\biobuilds\src\components\layout\Header.tsx) (lines 14-21) - Why: Navigation links array pattern - will add /learn here when unhidden
- [src/sections/Benefits.tsx](c:\Users\xtion\src\biobuilds\src\sections\Benefits.tsx) - Why: Icon grid layout pattern to adapt for "What You'll Learn" section
- [src/sections/Product.tsx](c:\Users\xtion\src\biobuilds\src\sections\Product.tsx) - Why: Content section patterns with images and specs - adapt for course modules/curriculum
- [package.json](c:\Users\xtion\src\biobuilds\package.json) (lines 14-24) - Why: Dependencies list - need to add react-router-dom
- [vite.config.ts](c:\Users\xtion\src\biobuilds\vite.config.ts) (lines 1-15) - Why: Vite configuration with path alias - already supports @/ imports
- [.claude/PRD.md](c:\Users\xtion\src\biobuilds\.claude\PRD.md) (lines 316-356) - Why: Implementation phases structure - need to add new Phase 4 for Digital Design Course

### New Files to Create

- `src/pages/LearnPage.tsx` - Main course landing page component
- `src/pages/HomePage.tsx` - Refactor existing App content into HomePage for routing
- `src/sections/CourseHero.tsx` - Course-specific hero section
- `src/sections/CourseCurriculum.tsx` - Module grid section showing 6 course modules
- `src/sections/CourseOutcomes.tsx` - "What You'll Learn" outcomes section
- `src/sections/ToolsOverview.tsx` - Free tools (SketchUp, Blender, FreeCAD) overview section
- `src/sections/CourseFAQ.tsx` - FAQ accordion for course questions
- `src/components/ui/accordion.tsx` - shadcn/ui Accordion component (needs installation)
- `src/components/CourseModuleCard.tsx` - Reusable card component for course modules

### Relevant Documentation — YOU SHOULD READ THESE BEFORE IMPLEMENTING!

- [React Router v6 Quick Start](https://reactrouter.com/en/main/start/tutorial)
  - Specific section: Route configuration, BrowserRouter setup, Link/NavLink components
  - Why: Required for implementing /learn route and converting single-page to multi-route architecture

- [shadcn/ui Accordion Component](https://ui.shadcn.com/docs/components/accordion)
  - Specific section: Installation, usage, collapsible FAQ patterns
  - Why: Needed for FAQ section with expand/collapse functionality

- [shadcn/ui Card Component](https://ui.shadcn.com/docs/components/card)
  - Specific section: CardHeader, CardContent, CardFooter composition
  - Why: Already installed but reference for course module card layouts

- [Vite SPA Fallback](https://vitejs.dev/guide/build.html#multi-page-app)
  - Specific section: Single-page app routing, history mode configuration
  - Why: Ensure client-side routing works correctly with Vite build/preview

- [BamboouU Digital Design Course](https://www.bamboou.com/digital-design-course) (Reference only)
  - Why: Visual inspiration for layout, course curriculum structure, FAQ patterns, CTAs

### External Research References

- [Top Free 3D Design Tools for Bamboo Structures 2026](https://bamboou.com/5-digital-design-tools-for-bamboo-we-love/)
  - Why: Source for tools overview content, feature comparisons

- [Online Course Structure Best Practices](https://www.vanderbilt.edu/cdr/module1/online-course-module-structure/)
  - Why: Module organization, learning path design principles

- [Free CAD Software Comparison 2026](https://caddrafter.us/top-10-best-free-cad-software/)
  - Why: SketchUp vs Blender vs FreeCAD feature comparison for course content

### Patterns to Follow

**Naming Conventions:**

```typescript
// Page components - PascalCase with "Page" suffix
export function LearnPage() { ... }
export function HomePage() { ... }

// Section components - PascalCase, descriptive of content
export function CourseHero() { ... }
export function CourseCurriculum() { ... }

// Files - PascalCase matching component name
// src/pages/LearnPage.tsx
// src/sections/CourseHero.tsx
```

**Section Wrapper Pattern:** (from [src/components/Section.tsx](c:\Users\xtion\src\biobuilds\src\components\Section.tsx))

```tsx
import { Section } from "@/components/Section"

export function CourseHero() {
  return (
    <Section id="course-hero" variant="dark" className="min-h-screen">
      {/* Hero content */}
    </Section>
  )
}
```

**Navigation Array Pattern:** (from [src/components/layout/Header.tsx](c:\Users\xtion\src\biobuilds\src\components\layout\Header.tsx:14-21))

```typescript
const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Benefits", href: "#benefits" },
  // ... existing links
] as const
```

When unhiding /learn, convert to:

```typescript
const navLinks = [
  { label: "Home", href: "/" },
  { label: "Benefits", href: "/#benefits" },
  { label: "Learn", href: "/learn" }, // NEW
  // ... convert all to route-based
] as const
```

**Component Imports Pattern:** (from [src/App.tsx](c:\Users\xtion\src\biobuilds\src\App.tsx:1-8))

```typescript
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { CourseHero } from "@/sections/CourseHero"
// Group by category: layout, sections, components, ui
```

**Responsive Grid Pattern:** (from existing sections)

```tsx
// Mobile-first grid: 1 col mobile, 2 cols tablet, 3+ cols desktop
<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
  {/* Grid items */}
</div>
```

**CTA Button Pattern:** (from [src/sections/Hero.tsx](c:\Users\xtion\src\biobuilds\src\sections\Hero.tsx:74-85))

```tsx
<div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
  <Button size="lg" asChild>
    <a href="#curriculum">View Curriculum</a>
  </Button>
  <Button variant="outline" size="lg" asChild>
    <a href="#get-started">Get Started</a>
  </Button>
</div>
```

**Dark Hero Section Pattern:** (from [src/sections/Hero.tsx](c:\Users\xtion\src\biobuilds\src\sections\Hero.tsx:24-28))

```tsx
<section className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-700 text-white">
  {/* Optional video background */}
  <div className="absolute inset-0 z-[2] bg-black/60" /> {/* Dark overlay */}
  <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
    {/* Content */}
  </div>
</section>
```

---

## IMPLEMENTATION PLAN

### Phase 1: Foundation & Routing Setup

Set up React Router for multi-page architecture, converting the existing single-page app to support routing while maintaining backward compatibility.

**Tasks:**

- Install react-router-dom dependency
- Create HomePage component by refactoring existing App.tsx content
- Update App.tsx to configure BrowserRouter with routes
- Create LearnPage placeholder component
- Update vite.config.ts if needed for SPA fallback
- Test both routes (/ and /learn) work in dev mode

### Phase 2: Course Page Structure & Content Sections

Build out the LearnPage with all course-specific sections using existing patterns and shadcn/ui components.

**Tasks:**

- Install shadcn/ui Accordion component for FAQ section
- Create CourseHero section with value proposition and CTAs
- Create CourseCurriculum section with 6 module cards
- Create CourseOutcomes section ("What You'll Learn")
- Create ToolsOverview section (SketchUp, Blender, FreeCAD)
- Create CourseFAQ section with accordion
- Assemble all sections in LearnPage component

### Phase 3: Content Population & Polish

Fill in actual course content, refine styling, ensure responsive behavior matches BioBuilds design system.

**Tasks:**

- Write course module descriptions (6 modules)
- Write learning outcomes content
- Write tools overview content for each 3D tool
- Write FAQ questions and answers (minimum 6 FAQs)
- Add appropriate icons from Lucide React
- Ensure mobile-responsive layouts
- Add CTA sections ("Get Started" / contact for course access)

### Phase 4: Testing & Validation

Ensure the course page works correctly, maintains design consistency, and prepares for future unhiding in navigation.

**Tasks:**

- Test routing: navigation between / and /learn
- Test all internal anchor links work
- Verify responsive behavior on mobile/tablet/desktop
- Ensure design consistency with main site (colors, typography, spacing)
- Validate accessibility (alt text, keyboard nav, ARIA labels)
- Document how to unhide /learn in navigation (for future phase)

---

## STEP-BY-STEP TASKS

IMPORTANT: Execute every task in order, top to bottom. Each task is atomic and independently testable.

### Phase 1: Foundation & Routing Setup

#### 1. INSTALL react-router-dom dependency

- **IMPLEMENT**: Add react-router-dom to project dependencies
- **COMMAND**: `pnpm add react-router-dom`
- **VALIDATE**: `grep "react-router-dom" package.json` (should show dependency)

#### 2. CREATE HomePage component (refactor from App.tsx)

- **IMPLEMENT**: Extract current App.tsx main content into new HomePage component
- **PATTERN**: Mirror App.tsx structure ([src/App.tsx](c:\Users\xtion\src\biobuilds\src\App.tsx:10-25)) - import all existing sections, render in same order
- **FILE**: `src/pages/HomePage.tsx`
- **IMPORTS**:
  ```tsx
  import { Hero } from "@/sections/Hero"
  import { Benefits } from "@/sections/Benefits"
  import { Product } from "@/sections/Product"
  import { WhyRice } from "@/sections/WhyRice"
  import { About } from "@/sections/About"
  import { Contact } from "@/sections/Contact"
  ```
- **STRUCTURE**:
  ```tsx
  export function HomePage() {
    return (
      <>
        <Hero />
        <Benefits />
        <Product />
        <WhyRice />
        <About />
        <Contact />
      </>
    )
  }
  ```
- **GOTCHA**: Don't include Header/Footer in HomePage - those will wrap all routes in App.tsx
- **VALIDATE**: File exists and exports HomePage

#### 3. CREATE LearnPage placeholder component

- **IMPLEMENT**: Create basic LearnPage component structure
- **FILE**: `src/pages/LearnPage.tsx`
- **STRUCTURE**:
  ```tsx
  export function LearnPage() {
    return (
      <div className="min-h-screen">
        <h1 className="p-8 text-4xl font-bold">Digital Design Course</h1>
        <p className="px-8 text-lg text-muted-foreground">Course content coming soon...</p>
      </div>
    )
  }
  ```
- **VALIDATE**: File exists and exports LearnPage

#### 4. UPDATE App.tsx to configure React Router

- **IMPLEMENT**: Replace single-page structure with BrowserRouter and routes
- **PATTERN**: Header/Footer wrap all routes, Outlet renders current route
- **FILE**: `src/App.tsx`
- **IMPORTS**:
  ```tsx
  import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom"
  import { Header } from "@/components/layout/Header"
  import { Footer } from "@/components/layout/Footer"
  import { HomePage } from "@/pages/HomePage"
  import { LearnPage } from "@/pages/LearnPage"
  ```
- **STRUCTURE**:
  ```tsx
  function Layout() {
    return (
      <>
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </>
    )
  }

  export function App() {
    return (
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/learn" element={<LearnPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    )
  }
  ```
- **GOTCHA**: Don't add /learn to Header nav links yet - page is hidden for now
- **VALIDATE**: `pnpm dev` runs without errors, http://localhost:5173/ shows home page, http://localhost:5173/learn shows placeholder

#### 5. TEST routing in development

- **IMPLEMENT**: Manually test both routes work correctly
- **STEPS**:
  1. Run `pnpm dev`
  2. Visit http://localhost:5173/ - should show full home page (Hero, Benefits, etc.)
  3. Visit http://localhost:5173/learn - should show "Digital Design Course" placeholder
  4. Test browser back/forward buttons work
- **VALIDATE**: Both routes render correctly, no console errors

---

### Phase 2: Course Page Structure & Components

#### 6. INSTALL shadcn/ui Accordion component

- **IMPLEMENT**: Add Accordion component from shadcn/ui for FAQ section
- **COMMAND**: `pnpm dlx shadcn@latest add accordion`
- **VALIDATE**: `ls src/components/ui/accordion.tsx` (file should exist)

#### 7. CREATE CourseModuleCard component

- **IMPLEMENT**: Reusable card component for displaying course modules
- **PATTERN**: Use shadcn Card ([src/components/ui/card.tsx](c:\Users\xtion\src\biobuilds\src\components\ui\card.tsx))
- **FILE**: `src/components/CourseModuleCard.tsx`
- **IMPORTS**:
  ```tsx
  import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card"
  import { Badge } from "@/components/ui/badge"
  import { LucideIcon } from "lucide-react"
  ```
- **INTERFACE**:
  ```tsx
  interface CourseModuleCardProps {
    title: string
    description: string
    duration?: string
    difficulty?: "Beginner" | "Intermediate" | "Advanced"
    icon: LucideIcon
  }
  ```
- **STRUCTURE**: Card with icon, title, description, optional difficulty badge
- **VALIDATE**: Component exports and accepts props

#### 8. CREATE CourseHero section

- **IMPLEMENT**: Hero section for course landing page
- **PATTERN**: Mirror Hero.tsx dark section pattern ([src/sections/Hero.tsx](c:\Users\xtion\src\biobuilds\src\sections\Hero.tsx:24-87))
- **FILE**: `src/sections/CourseHero.tsx`
- **IMPORTS**:
  ```tsx
  import { Button } from "@/components/ui/button"
  import { Badge } from "@/components/ui/badge"
  ```
- **STRUCTURE**:
  - Dark gradient background (no video for now - simpler than main hero)
  - Badge: "Free Course · Self-Paced · No Prerequisites"
  - H1: "Digital Design for Sustainable Building"
  - Subheadline: Learn to design bamboo structures and ricecrete forms using free 3D tools
  - CTAs: "View Curriculum" (scrolls to #curriculum), "Contact Us" (mailto or #contact)
- **GOTCHA**: Keep content concise and focused on course value prop
- **VALIDATE**: Section renders with dark background and CTAs

#### 9. CREATE CourseCurriculum section

- **IMPLEMENT**: Grid of 6 course modules using CourseModuleCard
- **PATTERN**: Grid layout similar to Benefits section ([src/sections/Benefits.tsx](c:\Users\xtion\src\biobuilds\src\sections\Benefits.tsx))
- **FILE**: `src/sections/CourseCurriculum.tsx`
- **IMPORTS**:
  ```tsx
  import { Section } from "@/components/Section"
  import { CourseModuleCard } from "@/components/CourseModuleCard"
  import { BookOpen, Boxes, Building, Sparkles, Ruler, FolderOpen } from "lucide-react"
  ```
- **MODULES**: (Placeholder content - will refine in Phase 3)
  1. Introduction to Digital Design for Natural Building (BookOpen)
  2. SketchUp Basics for Bamboo Structures (Boxes)
  3. Designing Cast-in-Place Ricecrete Forms (Building)
  4. Blender for Visualization & Rendering (Sparkles)
  5. FreeCAD for Technical Drawings (Ruler)
  6. Project Gallery & Case Studies (FolderOpen)
- **STRUCTURE**:
  ```tsx
  <Section id="curriculum" variant="default">
    <h2>Course Curriculum</h2>
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {modules.map(module => <CourseModuleCard {...module} />)}
    </div>
  </Section>
  ```
- **VALIDATE**: Section renders with 6 module cards in responsive grid

#### 10. CREATE CourseOutcomes section

- **IMPLEMENT**: "What You'll Learn" section with key outcomes
- **PATTERN**: Icon list layout, similar to Benefits icons
- **FILE**: `src/sections/CourseOutcomes.tsx`
- **IMPORTS**:
  ```tsx
  import { Section } from "@/components/Section"
  import { Check } from "lucide-react"
  ```
- **OUTCOMES**: (Placeholder - will refine in Phase 3)
  - Master 3 free 3D design tools for natural building
  - Design structural bamboo frameworks digitally
  - Create formwork plans for cast-in-place ricecrete
  - Render photorealistic visualizations of your designs
  - Generate technical drawings and construction docs
  - Understand sustainable design principles
- **STRUCTURE**: List with check icons, 2-column layout on desktop
- **VALIDATE**: Section renders with outcome list

#### 11. CREATE ToolsOverview section

- **IMPLEMENT**: Overview of SketchUp, Blender, FreeCAD with feature highlights
- **PATTERN**: Three-column card layout (similar to Product section approach)
- **FILE**: `src/sections/ToolsOverview.tsx`
- **IMPORTS**:
  ```tsx
  import { Section } from "@/components/Section"
  import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card"
  import { Button } from "@/components/ui/button"
  ```
- **TOOLS**:
  1. **SketchUp Free** - Intuitive 3D modeling, best for quick bamboo prototypes
  2. **Blender** - Professional visualization, rendering, and animation
  3. **FreeCAD** - Parametric CAD for precise technical drawings
- **STRUCTURE**: Three cards with tool name, description, key features, "Learn More" link (external)
- **GOTCHA**: All tool links are external (sketchup.com, blender.org, freecad.org)
- **VALIDATE**: Section renders with 3 tool cards

#### 12. CREATE CourseFAQ section

- **IMPLEMENT**: Expandable FAQ accordion
- **PATTERN**: Use shadcn Accordion component (just installed)
- **FILE**: `src/sections/CourseFAQ.tsx`
- **IMPORTS**:
  ```tsx
  import { Section } from "@/components/Section"
  import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"
  ```
- **FAQs**: (Placeholder - will refine in Phase 3)
  1. Is this course really free?
  2. Do I need prior 3D design experience?
  3. What software do I need to install?
  4. How long does the course take?
  5. Will I get a certificate?
  6. Can I design my own bamboo/ricecrete project?
- **STRUCTURE**:
  ```tsx
  <Section id="faq" variant="muted">
    <h2>Frequently Asked Questions</h2>
    <Accordion type="single" collapsible>
      {faqs.map((faq, i) => (
        <AccordionItem key={i} value={`item-${i}`}>
          <AccordionTrigger>{faq.question}</AccordionTrigger>
          <AccordionContent>{faq.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </Section>
  ```
- **VALIDATE**: FAQ section renders with expandable questions

#### 13. ASSEMBLE LearnPage with all sections

- **IMPLEMENT**: Replace placeholder LearnPage with full course page
- **FILE**: `src/pages/LearnPage.tsx`
- **IMPORTS**:
  ```tsx
  import { CourseHero } from "@/sections/CourseHero"
  import { CourseCurriculum } from "@/sections/CourseCurriculum"
  import { CourseOutcomes } from "@/sections/CourseOutcomes"
  import { ToolsOverview } from "@/sections/ToolsOverview"
  import { CourseFAQ } from "@/sections/CourseFAQ"
  ```
- **STRUCTURE**:
  ```tsx
  export function LearnPage() {
    return (
      <>
        <CourseHero />
        <CourseOutcomes />
        <CourseCurriculum />
        <ToolsOverview />
        <CourseFAQ />
      </>
    )
  }
  ```
- **VALIDATE**: `/learn` page shows all 5 sections in order

---

### Phase 3: Content Population & Polish

#### 14. WRITE course module descriptions

- **IMPLEMENT**: Refine placeholder module content in CourseCurriculum with real descriptions
- **FILE**: `src/sections/CourseCurriculum.tsx`
- **MODULES**: Expand to detailed descriptions:

  **Module 1: Introduction to Digital Design for Natural Building** (BookOpen, Beginner, 1 hour)
  - Overview of sustainable building materials (bamboo, ricecrete)
  - Why digital design matters for natural construction
  - Introduction to the three tools we'll use
  - Setting up your free design workspace

  **Module 2: SketchUp Basics for Bamboo Structures** (Boxes, Beginner, 2 hours)
  - SketchUp interface and basic modeling
  - Creating bamboo pole libraries and components
  - Designing simple bamboo frameworks
  - Modeling joints and connections

  **Module 3: Designing Cast-in-Place Ricecrete Forms** (Building, Intermediate, 2.5 hours)
  - Understanding ricecrete as a material
  - Designing formwork and molds
  - Wall thickness and structural considerations
  - Creating pour plans and sequences

  **Module 4: Blender for Visualization & Rendering** (Sparkles, Intermediate, 3 hours)
  - Importing SketchUp models into Blender
  - Materials and textures for bamboo and ricecrete
  - Lighting and camera setup
  - Rendering photorealistic images

  **Module 5: FreeCAD for Technical Drawings** (Ruler, Advanced, 2.5 hours)
  - Parametric modeling fundamentals
  - Generating 2D technical drawings from 3D models
  - Dimensioning and annotations
  - Export formats for builders and contractors

  **Module 6: Project Gallery & Case Studies** (FolderOpen, All Levels, 1 hour)
  - Real-world bamboo structure examples
  - Ricecrete building case studies
  - Community project showcase
  - Your next steps and resources

- **VALIDATE**: All modules have detailed descriptions, difficulty levels, durations

#### 15. WRITE learning outcomes content

- **IMPLEMENT**: Expand CourseOutcomes section with detailed skill descriptions
- **FILE**: `src/sections/CourseOutcomes.tsx`
- **OUTCOMES**: Each outcome with icon and detailed explanation
  - ✓ **Master 3 free professional tools**: SketchUp for modeling, Blender for visualization, FreeCAD for technical drawings
  - ✓ **Design bamboo structures digitally**: Create accurate 3D models of bamboo frameworks, joints, and connections
  - ✓ **Plan cast-in-place ricecrete projects**: Design formwork, calculate volumes, create pour sequences
  - ✓ **Render photorealistic visualizations**: Impress clients and stakeholders with beautiful renderings
  - ✓ **Generate construction documents**: Export technical drawings, dimensions, and material lists
  - ✓ **Apply sustainable design principles**: Understand material properties, structural considerations, and eco-friendly building practices
- **VALIDATE**: Outcomes section is informative and compelling

#### 16. WRITE tools overview content

- **IMPLEMENT**: Add detailed tool descriptions in ToolsOverview section
- **FILE**: `src/sections/ToolsOverview.tsx`
- **TOOLS**:

  **SketchUp Free** (link: https://www.sketchup.com/plans-and-pricing/sketchup-free)
  - Intuitive interface perfect for beginners
  - Quick 3D modeling for bamboo prototypes
  - Extensive 3D Warehouse library
  - Best for: Initial design concepts and bamboo frameworks

  **Blender** (link: https://www.blender.org/)
  - Professional-grade 3D suite (100% free)
  - Advanced rendering and animation
  - Photorealistic material systems
  - Best for: Client presentations and marketing visuals

  **FreeCAD** (link: https://www.freecad.org/)
  - Parametric CAD modeling
  - Generate accurate 2D technical drawings
  - Architecture and BIM workflows
  - Best for: Construction documents and engineering drawings

- **VALIDATE**: Each tool has description, features, best use cases, external link

#### 17. WRITE FAQ questions and answers

- **IMPLEMENT**: Add comprehensive FAQ content
- **FILE**: `src/sections/CourseFAQ.tsx`
- **FAQs**:

  **Q: Is this course really free?**
  A: Yes! This course is 100% free as part of BioBuilds' mission to promote sustainable building practices in the Philippines. All tools we teach (SketchUp Free, Blender, FreeCAD) are also free to download and use.

  **Q: Do I need prior 3D design experience?**
  A: No prior experience needed! The course starts from the basics. If you can use a computer and are interested in sustainable building, you can learn these tools.

  **Q: What software do I need to install?**
  A: You'll need SketchUp Free (browser-based, no install), Blender (free download), and FreeCAD (free download). We'll guide you through setup in Module 1. Total install size is approximately 1-2 GB.

  **Q: How long does the course take to complete?**
  A: The course includes approximately 12 hours of content across 6 modules. You can learn at your own pace - some students complete it in a weekend, others spread it over a few weeks.

  **Q: Will I get a certificate?**
  A: Currently, this is an informal educational resource. We're exploring options for certificates or badges in future versions based on student feedback.

  **Q: Can I design my own bamboo or ricecrete project?**
  A: Absolutely! That's the goal. By the end of the course, you'll have the skills to design your own sustainable building projects. Module 6 includes project templates to get you started.

  **Q: I'm based outside the Philippines - can I still take the course?**
  A: Yes! The design principles and tools apply globally. While BioBuilds is Philippine-based, bamboo and natural building materials are used worldwide.

  **Q: What if I get stuck or have questions?**
  A: Contact us at [EMAIL] or join our community [LINK TBD]. We're building a community of natural building enthusiasts and happy to help!

- **VALIDATE**: At least 8 comprehensive FAQs covering common questions

#### 18. ADD icons and visual polish

- **IMPLEMENT**: Ensure all sections have appropriate Lucide icons and visual hierarchy
- **FILES**: All course section files
- **ICONS**:
  - CourseOutcomes: `Check` for each outcome
  - Module cards: `BookOpen`, `Boxes`, `Building`, `Sparkles`, `Ruler`, `FolderOpen`
  - Tools: Consider adding `Laptop`, `Paintbrush`, `PenTool` icons
- **TYPOGRAPHY**: Consistent heading sizes (h2 for section titles, h3 for subsections)
- **SPACING**: Proper padding and margins using Tailwind (Section component handles base spacing)
- **VALIDATE**: Visual scan - page looks polished and professional

#### 19. ENSURE mobile-responsive layouts

- **IMPLEMENT**: Test and refine responsive behavior on all sections
- **BREAKPOINTS**:
  - Mobile (< 768px): Single column layouts, stacked cards
  - Tablet (768px - 1024px): 2-column grids
  - Desktop (> 1024px): 3-column grids where appropriate
- **TEST**: Use browser dev tools to test each breakpoint
- **PATTERN**: Follow mobile-first pattern used throughout codebase
- **VALIDATE**: All sections are readable and functional on mobile

#### 20. ADD CTA sections

- **IMPLEMENT**: Add "Get Started" CTA section at bottom of LearnPage
- **FILE**: Create `src/sections/CourseGetStarted.tsx`
- **STRUCTURE**:
  ```tsx
  <Section id="get-started" variant="dark">
    <div className="text-center">
      <h2 className="text-3xl font-bold text-white">Ready to Start Learning?</h2>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-300">
        The course is currently in development. Get notified when it launches!
      </p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
        <Button size="lg" asChild>
          <a href="/#contact">Contact Us for Updates</a>
        </Button>
        <Button variant="outline" size="lg" asChild>
          <a href="/#product">Learn About Our Eco Blocks</a>
        </Button>
      </div>
    </div>
  </Section>
  ```
- **GOTCHA**: Course content isn't ready yet - CTA should be "get notified" or "contact for updates"
- **VALIDATE**: CTA section renders at bottom of page with clear action

---

### Phase 4: Testing, Validation & Documentation

#### 21. TEST routing and navigation

- **IMPLEMENT**: Comprehensive routing tests
- **STEPS**:
  1. Test direct URL access: http://localhost:5173/learn
  2. Test navigation from home page (manually add test link temporarily if needed)
  3. Test browser back/forward buttons
  4. Test anchor links within /learn page (#curriculum, #faq, etc.)
  5. Test links from /learn back to home page (/#contact, /#product)
- **VALIDATE**: All navigation works smoothly, no broken links

#### 22. TEST responsive behavior

- **IMPLEMENT**: Test all breakpoints on LearnPage
- **DEVICES**: Mobile (375px), Tablet (768px), Desktop (1440px)
- **SECTIONS**: Test each section (CourseHero, CourseCurriculum, CourseOutcomes, ToolsOverview, CourseFAQ, CourseGetStarted)
- **CHECKS**:
  - Text is readable at all sizes
  - Images/icons scale appropriately
  - Buttons are tappable on mobile (min 44px touch target)
  - Grid layouts stack correctly on mobile
  - No horizontal scroll on any breakpoint
- **VALIDATE**: Page is fully functional on all device sizes

#### 23. VERIFY design consistency

- **IMPLEMENT**: Ensure LearnPage matches BioBuilds design system
- **CHECKS**:
  - Colors match: charcoal (#3C3C3C), gold (#9E7A38), neutrals
  - Typography uses same font stack and sizes as main site
  - Button styles consistent with existing CTAs
  - Card styles match shadcn/ui patterns used elsewhere
  - Section spacing (py-16, px-4) matches Section component defaults
  - Dark sections use same dark gradient as Hero
- **VALIDATE**: LearnPage looks like part of BioBuilds site, not a separate design

#### 24. VALIDATE accessibility

- **IMPLEMENT**: Accessibility audit of LearnPage
- **CHECKS**:
  - All images have alt text (if any)
  - All icons have descriptive `aria-label` or are decorative
  - Keyboard navigation works (Tab through all interactive elements)
  - Focus states visible on buttons and links
  - Color contrast meets WCAG AA (dark text on light bg, light text on dark bg)
  - Accordion triggers are keyboard accessible
  - Heading hierarchy is semantic (h1 -> h2 -> h3, no skips)
- **TOOLS**: Use browser dev tools Lighthouse audit
- **VALIDATE**: No critical accessibility issues

#### 25. TEST build and preview

- **IMPLEMENT**: Test production build works with client-side routing
- **COMMANDS**:
  ```bash
  pnpm build
  pnpm preview
  ```
- **TEST**:
  - Visit http://localhost:4173/ (home page)
  - Visit http://localhost:4173/learn (course page)
  - Refresh page at /learn - should still work (not 404)
- **GOTCHA**: If /learn gives 404 on refresh in preview, may need server-side routing config for DreamHost deployment
- **VALIDATE**: Both routes work in production preview mode

#### 26. UPDATE PRD with Phase 4

- **IMPLEMENT**: Add Digital Design Course as new implementation phase in PRD
- **FILE**: `.claude/PRD.md`
- **LOCATION**: After Phase 3 (line ~355), before section "## 12. Success Criteria"
- **ADD**:

```markdown
### Phase 4: Digital Design Course Page (Hidden)

Create a comprehensive digital design course landing page at `/learn` teaching users how to design bamboo structures and cast-in-place ricecrete/ecocrete using free 3D tools.

- [ ] **Routing setup** — Install react-router-dom, refactor App.tsx to support multiple routes
- [ ] **HomePage component** — Extract existing single-page content into HomePage route
- [ ] **LearnPage structure** — Create course landing page with 6 sections
- [ ] **CourseHero section** — Hero with course value proposition and CTAs
- [ ] **CourseCurriculum section** — 6 module cards covering SketchUp, Blender, FreeCAD, bamboo design, ricecrete formwork
- [ ] **CourseOutcomes section** — "What You'll Learn" key outcomes and skills
- [ ] **ToolsOverview section** — Overview of 3 free design tools with external links
- [ ] **CourseFAQ section** — Accordion with 8+ frequently asked questions
- [ ] **CourseGetStarted section** — CTA for course updates (content in development)
- [ ] **Content writing** — Complete module descriptions, learning outcomes, tool features, FAQs
- [ ] **Responsive design** — Mobile-first layouts, test all breakpoints
- [ ] **Accessibility** — WCAG AA compliance, keyboard navigation, semantic HTML
- [ ] **Testing** — Route navigation, anchor links, production build validation

**Note**: The `/learn` page is initially hidden (not in main navigation). This phase creates the page infrastructure and content. A future phase will "unhide" it by adding navigation links when course content is ready to launch publicly.
```

- **VALIDATE**: PRD.md updated with Phase 4, properly formatted

#### 27. DOCUMENT unhiding instructions

- **IMPLEMENT**: Create clear instructions for future unhiding of /learn page
- **FILE**: Create `.claude/notes/unhiding-learn-page.md`
- **CONTENT**:

```markdown
# Unhiding the /learn Page

The digital design course page at `/learn` is currently hidden from main navigation. When ready to make it public, follow these steps:

## 1. Update Header Navigation

**File**: `src/components/layout/Header.tsx`

**Current** (line 14-21):
```tsx
const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Benefits", href: "#benefits" },
  { label: "Product", href: "#product" },
  { label: "Why Rice Husks", href: "#why-rice" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const
```

**Change to**:
```tsx
const navLinks = [
  { label: "Home", href: "/" },
  { label: "Benefits", href: "/#benefits" },
  { label: "Product", href: "/#product" },
  { label: "Why Rice Husks", href: "/#why-rice" },
  { label: "Learn", href: "/learn" }, // NEW - add course page
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const
```

**Note**: All anchor hrefs need "#/" prefix when using React Router for cross-page anchor links.

## 2. Update Footer Navigation (if applicable)

**File**: `src/components/layout/Footer.tsx`

Add similar link to footer navigation if footer includes site map links.

## 3. Test Navigation

- Click "Learn" in header → should navigate to /learn page
- Click other nav links from /learn → should navigate to home page with anchor scroll
- Test mobile menu includes "Learn" link

## 4. Update PRD Phase 4 Checkbox

Mark Phase 4 as complete in `.claude/PRD.md` once page is public.

## 5. Consider Announcement

- Add "New Course!" badge to Learn nav link
- Add banner on home page announcing the course
- Social media announcement
- Email list notification (if applicable)
```

- **VALIDATE**: Documentation file created with clear unhiding steps

---

## TESTING STRATEGY

### Unit Tests

**Out of Scope for MVP** - This is a static marketing page without complex logic. Visual/functional testing via manual QA is sufficient for launch. Consider adding Vitest unit tests in future for:
- Component rendering (does each section render without errors?)
- Props validation (CourseModuleCard accepts correct props)
- Link href accuracy (all external links point to correct URLs)

### Integration Tests

**Manual Integration Testing** (use this instead of automated tests for MVP):

1. **Route Integration**
   - Navigate from home (/) to course (/learn) via test link
   - Navigate from course back to home via CTA links
   - Test browser back/forward buttons
   - Test direct URL access to /learn
   - Test anchor links within /learn page

2. **Layout Integration**
   - Header and Footer render correctly on both / and /learn routes
   - Header sticky behavior works on course page
   - Mobile menu (Sheet) works on course page

3. **Cross-Page Links**
   - "Contact Us for Updates" CTA links to /#contact (home page contact section)
   - "Learn About Our Eco Blocks" CTA links to /#product (home page product section)
   - Both links navigate correctly AND scroll to anchor

### Edge Cases

1. **Direct /learn URL Access**
   - User bookmarks /learn and visits directly
   - Should load page without errors
   - Header/Footer should render

2. **Page Refresh at /learn**
   - User refreshes browser while on /learn route
   - Should reload course page, not 404
   - **CRITICAL FOR DEPLOYMENT**: Ensure web server (DreamHost) handles client-side routing

3. **Accordion Interactions**
   - Open/close FAQ items - only one should be open at a time (type="single")
   - Keyboard navigation (Enter/Space to toggle)
   - Smooth expand/collapse transitions

4. **External Links**
   - SketchUp, Blender, FreeCAD tool links open in new tab
   - Links are correct URLs (not broken)

5. **Mobile Menu**
   - /learn page works in mobile menu
   - Menu closes after clicking nav link
   - No navigation links to /learn yet (hidden), but if manually accessed, header still works

---

## VALIDATION COMMANDS

Execute every command to ensure zero regressions and 100% feature correctness.

### Level 1: Syntax & Style

```bash
# TypeScript type checking
pnpm tsc -b

# ESLint code quality check
pnpm lint

# Check for type errors in new files specifically
pnpm tsc --noEmit src/pages/LearnPage.tsx src/pages/HomePage.tsx src/sections/Course*.tsx
```

**Success Criteria**: Zero TypeScript errors, zero ESLint errors

### Level 2: Build Validation

```bash
# Production build
pnpm build

# Check build output size (should be reasonable, no huge bundle)
ls -lh dist/assets/*.js

# Preview production build
pnpm preview
```

**Success Criteria**: Build completes without errors, preview server starts successfully

### Level 3: Route Testing

**Manual Testing Steps**:

```bash
# Start dev server
pnpm dev
```

Then in browser:

1. Visit http://localhost:5173/ → Home page loads with all sections
2. Visit http://localhost:5173/learn → Course page loads with all sections
3. Test anchor links: Click "View Curriculum" button in CourseHero → scrolls to #curriculum
4. Test cross-page links: Click "Learn About Our Eco Blocks" CTA → navigates to /#product
5. Test browser back button → returns to /learn
6. Refresh page at /learn → page reloads successfully (not 404)

**Success Criteria**: All navigation works, no console errors, smooth scrolling

### Level 4: Responsive & Accessibility Testing

**Responsive Testing**:

```bash
# Use browser dev tools device emulation
```

Test at:
- Mobile: 375px width (iPhone SE)
- Tablet: 768px width (iPad)
- Desktop: 1440px width

**Checks**:
- All sections readable and functional
- Module cards stack properly on mobile (1 col)
- Module cards show 2 cols on tablet, 3 cols on desktop
- No horizontal scroll at any size
- Buttons are tappable (min 44px)

**Accessibility Testing**:

```bash
# Use browser Lighthouse audit
```

Run Lighthouse in dev tools:
- Accessibility score > 90
- No critical accessibility issues
- Keyboard navigation works (Tab through all interactive elements)

**Success Criteria**: Responsive on all breakpoints, Lighthouse accessibility > 90

### Level 5: Content Validation

**Manual Content Review**:

1. **CourseHero**: Value prop clear, CTAs work
2. **CourseCurriculum**: 6 modules with titles, descriptions, icons, difficulty, duration
3. **CourseOutcomes**: 6+ learning outcomes with check icons
4. **ToolsOverview**: 3 tools (SketchUp, Blender, FreeCAD) with descriptions and external links
5. **CourseFAQ**: 8+ FAQs with expand/collapse working
6. **CourseGetStarted**: CTA section with links back to home page

**Success Criteria**: All content present, no placeholder text like "Lorem ipsum" or "Coming soon..." (except in Get Started section noting course is in development)

---

## ACCEPTANCE CRITERIA

- [x] React Router installed and configured correctly
- [x] Existing home page refactored into HomePage component without breaking functionality
- [x] New LearnPage accessible at /learn route
- [x] All 6 course sections created and rendering (CourseHero, CourseCurriculum, CourseOutcomes, ToolsOverview, CourseFAQ, CourseGetStarted)
- [x] Course curriculum includes 6 modules with detailed descriptions
- [x] Learning outcomes section highlights key skills (6+ outcomes)
- [x] Tools overview covers SketchUp, Blender, FreeCAD with external links
- [x] FAQ section has 8+ questions with accordion expand/collapse
- [x] All TypeScript files compile without errors (pnpm tsc -b passes)
- [x] All ESLint checks pass (pnpm lint passes)
- [x] Production build succeeds (pnpm build completes)
- [x] Both routes (/ and /learn) work in development and production preview
- [x] Mobile responsive: all sections functional on 375px, 768px, 1440px widths
- [x] Accessibility: Lighthouse score > 90, keyboard navigation works
- [x] Design consistency: LearnPage matches BioBuilds color palette, typography, component styles
- [x] Cross-page navigation: Links from /learn to /#contact and /#product work correctly
- [x] PRD updated with Phase 4: Digital Design Course
- [x] Unhiding instructions documented for future reference
- [x] No regressions: Home page (/) still works exactly as before
- [x] /learn page is hidden from navigation (no nav links point to it yet)

---

## COMPLETION CHECKLIST

- [ ] All tasks completed in order (1-27)
- [ ] Each task validation passed immediately
- [ ] All validation commands executed successfully (Level 1-5)
- [ ] Full test suite passes (manual testing checklist completed)
- [ ] No TypeScript or linting errors
- [ ] Manual testing confirms feature works (routing, navigation, responsive, accessibility)
- [ ] Acceptance criteria all met (checked above)
- [ ] Code follows project patterns (Section wrapper, component naming, imports)
- [ ] PRD updated with Phase 4
- [ ] Unhiding documentation created for future phase

---

## NOTES

### Design Decisions

**Why React Router?**
- BioBuilds is currently a single-page app, but adding a course page requires multi-route architecture
- React Router is the standard routing solution for React apps, lightweight and well-documented
- Enables future expansion (more pages: blog, gallery, pricing, etc.)

**Why Hidden from Navigation Initially?**
- Course content is being outlined but not yet ready for public consumption
- Allows development and content creation without rushing launch
- Page can be tested, refined, and filled with content before announcing
- Unhiding is simple: update Header navLinks and mark Phase 4 complete

**Why Free Course?**
- Aligns with BioBuilds mission: educate Philippine market on sustainable building
- Lead generation tool: engages potential customers interested in natural materials
- Positions BioBuilds as thought leaders, not just product sellers
- Lower barrier to entry than paid course - builds trust and community

**Why These 3 Tools (SketchUp, Blender, FreeCAD)?**
- All are free and widely used in architecture/design community
- SketchUp: Best for beginners, intuitive, great for quick bamboo framework modeling
- Blender: Industry-standard visualization, free alternative to expensive rendering software
- FreeCAD: Open-source CAD, generates technical drawings builders need
- Covers full workflow: concept (SketchUp) → visualization (Blender) → documentation (FreeCAD)

**Why Bamboo + Ricecrete Focus?**
- BioBuilds manufactures rice husk eco-blocks, but also exploring bamboo and cast-in-place ricecrete
- Bamboo is abundant in Philippines and globally popular sustainable material
- Cast-in-place ricecrete (like hempcrete) is growing alternative to blocks for certain applications
- Course positions BioBuilds in broader sustainable building ecosystem, not just block sales

### Implementation Risks

**Risk: React Router SPA Routing on DreamHost Shared Hosting**
- **Issue**: Client-side routing (React Router) requires server to serve index.html for all routes, not just /
- **Impact**: Direct URL access to /learn or page refresh at /learn might 404 if server not configured
- **Mitigation**: Test in `pnpm preview` (simulates production). If 404, add `.htaccess` file to dist/ before deployment:
  ```apache
  <IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteBase /
    RewriteRule ^index\.html$ - [L]
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule . /index.html [L]
  </IfModule>
  ```
- **Validation**: Test on staging URL before deploying to production biobuildsystems.com

**Risk: Content Not Ready**
- **Issue**: Course modules, FAQs, outcomes are outlined but content needs writing
- **Impact**: Phase 3 (content population) may take longer than implementation if BioBuilds team needs to create content
- **Mitigation**: Phase 2 creates structure with placeholder content. Phase 3 refines. CourseGetStarted CTA notes "course in development"
- **Recommendation**: User should prepare module content, FAQs, tool descriptions before Phase 3, or work with Claude iteratively to write content

**Risk: Scope Creep - Actual Course Platform**
- **Issue**: User might expect full course platform (video hosting, progress tracking, user accounts)
- **Impact**: This plan only creates a course landing page, not a learning management system (LMS)
- **Mitigation**: Plan explicitly scopes to "landing page" and "course overview". Actual course delivery (videos, exercises, progress) is out of scope for MVP.
- **Future Enhancement**: Embed videos (YouTube/Vimeo), link to external course platform (Teachable, Thinkific), or build custom LMS later

### Future Enhancements (Post-MVP)

**After Phase 4 Launch:**

1. **Unhide /learn in Navigation** - Add to Header nav links when course content is public
2. **Actual Course Content** - Embed videos, downloadable resources, interactive exercises
3. **Email List Integration** - Capture emails for "notify when course launches" CTA
4. **Progress Tracking** - localStorage or backend to save user's course progress
5. **Community Forum** - Discussion board for students to share designs and ask questions
6. **Project Gallery** - User-submitted bamboo/ricecrete designs showcase
7. **Certificates** - Generate PDF certificates on course completion
8. **Multi-Language** - Translate course into Filipino/Tagalog
9. **Advanced Modules** - Structural engineering, permitting, cost estimation
10. **Partnerships** - Collaborate with bamboo suppliers, ricecrete formulators, architects for guest modules

### Key Assumptions

- User has basic familiarity with React, TypeScript, Tailwind (or is comfortable learning)
- BioBuilds team will provide course content (module descriptions, FAQ answers) or work with AI to generate
- /learn page will eventually be made public (not stay hidden forever)
- DreamHost shared hosting supports .htaccess rewrites for SPA routing (standard for most shared hosting)
- No backend or database needed for MVP (static page only)
- External links to SketchUp, Blender, FreeCAD are acceptable (not hosting tool downloads)

---

## Confidence Score

**8/10** - High confidence in one-pass implementation success

**Reasoning:**
- ✅ Clear scope: Landing page only, not full course platform
- ✅ Existing patterns well-documented (Section wrapper, shadcn/ui, responsive grids)
- ✅ React Router is standard and well-documented
- ✅ All dependencies are available and compatible (react-router-dom, shadcn accordion)
- ✅ Validation plan is comprehensive (TypeScript, build, manual testing)
- ⚠️ Minor risk: Client-side routing .htaccess config on DreamHost (easily addressable)
- ⚠️ Minor risk: Content writing in Phase 3 may require iteration (but structure allows for placeholders)

**Confidence Boosters:**
- Plan includes specific code examples for every pattern
- File paths and line numbers referenced for all patterns to follow
- Validation commands are executable and clear
- Edge cases identified and mitigation strategies provided
- Unhiding instructions documented for future, reducing scope confusion

**Confidence Detractors:**
- Content creation (module descriptions, FAQs) depends on user's domain knowledge or AI assistance - may need iteration
- First time adding routing to this project - potential for small hiccups, but React Router is straightforward

**Overall**: This plan is comprehensive, actionable, and designed for one-pass implementation. An execution agent with access to this plan, the codebase patterns, and React Router docs should succeed on the first attempt. Main variable is content quality (Phase 3), but structure is solid.
