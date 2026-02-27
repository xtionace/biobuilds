import type { Lesson } from "@/types/course"
import { module2Lessons } from "../module-2"

// Course A Module 2: Bamboo Structural Systems
// Sources: M2-L1 (Structural Systems Deep Dive) + placeholder lessons

const existingLessons: Lesson[] = [
  { ...module2Lessons[0], id: "b-lesson-1" }, // Bamboo Structural Systems Deep Dive
]

const placeholderLessons: Lesson[] = [
  {
    id: "b-lesson-2",
    title: "Bamboo Joinery Techniques",
    duration: "15 min",
    content: [
      {
        type: "paragraph",
        text: "TODO: This lesson covers the practical craft of bamboo joinery — the physical techniques for cutting, fitting, and assembling bamboo connections on site. Content to include: fish-mouth cutting, lashing techniques, bolted joints, steel ring connectors, and mortar-filled base connections.",
      },
      {
        type: "heading",
        level: 2,
        text: "Joint Types Covered",
      },
      {
        type: "list",
        items: [
          "Fish-mouth joint: cutting technique, tool requirements, fitting process",
          "Lashed joints: rattan and rope wrapping patterns, tension and figure-8 lashing",
          "Through-bolt connections: drilling, mortar filling, washer placement",
          "Steel ring connectors: fabrication, sizing, installation",
        ],
      },
      {
        type: "warning",
        text: "This lesson is a placeholder. Full content with video tutorials is under development.",
      },
    ],
  },
  {
    id: "b-lesson-3",
    title: "Load Paths in Bamboo Frames",
    duration: "12 min",
    content: [
      {
        type: "paragraph",
        text: "TODO: This lesson covers how loads travel through a bamboo structure — from roof to foundation. Content to include: gravity load paths, lateral load paths (wind and earthquake), bracing requirements, and common failure modes.",
      },
      {
        type: "heading",
        level: 2,
        text: "Topics",
      },
      {
        type: "list",
        items: [
          "Gravity loads: roof → purlins → rafters → beams → columns → foundations",
          "Wind loads: cladding → frame → bracing → foundations",
          "Earthquake loads: mass × acceleration → lateral bracing → foundations",
          "Bracing patterns: cross-bracing, K-bracing, shear walls",
          "Common failure modes: connection failure, column buckling, foundation uplift",
        ],
      },
      {
        type: "warning",
        text: "This lesson is a placeholder. Full content with video tutorials is under development.",
      },
    ],
  },
  {
    id: "b-lesson-4",
    title: "Roof Framing for Bamboo Structures",
    duration: "15 min",
    content: [
      {
        type: "paragraph",
        text: "TODO: This lesson covers bamboo roof framing principles and construction techniques. Content to include: gable roofs, hip roofs, rafters, purlins, ridge beams, and typhoon-resistant detailing for Philippine conditions.",
      },
      {
        type: "heading",
        level: 2,
        text: "Topics",
      },
      {
        type: "list",
        items: [
          "Gable roof framing: ridge beam, rafters, wall plate, purlins",
          "Hip roof framing: hip rafters, jack rafters, valley detailing",
          "Roof pitch guidelines for Philippine typhoon zones (30–35°)",
          "Eave overhang sizing for rain protection (600–1200 mm)",
          "Tie-down connections for wind uplift resistance",
          "Roof covering attachment to bamboo purlins",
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
    title: "Building a Bamboo Post-and-Beam Frame",
    duration: "20 min",
    content: [
      {
        type: "paragraph",
        text: "TODO: This lesson is a construction walkthrough of building a bamboo post-and-beam frame from start to finish. Content to include: site preparation, foundation construction, post erection, beam assembly, bracing installation, and quality checkpoints.",
      },
      {
        type: "heading",
        level: 2,
        text: "Construction Sequence",
      },
      {
        type: "list",
        items: [
          "Site clearing and foundation layout",
          "Concrete plinth pouring and curing",
          "Post erection and temporary bracing",
          "Beam installation and permanent connection",
          "Diagonal bracing installation",
          "Roof framing and covering",
          "Quality checkpoints at each stage",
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
    title: "Module Project: Plan a Bamboo Pavilion Build",
    duration: "30 min",
    content: [
      {
        type: "paragraph",
        text: "TODO: This hands-on project walks you through planning a 4×6 m bamboo pavilion from a builder's perspective — complementing the digital design done in Course B. Content to include: creating a construction schedule, material list, tool requirements, labor plan, and safety checklist.",
      },
      {
        type: "heading",
        level: 2,
        text: "Project Deliverables",
      },
      {
        type: "list",
        items: [
          "Complete material list with quantities and local sourcing plan",
          "Construction sequence and timeline (week-by-week)",
          "Tool and equipment checklist",
          "Labor plan (number of workers, skills needed)",
          "Safety plan covering working at height and tool use",
          "Cost estimate in Philippine pesos",
        ],
      },
      {
        type: "warning",
        text: "This lesson is a placeholder. Full content is under development.",
      },
    ],
  },
]

export const buildingModule2Lessons: Lesson[] = [
  ...existingLessons,
  ...placeholderLessons,
]
