import type { Lesson } from "@/types/course"
import { module3Lessons } from "../module-3"

// Course B Module 3: Modeling Ecocrete Walls & Formwork
// Sources: M3-L3, M3-L5, M3-L6

export const designModule3Lessons: Lesson[] = [
  { ...module3Lessons[2], id: "d-lesson-1" }, // Modeling Formwork in SketchUp
  { ...module3Lessons[4], id: "d-lesson-2" }, // Calculating Material Quantities
  { ...module3Lessons[5], id: "d-lesson-3" }, // Module Project: Design a Ricecrete Wall System
]
