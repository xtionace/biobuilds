import type { Lesson } from "@/types/course"
import { module2Lessons } from "../module-2"

// Course B Module 2: Modeling Bamboo Structures
// Sources: M2-L2, M2-L3, M2-L4, M2-L5, M2-L6, M2-L7

export const designModule2Lessons: Lesson[] = [
  { ...module2Lessons[1], id: "d-lesson-1" }, // Creating a Bamboo Component Library
  { ...module2Lessons[2], id: "d-lesson-2" }, // Designing a Complete Floor Plan
  { ...module2Lessons[3], id: "d-lesson-3" }, // Modeling Bamboo Roof Structures
  { ...module2Lessons[4], id: "d-lesson-4" }, // Connection Details in 3D
  { ...module2Lessons[5], id: "d-lesson-5" }, // Material Takeoff: Counting Poles
  { ...module2Lessons[6], id: "d-lesson-6" }, // Module Project: Design a Small Bamboo Pavilion
]
