import type { Lesson } from "@/types/course"

// Course B Module 2: Bamboo Structural Systems (Building Focus)
// Sources: M2-L1 (Structural Systems Deep Dive — building-oriented) + placeholder lessons

const existingLessons: Lesson[] = [
  {
    id: "b-lesson-1",
    title: "Bamboo Structural Systems Deep Dive",
    duration: "12 min",
    content: [
      {
        type: "paragraph",
        text: "Before you start building with bamboo, you need to understand how bamboo structures actually stand up. This lesson covers the main structural systems used in bamboo architecture — post-and-beam, grid-shell, and hybrid frames — and how to recognize which system suits your project.",
      },
      {
        type: "youtube",
        videoId: "pV97IVB5rbM",
        title: "Bamboo Construction: Making Fishmouth Joints",
        caption:
          "Homesteadin' Hawai'i walks through the process of making fishmouth joints — one of the most important connection techniques in bamboo construction.",
      },
      {
        type: "heading",
        level: 2,
        text: "Post-and-Beam: The Most Common System",
      },
      {
        type: "paragraph",
        text: "A post-and-beam structure uses vertical poles (posts) to carry horizontal members (beams) which in turn support the roof. It is the most common system for residential bamboo construction and the easiest to build because everything is rectilinear — straight posts, straight beams, right-angle connections.",
      },
      {
        type: "list",
        items: [
          "Posts: vertical bamboo poles, 80–150 mm diameter, embedded in concrete plinths",
          "Beams: horizontal poles spanning post to post, 60–100 mm diameter",
          "Purlins: secondary members spanning beam to beam, carrying roof panels",
          "Diagonal bracing: 45° members in each wall bay to resist lateral (wind/earthquake) loads",
          "Ridge beam: the topmost horizontal member at the roof peak",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Foundations: Connecting Bamboo to the Ground",
      },
      {
        type: "paragraph",
        text: "Bamboo must never sit directly on or in the ground — moisture causes rapid decay. Every bamboo post needs a concrete plinth or pier foundation that lifts the bamboo at least 200 mm above grade. The post is anchored to the plinth using a steel pin or threaded rod set into the concrete, with the bamboo pole's base internode filled with mortar to accept the pin.",
      },
      {
        type: "youtube",
        videoId: "Knf2P7wQnp8",
        title: "Concrete Pillars for Bamboo House",
        caption:
          "Nova Beaver demonstrates how to build concrete pillar foundations for a bamboo house — the critical interface between structure and ground.",
      },
      {
        type: "heading",
        level: 2,
        text: "Connections: Where Bamboo Structures Succeed or Fail",
      },
      {
        type: "paragraph",
        text: "Unlike timber, bamboo is hollow and cannot be simply nailed or bolted at its tip without splitting. Professional bamboo connections either fill the pole ends with mortar before bolting, use external steel rings, or use traditional lashing (rattan or rope). Mastering these connection techniques is the single most important skill in bamboo construction.",
      },
      {
        type: "list",
        items: [
          "Fishmouth joints: saddle-shaped cuts that let one pole sit snugly against another — requires practice with a grinder or chisel",
          "Mortar-filled bolted joints: fill the internode with cement mortar, drill through, and bolt — strongest connection for structural loads",
          "Lashed joints: rattan or rope wrapping in figure-8 or cross patterns — traditional, flexible, and effective for secondary members",
          "Steel ring connectors: fabricated metal rings that clamp around the pole — used in engineered bamboo structures",
        ],
      },
      {
        type: "tip",
        text: "For the Philippines: typhoon wind loads are the dominant design consideration for lateral bracing. Every wall bay should have at least one diagonal brace unless there are ricecrete infill walls providing sufficient shear resistance.",
      },
    ],
  },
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
