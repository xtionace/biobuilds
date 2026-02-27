import type { Lesson } from "@/types/course"
import { module1Lessons } from "../module-1"

// Course B Module 1: SketchUp Fundamentals
// Sources: M1-L1, M1-L5, M1-L6, M1-L7, M1-L8, M1-L9, M1-L10

export const designModule1Lessons: Lesson[] = [
  { ...module1Lessons[0], id: "d-lesson-1" }, // Why Digital Design for Natural Building?
  { ...module1Lessons[4], id: "d-lesson-2" }, // The Design Workflow: From Sketch to Build
  { ...module1Lessons[5], id: "d-lesson-3" }, // Setting Up SketchUp Free
  { ...module1Lessons[6], id: "d-lesson-4" }, // Essential SketchUp Tools
  { ...module1Lessons[7], id: "d-lesson-5" }, // Your First 3D Model: A Bamboo Pole
  { ...module1Lessons[8], id: "d-lesson-6" }, // Exploring 3D Warehouse
  { ...module1Lessons[9], id: "d-lesson-7" }, // Module Project: Design a Simple Bamboo Frame
]
