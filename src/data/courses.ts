import {
  Hammer,
  Monitor,
  TreePine,
  Wrench,
  Blocks,
  BrickWall,
  Landmark,
  FolderOpen,
  Laptop,
  Boxes,
  Building,
  Sparkles,
  Ruler,
  Trophy,
} from "lucide-react"
import type { Course, Module } from "@/types/course"

// Building course lesson imports
import { buildingModule1Lessons } from "./lessons/building/module-1"
import { buildingModule2Lessons } from "./lessons/building/module-2"
import { buildingModule3Lessons } from "./lessons/building/module-3"
import { buildingModule4Lessons } from "./lessons/building/module-4"
import { buildingModule5Lessons } from "./lessons/building/module-5"
import { buildingModule6Lessons } from "./lessons/building/module-6"

// Design course lesson imports
import { designModule1Lessons } from "./lessons/design/module-1"
import { designModule2Lessons } from "./lessons/design/module-2"
import { designModule3Lessons } from "./lessons/design/module-3"
import { designModule4Lessons } from "./lessons/design/module-4"
import { designModule5Lessons } from "./lessons/design/module-5"
import { designModule6Lessons } from "./lessons/design/module-6"

// ---------------------------------------------------------------------------
// Course A: Building with Bamboo & Ecocrete
// ---------------------------------------------------------------------------

const buildingModules: Module[] = [
  {
    id: "b-module-1",
    moduleNumber: 1,
    title: "Bamboo as a Building Material",
    description:
      "Understand bamboo's structural properties, species selection, treatment, and quality grading for construction use.",
    topics: [
      "Bamboo structural properties and strengths",
      "Key design principles for bamboo structures",
      "Species selection for builders",
      "Treatment and preservation techniques",
    ],
    duration: "~1.5 hours",
    difficulty: "Beginner",
    icon: TreePine,
    lessons: buildingModule1Lessons,
  },
  {
    id: "b-module-2",
    moduleNumber: 2,
    title: "Bamboo Structural Systems",
    description:
      "Master post-and-beam construction, joinery techniques, load paths, and roof framing for bamboo buildings.",
    topics: [
      "Post-and-beam structural systems",
      "Bamboo joinery techniques",
      "Load paths and bracing",
      "Roof framing for typhoon zones",
    ],
    duration: "~2 hours",
    difficulty: "Intermediate",
    icon: Wrench,
    lessons: buildingModule2Lessons,
  },
  {
    id: "b-module-3",
    moduleNumber: 3,
    title: "Ricecrete & Ecocrete",
    description:
      "Learn the science of rice husk concrete — mix design, material properties, curing, and performance testing.",
    topics: [
      "Ricecrete and limecrete fundamentals",
      "Cast-in-place building system",
      "Mix design and testing",
      "Curing and finishing techniques",
    ],
    duration: "~2 hours",
    difficulty: "Intermediate",
    icon: Blocks,
    lessons: buildingModule3Lessons,
  },
  {
    id: "b-module-4",
    moduleNumber: 4,
    title: "Formwork & Wall Systems",
    description:
      "Design and build formwork for ricecrete walls including door and window openings and reinforcement.",
    topics: [
      "Formwork design principles",
      "Wall openings, bucks, and lintels",
      "Reinforcement techniques",
      "Cast-in-place construction sequence",
    ],
    duration: "~2.5 hours",
    difficulty: "Intermediate",
    icon: BrickWall,
    lessons: buildingModule4Lessons,
  },
  {
    id: "b-module-5",
    moduleNumber: 5,
    title: "Foundations & Hybrid Systems",
    description:
      "Foundation options for bamboo structures and how bamboo frames integrate with ricecrete infill walls.",
    topics: [
      "Foundation systems for bamboo buildings",
      "Bamboo-to-concrete connections",
      "Hybrid bamboo-ricecrete wall systems",
      "Floor systems and utilities integration",
    ],
    duration: "~2 hours",
    difficulty: "Intermediate",
    icon: Landmark,
    lessons: buildingModule5Lessons,
  },
  {
    id: "b-module-6",
    moduleNumber: 6,
    title: "Case Studies & Project Planning",
    description:
      "Explore real-world bamboo and ricecrete buildings and plan your own first build.",
    topics: [
      "Bamboo community hall case study",
      "Ricecrete family home case study",
      "Grid-shell pavilion case study",
      "Planning your first project",
    ],
    duration: "~1 hour",
    difficulty: "All Levels",
    icon: FolderOpen,
    lessons: buildingModule6Lessons,
  },
]

