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
    title_ceb: "Kawayan isip Materyales sa Pagtukod",
    description:
      "Understand bamboo's structural properties, species selection, treatment, and quality grading for construction use.",
    description_ceb:
      "Sabta ang mga structural properties sa kawayan, pagpili og species, pagtambal, ug quality grading para sa konstruksyon.",
    topics: [
      "Bamboo structural properties and strengths",
      "Key design principles for bamboo structures",
      "Species selection for builders",
      "Treatment and preservation techniques",
    ],
    topics_ceb: [
      "Structural properties ug kusog sa kawayan",
      "Mga importanteng prinsipyo sa disenyo alang sa kawayan nga istruktura",
      "Pagpili og species alang sa mga magtutukod",
      "Mga teknik sa pagtambal ug pagpreserba",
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
    title_ceb: "Mga Structural System sa Kawayan",
    description:
      "Master post-and-beam construction, joinery techniques, load paths, and roof framing for bamboo buildings.",
    description_ceb:
      "Kabisado ang post-and-beam construction, mga teknik sa joinery, load paths, ug roof framing alang sa mga gambalay nga kawayan.",
    topics: [
      "Post-and-beam structural systems",
      "Bamboo joinery techniques",
      "Load paths and bracing",
      "Roof framing for typhoon zones",
    ],
    topics_ceb: [
      "Post-and-beam structural systems",
      "Mga teknik sa joinery sa kawayan",
      "Load paths ug bracing",
      "Roof framing para sa mga lugar nga may bagyo",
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
    title_ceb: "Ricecrete ug Ecocrete",
    description:
      "Learn the science of rice husk concrete — mix design, material properties, curing, and performance testing.",
    description_ceb:
      "Tun-i ang siyensiya sa rice husk concrete — mix design, mga properties sa materyales, curing, ug performance testing.",
    topics: [
      "Ricecrete and limecrete fundamentals",
      "Cast-in-place building system",
      "Mix design and testing",
      "Curing and finishing techniques",
    ],
    topics_ceb: [
      "Mga pundasyon sa ricecrete ug limecrete",
      "Cast-in-place nga sistema sa pagtukod",
      "Mix design ug pagsulti",
      "Mga teknik sa curing ug finishing",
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
    title_ceb: "Formwork ug mga Sistema sa Bungbong",
    description:
      "Design and build formwork for ricecrete walls including door and window openings and reinforcement.",
    description_ceb:
      "Mag-disenyo ug magtukod og formwork alang sa ricecrete walls lakip ang mga agianan sa pultahan ug bintana ug reinforcement.",
    topics: [
      "Formwork design principles",
      "Wall openings, bucks, and lintels",
      "Reinforcement techniques",
      "Cast-in-place construction sequence",
    ],
    topics_ceb: [
      "Mga prinsipyo sa disenyo sa formwork",
      "Mga agianan sa bungbong, bucks, ug lintels",
      "Mga teknik sa reinforcement",
      "Sunod-sunod nga paagi sa cast-in-place construction",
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
    title_ceb: "Mga Pundasyon ug Hybrid Systems",
    description:
      "Foundation options for bamboo structures and how bamboo frames integrate with ricecrete infill walls.",
    description_ceb:
      "Mga kapilian sa pundasyon alang sa kawayan nga istruktura ug kung unsaon pag-integrate sa kawayan frames sa ricecrete infill walls.",
    topics: [
      "Foundation systems for bamboo buildings",
      "Bamboo-to-concrete connections",
      "Hybrid bamboo-ricecrete wall systems",
      "Floor systems and utilities integration",
    ],
    topics_ceb: [
      "Mga sistema sa pundasyon alang sa kawayan nga gambalay",
      "Mga koneksyon sa kawayan-ngadto-sa-konkreto",
      "Hybrid nga kawayan-ricecrete wall systems",
      "Mga sistema sa salog ug utilities integration",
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
    title_ceb: "Mga Case Study ug Pagplano sa Proyekto",
    description:
      "Explore real-world bamboo and ricecrete buildings and plan your own first build.",
    description_ceb:
      "Susiha ang tinuod nga mga gambalay nga kawayan ug ricecrete ug planoha ang imong unang pagtukod.",
    topics: [
      "Ricecrete family home case study",
      "Grid-shell pavilion case study",
      "Planning your first project",
    ],
    topics_ceb: [
      "Case study sa ricecrete family home",
      "Case study sa grid-shell pavilion",
      "Pagplano sa imong unang proyekto",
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
  title_ceb: "Pagtukod gamit ang Kawayan ug Ecocrete",
  subtitle: "Material science, structural systems & construction techniques",
  subtitle_ceb: "Material science, structural systems ug mga teknik sa konstruksyon",
  description:
    "Learn the fundamentals of bamboo and ricecrete construction — from material properties and treatment to structural systems, formwork, and real-world case studies. No software required. Designed for builders, architects, and anyone interested in sustainable construction.",
  description_ceb:
    "Tun-i ang mga pundasyon sa konstruksyon gamit ang kawayan ug ricecrete — gikan sa mga properties sa materyales ug pagtambal hangtod sa structural systems, formwork, ug tinuod nga mga case study. Walay software nga gikinahanglan. Gidisenyo alang sa mga magtutukod, arkitekto, ug bisan kinsa nga interesado sa sustainable construction.",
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
