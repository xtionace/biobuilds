import type { Lesson } from "@/types/course"

export const module6Lessons: Lesson[] = [
  {
    id: "lesson-1",
    title: "Case Study: Bamboo Community Hall",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Analyze a real 60 m² bamboo community hall from concept to completion",
          "Identify structural decisions: post spacing, bracing, roof system, and materials",
          "Learn how Modules 1–3 principles apply to a real project",
          "Evaluate design trade-offs for tropical climate and typhoon resistance",
        ],
      },
      {
        type: "paragraph",
        text: "This lesson walks through a real bamboo community building — from structural concept to completed structure. Watch the video below to see a bamboo building being designed and constructed, then read the design analysis.",
      },
      {
        type: "youtube",
        videoId: "tT_OLq1iWt0",
        title: "Bamboo Community Building — Design and Construction Walkthrough",
        caption: "Real bamboo community structure construction walkthrough. Search 'bamboo community hall construction' or 'IBUKU bamboo building' on YouTube.",
      },
      {
        type: "heading",
        level: 2,
        text: "Project Brief",
      },
      {
        type: "paragraph",
        text: "A 60 m² single-storey bamboo community hall for a barangay in Mindanao — meeting space, small stage area, and open walls for ventilation. Post-and-beam structure with woven bamboo walls and metal sheet roof. The design uses all the principles from Modules 1–3.",
      },
      {
        type: "list",
        items: [
          "Column grid: 3.0 m × 3.6 m (4 bays × 5 bays)",
          "Structural posts: 100 mm diameter Dendrocalamus asper, 4.0 m tall",
          "Roof pitch: 35° gable with 1.2 m eave overhang (typhoon zone)",
          "Walls: woven bamboo (amakan) panels — open at upper 1.0 m for ventilation",
          "Floor: compacted earth with lime stabilization",
          "Total bamboo poles: 42 structural posts, ~120 m of beam members, ~200 m of purlins",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Design Process",
      },
      {
        type: "list",
        items: [
          "Concept sketched on paper: room layout, column grid, roof form",
          "SketchUp model: full structural frame modeled in 2 days, material takeoff generated",
          "Blender render: exterior render presented to barangay council for approval",
          "FreeCAD drawings: floor plan, two elevations, and section submitted to MPDO",
          "Construction: 3-week build with 8 workers, all bamboo sourced within 15 km",
        ],
      },
      {
        type: "tip",
        text: "Key lesson from this project: the digital model revealed that one bay needed an additional diagonal brace that wasn't in the original sketch. Catching it in the model saved a costly on-site change.",
      },
    ],
  },
  {
    id: "lesson-2",
    title: "Case Study: Ricecrete Family Home",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Analyze a complete bamboo-ricecrete family home project from design to occupancy",
          "Review wall performance data: temperature, pest resistance, and fire behavior",
          "Understand realistic construction timelines and crew requirements",
          "Learn from practical lessons on formwork pacing and curing schedules",
        ],
      },
      {
        type: "paragraph",
        text: "This case study covers a two-bedroom family home combining a bamboo structural frame with cast-in-place ricecrete infill walls — the full bamboo + ricecrete system this course teaches you to design. Watch the video below showing a hempcrete home construction (the same system, different aggregate).",
      },
      {
        type: "youtube",
        videoId: "9d_wsoZS6j0",
        title: "Hempcrete House Build — Cast-in-Place Natural Wall Construction",
        caption: "Cast-in-place hempcrete home construction — the same system as ricecrete. Watch for formwork assembly, mix preparation, wall casting, and stripping. Search 'hempcrete house build' on YouTube.",
      },
      {
        type: "heading",
        level: 2,
        text: "Project Overview",
      },
      {
        type: "list",
        items: [
          "Total floor area: 48 m² (two bedrooms, living/dining, kitchen, bathroom)",
          "Structural frame: bamboo post-and-beam, posts at 2.4 m spacing",
          "Walls: 250 mm cast-in-place ricecrete infill (rice husk + lime)",
          "Roof: bamboo frame with clay tile covering",
          "Construction time: 8 weeks (4 weeks for frame + roof, 4 weeks for ricecrete walls)",
          "Cost: significantly below equivalent CHB construction at same size",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Ricecrete Wall Performance",
      },
      {
        type: "list",
        items: [
          "Interior temperature: consistently 4–6°C cooler than adjacent CHB building",
          "No pest entry in 2 years — alkaline lime environment repels insects",
          "Fire test: lime render surface does not ignite under direct flame exposure",
          "Curing: full wall strength achieved at 6 weeks; lime render applied at 8 weeks",
          "Maintenance: repoint exterior lime render every 5–7 years (low-cost)",
        ],
      },
      {
        type: "tip",
        text: "The most time-consuming part of this project was the formwork — setting, filling, waiting, and moving. Plan 3 lifts per wall section per week. A crew of 3 can cast approximately 15 m² of wall per day.",
      },
    ],
  },
  {
    id: "lesson-3",
    title: "Case Study: Bamboo Grid-Shell Pavilion",
    duration: "12 min",
    content: [
      {
        type: "overview",
        items: [
          "Understand how grid-shell structures differ from post-and-beam systems",
          "Learn the structural principles behind double curvature and form-finding",
          "See how flexible bamboo laths are bent into curved shapes on site",
          "Explore advanced design resources for grid-shell construction",
        ],
      },
      {
        type: "paragraph",
        text: "Grid-shell pavilions are among the most dramatic bamboo structures — curved surfaces made from a woven lattice of bamboo laths. Watch the video below for an example of bamboo grid-shell construction, then read the design analysis.",
      },
      {
        type: "youtube",
        videoId: "xEUNAif5394",
        title: "Bamboo Grid-Shell Pavilion — Design and Construction",
        caption: "Bamboo grid-shell structure construction. Search 'bamboo grid shell construction' or 'bamboo lattice dome' on YouTube.",
      },
      {
        type: "heading",
        level: 2,
        text: "What Makes Grid-Shells Different",
      },
      {
        type: "paragraph",
        text: "In a grid-shell, the structural efficiency comes from the double curvature of the surface — loads travel through the lattice as compression forces along the curved form, rather than as bending in beams. This means thinner, lighter elements can span much farther than in a flat post-and-beam system.",
      },
      {
        type: "list",
        items: [
          "Bamboo lath thickness: 20–40 mm (much thinner than structural posts)",
          "Grid spacing: typically 300–600 mm between crossing laths",
          "Form-finding: the shape must be a 'funicular' form — loads flow naturally without causing bending",
          "Modeling: grid-shells are modeled using form-finding plugins (Kangaroo for Rhino/Grasshopper)",
          "Construction: laths are flexible enough to bend into the curved form on site",
        ],
      },
      {
        type: "tip",
        text: "Grid-shell design is an advanced topic beyond this introductory course. If you want to explore it further, look into the Bamboo U advanced design course and the work of IBUKU architects in Bali — both use digital form-finding tools to design these structures.",
      },
    ],
  },
  {
    id: "lesson-4",
    title: "Your Project: Full Design Brief",
    duration: "20 min",
    content: [
      {
        type: "overview",
        items: [
          "Choose a capstone project: family home, pavilion, farm structure, or your own design",
          "Apply the complete design workflow from sketch to SketchUp to Blender to FreeCAD",
          "Produce a full deliverables package: model, render, and drawing set",
          "Follow professional presentation and documentation standards",
        ],
      },
      {
        type: "paragraph",
        text: "This is your final course project. Choose a project from the options below and apply the complete design workflow — from sketch concept through SketchUp model, Blender render, and FreeCAD drawing set.",
      },
      {
        type: "heading",
        level: 2,
        text: "Project Options",
      },
      {
        type: "list",
        items: [
          "Option A — Family Home: 2-bedroom, 50 m² bamboo frame + ricecrete walls. Practical, documented, permit-ready.",
          "Option B — Community Pavilion: 80 m² open bamboo pavilion for community events. Focus on roof structure and bracing.",
          "Option C — Farm Structure: Storage or drying shed for rice/agricultural use. Simple, functional, low-cost.",
          "Option D — Your Own: Design a building you actually want or need to build. Use the same deliverables list.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Required Deliverables",
      },
      {
        type: "list",
        items: [
          "1× Concept sketch (hand-drawn or digital) — floor plan and elevation",
          "1× SketchUp model with structural frame, walls, and roof",
          "1× Material takeoff spreadsheet (poles by size, ricecrete volume, formwork panels)",
          "1× Blender render — exterior hero shot in natural lighting",
          "1× FreeCAD drawing set: floor plan, front elevation, section, all dimensioned",
        ],
      },
      {
        type: "tip",
        text: "This is a learning project, not a professional commission. It's fine if proportions are slightly off or if you use simplified geometry. The goal is to practice the complete workflow end-to-end. You'll learn more from finishing imperfectly than from stopping when it gets difficult.",
      },
    ],
  },
  {
    id: "lesson-5",
    title: "What to Do Next",
    duration: "10 min",
    content: [
      {
        type: "overview",
        items: [
          "Explore advanced learning resources: Bamboo U, INBAR, SketchUp Campus",
          "Find communities and organizations for bamboo builders",
          "Plan your next project with confidence using your new digital skills",
          "Understand the path from digital design to real construction",
        ],
      },
      {
        type: "paragraph",
        text: "Completing this course gives you the digital foundation to design bamboo and ricecrete buildings. But design skills only grow through practice and exposure to real work. Here are the best next steps.",
      },
      {
        type: "youtube",
        videoId: "FlmgpmDXaSI",
        title: "Bamboo U — Learning Bamboo Construction and Design",
        caption: "Bamboo U offers online and in-person courses on bamboo construction going well beyond what this course covers. Visit bamboou.com or search 'Bamboo U' on YouTube.",
      },
      {
        type: "heading",
        level: 2,
        text: "Continue Learning",
      },
      {
        type: "list",
        items: [
          "Bamboo U (bamboou.com) — Online and in-person bamboo construction courses. The gold standard for serious bamboo builders.",
          "INBAR (inbar.int) — International Bamboo and Rattan Organisation. Free technical manuals and research papers.",
          "SketchUp Campus (learn.sketchup.com) — Official SketchUp training, free for many courses.",
          "Blender Guru YouTube channel — The best free Blender learning content, including architectural visualization tutorials.",
          "FreeCAD documentation (wiki.freecadweb.org) — Complete written and video tutorials for the BIM workbench.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Build Something",
      },
      {
        type: "paragraph",
        text: "The best thing you can do after this course is build something — even small. A bamboo bench. A garden shade structure. A simple tool shed. Building at small scale teaches you about materials, connections, and construction sequence in a way no course can. Your first build will be imperfect, but it will be real — and infinitely more educational than another month of online learning.",
      },
      {
        type: "heading",
        level: 2,
        text: "Connect with BioBuilds",
      },
      {
        type: "list",
        items: [
          "Email: sales@biobuildsystems.com — for pricing, availability, and project consultations",
          "Phone: (701) 581-7578",
          "BioBuilds supplies eco blocks and can advise on ricecrete mix ratios for the Philippine climate",
          "Share your project with us — we feature student projects on our website and social media",
        ],
      },
      {
        type: "tip",
        text: "Natural building in the Philippines is still early. You are part of a small but growing community of builders choosing sustainable materials. Every bamboo-ricecrete building you design and build is proof of concept for an entire industry.",
      },
    ],
  },
]
