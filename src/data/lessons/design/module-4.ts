import type { Lesson } from "@/types/course"
import { module4Lessons } from "../module-4"

// Course B Module 4: Visualization in Blender
// Sources: M4-L1 through M4-L7 (all)

export const designModule4Lessons: Lesson[] = [
  { ...module4Lessons[0], id: "d-lesson-1" }, // Getting Started with Blender
  { ...module4Lessons[1], id: "d-lesson-2" }, // Importing Your SketchUp Model
  { ...module4Lessons[2], id: "d-lesson-3" }, // Materials: Bamboo and Ricecrete Textures
  { ...module4Lessons[3], id: "d-lesson-4" }, // Lighting for Natural Building
  { ...module4Lessons[4], id: "d-lesson-5" }, // Camera Setup and Composition
  { ...module4Lessons[5], id: "d-lesson-6" }, // Rendering with Cycles
  { ...module4Lessons[6], id: "d-lesson-7" }, // Module Project: Render Your Bamboo Pavilion
]