export const buildingCourse: Course = {
  id: "course-building",
  slug: "building",
  title: "Building with Bamboo & Ecocrete",
  subtitle: "Material science, structural systems & construction techniques",
  description:
    "Learn the fundamentals of bamboo and ricecrete construction — from material properties and treatment to structural systems, formwork, and real-world case studies. No software required. Designed for builders, architects, and anyone interested in sustainable construction.",
  icon: Hammer,
  modules: buildingModules,
  estimatedHours: 11,
  level: "All Levels",
  prerequisites: [],
}

// ---------------------------------------------------------------------------
// Course B: 3D Design for Natural Building
// ---------------------------------------------------------------------------

const designModules: Module[] = [
  {
    id: "d-module-1",
    moduleNumber: 1,
    title: "SketchUp Fundamentals",
    description:
      "Get started with 3D modeling — learn the digital design workflow and master SketchUp Free for natural building design.",
    topics: [
      "Why digital design matters for natural construction",
      "The sketch-to-build design workflow",
      "SketchUp interface and navigation",
      "Essential modeling tools and techniques",
    ],
    duration: "~1.5 hours",
    difficulty: "Beginner",
    icon: Laptop,
    lessons: designModule1Lessons,
  },
  {
    id: "d-module-2",
    moduleNumber: 2,
    title: "Modeling Bamboo Structures",
    description:
      "Design complete bamboo frameworks in SketchUp — component libraries, floor plans, roof framing, and material takeoffs.",
    topics: [
      "Creating bamboo component libraries",
      "Designing complete floor plans",
      "Modeling roof structures",
      "Material takeoff and quantities",
    ],
    duration: "~2 hours",
    difficulty: "Beginner",
    icon: Boxes,
    lessons: designModule2Lessons,
  },
  {
    id: "d-module-3",
    moduleNumber: 3,
    title: "Modeling Ecocrete Walls & Formwork",
    description:
      "Model ricecrete wall systems in SketchUp — formwork panels, wall bays, and material calculations.",
    topics: [
      "Modeling formwork in SketchUp",
      "Calculating material quantities",
      "Wall system design project",
    ],
    duration: "~1.5 hours",
    difficulty: "Intermediate",
    icon: Building,
    lessons: designModule3Lessons,
  },
  {
    id: "d-module-4",
    moduleNumber: 4,
    title: "Visualization in Blender",
    description:
      "Import your SketchUp models into Blender and create photorealistic renderings for presentations.",
    topics: [
      "Importing SketchUp models into Blender",
      "Bamboo and ricecrete materials/textures",
      "Lighting and camera setup",
      "Rendering with Cycles",
    ],
    duration: "~3 hours",
    difficulty: "Intermediate",
    icon: Sparkles,
    lessons: designModule4Lessons,
  },
  {
    id: "d-module-5",
    moduleNumber: 5,
    title: "Technical Drawings in FreeCAD",
    description:
      "Generate dimensioned floor plans, sections, and elevations from your 3D models for construction use.",
    topics: [
      "FreeCAD interface and workbenches",
      "Generating 2D drawings from 3D models",
      "Dimensioning and annotation",
      "Exporting for builders and permits",
    ],
    duration: "~2.5 hours",
    difficulty: "Advanced",
    icon: Ruler,
    lessons: designModule5Lessons,
  },
  {
    id: "d-module-6",
    moduleNumber: 6,
    title: "Capstone: Full Design Package",
    description:
      "Bring everything together — complete a full design project from SketchUp model to Blender render to FreeCAD drawing set.",
    topics: [
      "Full design brief and project options",
      "Complete design-to-documentation pipeline",
    ],
    duration: "~0.5 hours",
    difficulty: "Advanced",
    icon: Trophy,
    lessons: designModule6Lessons,
  },
]

