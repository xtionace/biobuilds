import {
  BookOpen,
  Boxes,
  Building,
  Sparkles,
  Ruler,
  FolderOpen,
} from "lucide-react"
import type { Module } from "@/types/course"
import { module1Lessons } from "./lessons/module-1"
import { module2Lessons } from "./lessons/module-2"
import { module3Lessons } from "./lessons/module-3"
import { module4Lessons } from "./lessons/module-4"
import { module5Lessons } from "./lessons/module-5"
import { module6Lessons } from "./lessons/module-6"

export const modules: Module[] = [
  {
    id: "module-1",
    moduleNumber: 1,
    title: "Introduction to Digital Design for Natural Building",
    description:
      "Get oriented with bamboo and ricecrete as building materials, and start modeling in SketchUp Free.",
    topics: [
      "Overview of bamboo & ricecrete as building materials",
      "Why digital design matters for natural construction",
      "Introduction to SketchUp, Blender & FreeCAD",
      "Setting up your free design workspace",
    ],
    duration: "~1.5 hours",
    difficulty: "Beginner",
    icon: BookOpen,
    lessons: module1Lessons,
  },
  {
    id: "module-2",
    moduleNumber: 2,
    title: "SketchUp Basics for Bamboo Structures",
    description:
      "Master SketchUp to design complete bamboo frameworks with connections, roofs, and material takeoffs.",
    topics: [
      "Creating bamboo component libraries",
      "Designing complete floor plans",
      "Modeling roof structures",
      "Material takeoff and quantities",
    ],
    duration: "~2 hours",
    difficulty: "Beginner",
    icon: Boxes,
    lessons: module2Lessons,
  },
  {
    id: "module-3",
    moduleNumber: 3,
    title: "Designing Cast-in-Place Ricecrete Forms",
    description:
      "Design formwork systems and wall bays for poured ricecrete walls, including door and window openings.",
    topics: [
      "Ricecrete as a building system",
      "Formwork design principles",
      "Wall openings and bucks",
      "Material quantity calculations",
    ],
    duration: "~2.5 hours",
    difficulty: "Intermediate",
    icon: Building,
    lessons: module3Lessons,
  },
  {
    id: "module-4",
    moduleNumber: 4,
    title: "Blender for Visualization & Rendering",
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
    lessons: module4Lessons,
  },
  {
    id: "module-5",
    moduleNumber: 5,
    title: "FreeCAD for Technical Drawings",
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
    lessons: module5Lessons,
  },
  {
    id: "module-6",
    moduleNumber: 6,
    title: "Project Gallery & Case Studies",
    description:
      "Explore real-world bamboo and ricecrete buildings and complete your own final design project.",
    topics: [
      "Real-world bamboo building case studies",
      "Ricecrete home case study",
      "Grid-shell pavilion walkthrough",
      "Your final design project",
    ],
    duration: "~1 hour",
    difficulty: "All Levels",
    icon: FolderOpen,
    lessons: module6Lessons,
  },
]

export const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0)

export function getModuleById(moduleId: string): Module | undefined {
  return modules.find((m) => m.id === moduleId)
}

export function getLessonById(moduleId: string, lessonId: string) {
  return getModuleById(moduleId)?.lessons.find((l) => l.id === lessonId)
}

export function getNextLesson(
  moduleId: string,
  lessonId: string,
): { moduleId: string; lessonId: string } | null {
  const module = getModuleById(moduleId)
  if (!module) return null

  const lessonIndex = module.lessons.findIndex((l) => l.id === lessonId)
  if (lessonIndex === -1) return null

  if (lessonIndex < module.lessons.length - 1) {
    return { moduleId, lessonId: module.lessons[lessonIndex + 1].id }
  }

  const moduleIndex = modules.findIndex((m) => m.id === moduleId)
  if (moduleIndex < modules.length - 1) {
    const nextModule = modules[moduleIndex + 1]
    return { moduleId: nextModule.id, lessonId: nextModule.lessons[0].id }
  }

  return null
}

export function getPrevLesson(
  moduleId: string,
  lessonId: string,
): { moduleId: string; lessonId: string } | null {
  const module = getModuleById(moduleId)
  if (!module) return null

  const lessonIndex = module.lessons.findIndex((l) => l.id === lessonId)
  if (lessonIndex === -1) return null

  if (lessonIndex > 0) {
    return { moduleId, lessonId: module.lessons[lessonIndex - 1].id }
  }

  const moduleIndex = modules.findIndex((m) => m.id === moduleId)
  if (moduleIndex > 0) {
    const prevModule = modules[moduleIndex - 1]
    return {
      moduleId: prevModule.id,
      lessonId: prevModule.lessons[prevModule.lessons.length - 1].id,
    }
  }

  return null
}
