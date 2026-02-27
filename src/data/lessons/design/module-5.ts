import type { Lesson } from "@/types/course"
import { module5Lessons } from "../module-5"

// Course B Module 5: Technical Drawings in FreeCAD
// Sources: M5-L1 through M5-L7 (all)

export const designModule5Lessons: Lesson[] = [
  { ...module5Lessons[0], id: "d-lesson-1" }, // FreeCAD Interface and Basic Workflow
  { ...module5Lessons[1], id: "d-lesson-2" }, // Importing 3D Models into FreeCAD
  { ...module5Lessons[2], id: "d-lesson-3" }, // Creating a Floor Plan Drawing
  { ...module5Lessons[3], id: "d-lesson-4" }, // Sections and Elevations
  { ...module5Lessons[4], id: "d-lesson-5" }, // Dimensioning and Annotation
  { ...module5Lessons[5], id: "d-lesson-6" }, // Exporting and Printing
  { ...module5Lessons[6], id: "d-lesson-7" }, // Module Project: Full Drawing Set
]
