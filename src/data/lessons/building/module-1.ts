import type { Lesson } from "@/types/course"
import { module1Lessons } from "../module-1"

// Course A Module 1: Bamboo as a Building Material
// Sources: M1-L2 (Understanding Bamboo), M1-L3 (Design Principles) + placeholder lessons

const existingLessons: Lesson[] = [
  { ...module1Lessons[1], id: "b-lesson-1" }, // Understanding Bamboo as a Building Material
  { ...module1Lessons[2], id: "b-lesson-2" }, // Key Design Principles for Bamboo Structures
]

const placeholderLessons: Lesson[] = [
  {
    id: "b-lesson-3",
    title: "Bamboo Species Selection for Builders",
    duration: "10 min",
    content: [
      {
        type: "paragraph",
        text: "TODO: This lesson covers how to select the right bamboo species for your building project. Content to be developed covering: Dendrocalamus asper, Guadua angustifolia, Bambusa blumeana, and their structural properties, availability, and suitability for different applications in the Philippines.",
      },
      {
        type: "heading",
        level: 2,
        text: "Species Comparison for Construction",
      },
      {
        type: "list",
        items: [
          "Dendrocalamus asper (Giant Bamboo) — thick-walled, excellent for posts and beams",
          "Bambusa blumeana (Kawayan Tinik) — strong, thorny, widely available in the Philippines",
          "Guadua angustifolia — the gold standard for structural bamboo (South American origin)",
          "Bambusa vulgaris (Kawayan Kiling) — common but less structural, suitable for secondary members",
        ],
      },
      {
        type: "warning",
        text: "This lesson is a placeholder. Full content with video tutorials and detailed species guides is under development.",
      },
    ],
  },
  {
    id: "b-lesson-4",
    title: "Bamboo Treatment and Preservation",
    duration: "12 min",
    content: [
      {
        type: "paragraph",
        text: "TODO: This lesson covers essential bamboo treatment methods to ensure durability. Content to be developed covering: borax-boric acid treatment, smoke treatment, vertical soak diffusion, and proper drying techniques.",
      },
      {
        type: "heading",
        level: 2,
        text: "Treatment Methods",
      },
      {
        type: "list",
        items: [
          "Borax-boric acid solution soak — the most effective and accessible treatment method",
          "Vertical soak diffusion (VSD) — treating freshly harvested bamboo while still green",
          "Smoke treatment — traditional method providing moderate protection",
          "Lime washing — surface treatment for additional pest deterrence",
        ],
      },
      {
        type: "warning",
        text: "This lesson is a placeholder. Full content with video tutorials is under development.",
      },
    ],
  },
  {
    id: "b-lesson-5",
    title: "Bamboo Grading and Quality Control",
    duration: "10 min",
    content: [
      {
        type: "paragraph",
        text: "TODO: This lesson covers how to grade bamboo culms for structural use. Content to be developed covering: age assessment, moisture content, visual defect grading, and acceptance/rejection criteria for building bamboo.",
      },
      {
        type: "heading",
        level: 2,
        text: "Grading Criteria",
      },
      {
        type: "list",
        items: [
          "Age: 3–5 years for structural use — assessed by culm sheath scars and color",
          "Moisture content: below 12% for treated, dried bamboo",
          "Visual defects: cracks, insect damage, fungal staining, splitting",
          "Straightness: maximum bow deviation per meter of length",
          "Wall thickness: minimum requirements for structural members",
        ],
      },
      {
        type: "warning",
        text: "This lesson is a placeholder. Full content with video tutorials is under development.",
      },
    ],
  },
  {
    id: "b-lesson-6",
    title: "Module Project: Evaluate and Source Bamboo",
    duration: "30 min",
    content: [
      {
        type: "paragraph",
        text: "TODO: This hands-on project has you evaluate local bamboo sources in your area. Content to be developed covering: identifying local bamboo suppliers, visiting a bamboo stand or supplier, assessing available species, grading sample culms, and creating a sourcing plan for a small building project.",
      },
      {
        type: "heading",
        level: 2,
        text: "Project Deliverables",
      },
      {
        type: "list",
        items: [
          "Identify at least 2 local bamboo sources within 50 km",
          "Photograph and document available species",
          "Grade 5 sample culms using the criteria from this module",
          "Estimate cost per linear meter for structural-grade bamboo",
          "Create a sourcing plan for a 3×3 m pavilion (from Module A2)",
        ],
      },
      {
        type: "warning",
        text: "This lesson is a placeholder. Full content is under development.",
      },
    ],
  },
]

export const buildingModule1Lessons: Lesson[] = [
  ...existingLessons,
  ...placeholderLessons,
]