export const designCourse: Course = {
  id: "course-design",
  slug: "design",
  title: "3D Design for Natural Building",
  subtitle: "SketchUp, Blender & FreeCAD for sustainable architecture",
  description:
    "Learn to digitally design bamboo structures and ricecrete forms using free 3D tools — SketchUp for modeling, Blender for photorealistic rendering, and FreeCAD for technical drawings. Assumes basic building knowledge from the Building course or equivalent experience.",
  icon: Monitor,
  modules: designModules,
  estimatedHours: 11,
  level: "Beginner",
  prerequisites: [
    "Basic understanding of bamboo/ricecrete construction (Building course recommended)",
  ],
}

// ---------------------------------------------------------------------------
// Course registry and helper functions
// ---------------------------------------------------------------------------

export const courses: Course[] = [buildingCourse, designCourse]

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug)
}

export function getModuleInCourse(
  courseSlug: string,
  moduleId: string,
): Module | undefined {
  const course = getCourseBySlug(courseSlug)
  return course?.modules.find((m) => m.id === moduleId)
}

export function getLessonInCourse(
  courseSlug: string,
  moduleId: string,
  lessonId: string,
) {
  const mod = getModuleInCourse(courseSlug, moduleId)
  return mod?.lessons.find((l) => l.id === lessonId)
}

export function getNextLessonInCourse(
  courseSlug: string,
  moduleId: string,
  lessonId: string,
): { moduleId: string; lessonId: string } | null {
  const course = getCourseBySlug(courseSlug)
  if (!course) return null

  const mod = course.modules.find((m) => m.id === moduleId)
  if (!mod) return null

  const lessonIndex = mod.lessons.findIndex((l) => l.id === lessonId)
  if (lessonIndex === -1) return null

  // Next lesson in same module
  if (lessonIndex < mod.lessons.length - 1) {
    return { moduleId, lessonId: mod.lessons[lessonIndex + 1].id }
  }

  // First lesson in next module
  const moduleIndex = course.modules.findIndex((m) => m.id === moduleId)
  if (moduleIndex < course.modules.length - 1) {
    const nextModule = course.modules[moduleIndex + 1]
    return { moduleId: nextModule.id, lessonId: nextModule.lessons[0].id }
  }

  return null
}

export function getPrevLessonInCourse(
  courseSlug: string,
  moduleId: string,
  lessonId: string,
): { moduleId: string; lessonId: string } | null {
  const course = getCourseBySlug(courseSlug)
  if (!course) return null

  const mod = course.modules.find((m) => m.id === moduleId)
  if (!mod) return null

  const lessonIndex = mod.lessons.findIndex((l) => l.id === lessonId)
  if (lessonIndex === -1) return null

  // Previous lesson in same module
  if (lessonIndex > 0) {
    return { moduleId, lessonId: mod.lessons[lessonIndex - 1].id }
  }

  // Last lesson in previous module
  const moduleIndex = course.modules.findIndex((m) => m.id === moduleId)
  if (moduleIndex > 0) {
    const prevModule = course.modules[moduleIndex - 1]
    return {
      moduleId: prevModule.id,
      lessonId: prevModule.lessons[prevModule.lessons.length - 1].id,
    }
  }

  return null
}

export function getTotalLessonsInCourse(courseSlug: string): number {
  const course = getCourseBySlug(courseSlug)
  if (!course) return 0
  return course.modules.reduce((sum, m) => sum + m.lessons.length, 0)
}
