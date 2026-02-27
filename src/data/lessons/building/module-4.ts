import type { Lesson } from "@/types/course"
import { module3Lessons } from "../module-3"

// Course A Module 4: Formwork & Wall Systems
// Sources: M3-L2 (Formwork Design Principles), M3-L4 (Wall Openings) + placeholders

const existingLessons: Lesson[] = [
  { ...module3Lessons[1], id: "b-lesson-1" }, // Formwork Design Principles
  { ...module3Lessons[3], id: "b-lesson-2" }, // Wall Openings: Doors and Windows
]

const placeholderLessons: Lesson[] = [
  {
    id: "b-lesson-3",
    title: "Building Formwork Panels",
    duration: "15 min",
    content: [
      {
        type: "paragraph",
        text: "TODO: This lesson covers the practical construction of formwork panels for ricecrete casting. Content to include: plywood selection, panel sizing, stiffener placement, tie rod systems, and hardware for repeated assembly/disassembly.",
      },
      {
        type: "heading",
        level: 2,
        text: "Topics",
      },
      {
        type: "list",
        items: [
          "Plywood selection: marine-grade 12mm for durability and reuse",
          "Panel dimensions: matching lift height and wall bay width",
          "Stiffener framing: 50×50 mm timber at 300 mm centres",
          "Tie rod spacing and sizing for 250 mm wall thickness",
          "Release agent application for clean stripping",
          "Panel storage and maintenance for reuse",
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
    title: "Reinforcement in Ricecrete Walls",
    duration: "12 min",
    content: [
      {
        type: "paragraph",
        text: "TODO: This lesson covers reinforcement techniques for ricecrete walls where additional strength is needed. Content to include: bamboo strip reinforcement, mesh integration, corner detailing, and connection to the structural frame.",
      },
      {
        type: "heading",
        level: 2,
        text: "Topics",
      },
      {
        type: "list",
        items: [
          "When reinforcement is needed: corners, around openings, tall walls",
          "Bamboo strip reinforcement: preparing and placing split bamboo laths",
          "Mesh reinforcement: galvanized wire mesh placement",
          "Connection to bamboo frame: tying ricecrete wall to structural posts",
          "Lintel reinforcement over door and window openings",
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
    title: "Cast-in-Place Construction Sequence",
    duration: "18 min",
    content: [
      {
        type: "paragraph",
        text: "TODO: This lesson covers the complete step-by-step construction sequence for casting ricecrete walls. Content to include: preparation, mixing, packing, lift timing, and stripping procedures.",
      },
      {
        type: "heading",
        level: 2,
        text: "Construction Sequence",
      },
      {
        type: "list",
        items: [
          "Day 0: Install formwork panels and ties for first lift",
          "Day 0: Mix ricecrete — test consistency before packing into formwork",
          "Day 0: Pack and tamp in 100 mm layers within first lift height",
          "Day 1: Strip first lift, inspect, install formwork for second lift",
          "Day 1: Repeat mixing and packing for second lift",
          "Continue until full wall height reached (typically 8–12 lifts)",
          "Allow 4–6 weeks curing before applying lime render",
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
    title: "Module Project: Build a Sample Wall Panel",
    duration: "45 min",
    content: [
      {
        type: "paragraph",
        text: "TODO: This hands-on project has you plan and (optionally) build a small 600×600×250 mm sample ricecrete wall panel to test your mix design and practice the casting technique before committing to a full wall.",
      },
      {
        type: "heading",
        level: 2,
        text: "Project Deliverables",
      },
      {
        type: "list",
        items: [
          "Build simple test formwork (or describe the design)",
          "Calculate mix quantities for a 600×600×250 mm panel",
          "Document the mixing and packing process with photos",
          "Assess the cured panel after 7 days: surface quality, hardness, edges",
          "Lessons learned report: what worked, what to change for a full wall",
        ],
      },
      {
        type: "warning",
        text: "This lesson is a placeholder. Full content is under development.",
      },
    ],
  },
]

export const buildingModule4Lessons: Lesson[] = [
  ...existingLessons,
  ...placeholderLessons,
]
