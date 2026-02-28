import type { Lesson } from "@/types/course"

export const module2Lessons: Lesson[] = [
  {
    id: "lesson-1",
    title: "Bamboo Structural Systems Deep Dive",
    duration: "12 min",
    content: [
      {
        type: "overview",
        items: [
          "Compare post-and-beam, grid-shell, and hybrid structural systems",
          "Identify the key bamboo members: posts, beams, purlins, and bracing",
          "Understand why connections are the most critical element in bamboo structures",
          "Learn typhoon-zone bracing requirements for the Philippines",
        ],
      },
      {
        type: "paragraph",
        text: "Before modeling bamboo in SketchUp, you need to understand how bamboo buildings actually stand up. This lesson covers the main structural systems used in bamboo architecture — post-and-beam, grid-shell, and hybrid frames — and how to recognize which system suits your project.",
      },
      {
        type: "youtube",
        videoId: "C_AcyGmuBag",
        title: "The Fundamentals Of Building With Bamboo",
        caption: "Bamboo U covers the full cycle of bamboo construction — from forestry and treatment to structural design and building. Search 'The Fundamentals Of Building With Bamboo' on the Bamboo U YouTube channel.",
      },
      {
        type: "heading",
        level: 2,
        text: "Post-and-Beam: The Most Common System",
      },
      {
        type: "paragraph",
        text: "A post-and-beam structure uses vertical poles (posts) to carry horizontal members (beams) which in turn support the roof. It is the most common system for residential bamboo construction and the easiest to model in SketchUp because everything is rectilinear.",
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
        text: "Connections: Where Bamboo Structures Succeed or Fail",
      },
      {
        type: "paragraph",
        text: "Unlike timber, bamboo is hollow and cannot be simply nailed or bolted at its tip without splitting. Professional bamboo connections either fill the pole ends with mortar before bolting, use external steel rings, or use traditional lashing (rattan or rope). In SketchUp, you'll model simplified connections as cylinder-to-cylinder joints.",
      },
      {
        type: "tip",
        text: "For the Philippines: typhoon wind loads are the dominant design consideration for lateral bracing. Every wall bay should have at least one diagonal brace unless there are ricecrete infill walls providing sufficient shear resistance.",
      },
    ],
  },
  {
    id: "lesson-2",
    title: "Creating a Bamboo Component Library",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Understand the difference between Groups and Components in SketchUp",
          "Create four standard bamboo pole components (BB-100, BB-080, BB-060, BB-BRACE)",
          "Save components to a reusable Bamboo Library collection",
          "Place and update multiple instances efficiently",
        ],
      },
      {
        type: "paragraph",
        text: "In SketchUp, a 'Component' is a reusable 3D object — like a block of Lego. Once you create a bamboo pole component, you can place hundreds of copies and update them all at once. This tutorial covers how to create and manage components in SketchUp:",
      },
      {
        type: "youtube",
        videoId: "A3AJb_1Hcb0",
        title: "SketchUp From Zero: Groups vs Components Explained",
        caption: "Learn the difference between groups and components, when to use each, and how to organize your 3D models. Search 'SketchUp From Zero Groups vs Components' on the Bleachercraft YouTube channel.",
      },
      {
        type: "heading",
        level: 2,
        text: "Building Your Bamboo Library",
      },
      {
        type: "paragraph",
        text: "You'll create three pole sizes as components — the diameter sizes you'll use most. For each, draw a circle at one end and use Push/Pull to extrude to a standard length, then make it a Component with a descriptive name.",
      },
      {
        type: "list",
        items: [
          "BB-100: 100 mm diameter × 1000 mm long — structural post (scale to required length)",
          "BB-080: 80 mm diameter × 1000 mm long — beam and rafter",
          "BB-060: 60 mm diameter × 1000 mm long — purlin and secondary member",
          "BB-BRACE: 60 mm diameter, pre-angled at 45° — diagonal brace",
        ],
      },
      {
        type: "step",
        text: "Step 1 — Draw a circle (C key) at the origin. Radius: 50 mm for the BB-100 pole. Click to place.",
      },
      {
        type: "step",
        text: "Step 2 — Push/Pull the circle face upward 1000 mm. You now have a cylinder.",
      },
      {
        type: "step",
        text: "Step 3 — Triple-click to select all geometry. Right-click → Make Component. Name it 'BB-100 Bamboo Pole'.",
      },
      {
        type: "step",
        text: "Step 4 — Open the Components panel. Right-click your new component → Save As. Save to a 'Bamboo Library' folder. Repeat for each pole size.",
      },
      {
        type: "image",
        src: "/images/lessons/design/d-m2/component-library-panel.png",
        alt: "SketchUp Components panel open on the right side showing the component browser with options to edit component details and open 3D Warehouse",
        caption: "The Components panel in SketchUp. Your saved bamboo components appear here for quick access. You can also search 3D Warehouse directly from this panel.",
      },
      {
        type: "tip",
        text: "In SketchUp Free (web), save your library components in your SketchUp account's 3D Warehouse under a private collection called 'Bamboo Library'. They'll be available in every future model.",
      },
    ],
  },
  {
    id: "lesson-3",
    title: "Designing a Complete Floor Plan",
    duration: "20 min",
    content: [
      {
        type: "overview",
        items: [
          "Set up a structural column grid with correct bamboo post spacing",
          "Place foundation plinth components at each grid intersection",
          "Define the floor boundary and interior floor area",
          "Switch between plan view and perspective to check your model",
        ],
      },
      {
        type: "paragraph",
        text: "This lesson takes you from a blank SketchUp model to a complete structural floor plan for a small bamboo building. Watch this official SketchUp floor plan tutorial first — the techniques apply directly to bamboo column grid layout.",
      },
      {
        type: "youtube",
        videoId: "oJ8UtjJgpQw",
        title: "SketchUp Interior Design — How to Create a Floor Plan (7 Easy Steps)",
        caption: "Official SketchUp tutorial: creating a floor plan in 7 steps. Apply these exact techniques to lay out your bamboo column grid.",
      },
      {
        type: "heading",
        level: 2,
        text: "Setting Up a Column Grid",
      },
      {
        type: "paragraph",
        text: "A column grid is the organizing framework of any post-and-beam structure. It defines where every post sits, which determines beam spans, room sizes, and material quantities. In bamboo construction, post spacing of 2.4–3.6 m is typical for residential structures.",
      },
      {
        type: "step",
        text: "Step 1 — Enable Model Info → Units. Set to Decimal, Millimeters.",
      },
      {
        type: "step",
        text: "Step 2 — Draw guide lines (Tape Measure tool, T key) at your column grid spacing. Example: 2400 mm × 3000 mm grid.",
      },
      {
        type: "step",
        text: "Step 3 — Place a BB-100 post component at each grid intersection. Use Move + Ctrl to copy posts along grid lines.",
      },
      {
        type: "step",
        text: "Step 4 — Add foundation circles at each post location: 500 mm diameter × 300 mm deep concrete plinth as a Component.",
      },
      {
        type: "step",
        text: "Step 5 — Draw the floor boundary rectangle, offset 150 mm inside the column grid for the interior floor area.",
      },
      {
        type: "tip",
        text: "Use Camera → Standard Views → Top to work in plan view. Switch to Perspective to check 3D progress. Toggle with Numpad 2 for Top view.",
      },
      {
        type: "image",
        src: "/images/lessons/design/d-m2/floor-plan-top-view.png",
        alt: "Top-down plan view in SketchUp showing bamboo post positions at grid intersections with the colored axes visible",
        caption: "The plan (top-down) view of your column layout. Switching to Top view lets you verify post positions and grid spacing. Use Camera → Standard Views → Top.",
      },
    ],
  },
  {
    id: "lesson-4",
    title: "Modeling Bamboo Roof Structures",
    duration: "18 min",
    content: [
      {
        type: "overview",
        items: [
          "Identify all bamboo roof components: ridge beam, rafters, purlins, wall plate",
          "Model a gable roof with correct pitch for Philippine typhoon zones",
          "Place rafter components from wall plate to ridge at proper spacing",
          "Calculate ridge height from building width and roof pitch angle",
        ],
      },
      {
        type: "paragraph",
        text: "The roof is structurally the most complex part of any bamboo building. This lesson covers modeling gable roof framing in SketchUp. Watch the tutorial below on SketchUp roof modeling before working through the steps.",
      },
      {
        type: "youtube",
        videoId: "kiFmVGGHXjE",
        title: "SketchUp Roof Modeling — Gable and Hip Roofs for Beginners",
        caption: "SketchUp techniques for modeling roof geometry. Search 'SketchUp roof modeling tutorial' on The SketchUp Essentials YouTube channel.",
      },
      {
        type: "heading",
        level: 2,
        text: "Bamboo Roof Components",
      },
      {
        type: "list",
        items: [
          "Ridge beam: the peak horizontal member — largest diameter pole in the roof (100–120 mm)",
          "Rafters: diagonal members from ridge to wall plate, 60–80 mm diameter, at 600–900 mm spacing",
          "Wall plate: horizontal beam at top of wall posts that rafters bear on",
          "Purlins: horizontal members spanning rafter to rafter, supporting roof covering, 40–60 mm",
          "Roof covering: galvanized iron sheet, clay tiles, or thatch — modeled as a surface",
        ],
      },
      {
        type: "step",
        text: "Step 1 — Draw the roof outline in plan view matching the building footprint plus 600 mm eave overhang.",
      },
      {
        type: "step",
        text: "Step 2 — Draw the ridge line centered above the building. Pull the ridge up to your desired height (30° pitch on a 6 m wide building = ~1.7 m ridge height).",
      },
      {
        type: "step",
        text: "Step 3 — Connect eave corners to ridge ends with lines to create the gable-end faces.",
      },
      {
        type: "step",
        text: "Step 4 — Place BB-080 rafter components from wall plate to ridge at 900 mm spacing. Rotate and scale each rafter to match roof pitch.",
      },
      {
        type: "tip",
        text: "For Philippine typhoon zones: aim for a roof pitch of 30–35°. Too flat and rain drives under the covering; too steep increases wind uplift forces on the structure.",
      },
    ],
  },
  {
    id: "lesson-5",
    title: "Connection Details in 3D",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Model four connection types: fish-mouth, through-bolt, steel ring, and lashed joints",
          "Create detail-scale models at 1:1 for builder clarity",
          "Save connection details as reusable library Components",
          "Place connection components at joints in the main structural model",
        ],
      },
      {
        type: "paragraph",
        text: "Bamboo connections are the most critical — and most often under-designed — part of any bamboo structure. This lesson covers how to model connections at detail scale in SketchUp so builders understand exactly how poles join together.",
      },
      {
        type: "youtube",
        videoId: "WuBSbpWb1nM",
        title: "SketchUp Detail Modeling — Construction Details at Scale",
        caption: "How to zoom in and model construction details in SketchUp. Search 'SketchUp construction detail modeling' on The SketchUp Essentials or official SketchUp channel.",
      },
      {
        type: "heading",
        level: 2,
        text: "Common Bamboo Connection Types",
      },
      {
        type: "list",
        items: [
          "Fish-mouth joint: pole end cut to cradle over another — simple, common for beam-to-post",
          "Through-bolt: threaded rod through both poles, pole ends filled with mortar to prevent splitting",
          "Steel ring connector: fabricated sleeve welded to central plate, bolted to each bamboo member",
          "Lashed joint: rattan or rope wrapped in figure-8 patterns — traditional, flexible, resists vibration",
        ],
      },
      {
        type: "step",
        text: "Step 1 — Create a new SketchUp file for the detail at 1:1 scale. Place two BB-100 poles intersecting at 90°.",
      },
      {
        type: "step",
        text: "Step 2 — Cut a fish-mouth notch in the beam end using Push/Pull to remove material and create the cradle shape.",
      },
      {
        type: "step",
        text: "Step 3 — Model the through-bolt: a 16 mm diameter cylinder through both poles with washers and nuts on each side.",
      },
      {
        type: "tip",
        text: "Save connection details as Components in your library. Place them at every joint in the main model — this makes the model much clearer for builders unfamiliar with bamboo construction.",
      },
    ],
  },
  {
    id: "lesson-6",
    title: "Material Takeoff: Counting Poles",
    duration: "10 min",
    content: [
      {
        type: "overview",
        items: [
          "Use SketchUp's Component attributes for automated counting",
          "Extract a bill of materials with Generate Report or Entity Info",
          "Calculate total linear meters of each pole diameter",
          "Build a spreadsheet takeoff with a 15% waste factor",
        ],
      },
      {
        type: "paragraph",
        text: "Your SketchUp model is a database of every pole in the building. The Generate Report feature extracts a complete bill of materials automatically. Watch this tutorial on SketchUp's report tools before going through the steps below.",
      },
      {
        type: "youtube",
        videoId: "Lj19VqMNsMk",
        title: "SketchUp Generate Report — Extracting a Bill of Materials",
        caption: "Using SketchUp's Generate Report feature to count components and calculate quantities. Search 'SketchUp generate report tutorial' on the official SketchUp channel.",
      },
      {
        type: "heading",
        level: 2,
        text: "Setting Up Components for Counting",
      },
      {
        type: "paragraph",
        text: "For the report to be useful, every element must be a named Component. Add a 'Description' attribute to each component type so the report includes descriptive labels.",
      },
      {
        type: "step",
        text: "Step 1 — Right-click any bamboo pole component → Entity Info. Add Component Attributes: Size (e.g. '100mm dia'), Material ('Bamboo').",
      },
      {
        type: "step",
        text: "Step 2 — In SketchUp Free, select all instances of one component type and note the count in Entity Info. In SketchUp Pro, use Window → Generate Report.",
      },
      {
        type: "image",
        src: "/images/lessons/design/d-m2/entity-info-panel.png",
        alt: "SketchUp Entity Info panel showing details for selected solid groups including volume, material, tags, and shadow settings",
        caption: "The Entity Info panel displays component details including count, volume, material, and tags. Select components to see their properties and use this data for your material takeoff.",
      },
      {
        type: "step",
        text: "Step 3 — For each pole size, record: component name, count, and average length. Multiply for total linear meters of each diameter.",
      },
      {
        type: "step",
        text: "Step 4 — Transfer to a spreadsheet: pole diameter, count, length each, total length, notes. Add a 15% waste factor for cutting losses.",
      },
      {
        type: "tip",
        text: "SketchUp Pro's Generate Report exports directly to CSV. For a serious project, the 30-day SketchUp Pro trial may be worth it just for this feature.",
      },
    ],
  },
  {
    id: "lesson-7",
    title: "Module Project: Design a Small Bamboo Pavilion",
    duration: "45 min",
    content: [
      {
        type: "overview",
        items: [
          "Design a complete 4×6 m open pavilion from column grid to roof framing",
          "Apply all Module 2 skills: components, floor plan, roof, connections, bracing",
          "Generate plan and section view scenes with dimensions",
          "Produce a complete material takeoff for the pavilion",
        ],
      },
      {
        type: "paragraph",
        text: "This project integrates everything from Module 2. You'll design a complete 4×6 m open pavilion in SketchUp — including column grid, beams, roof framing, diagonal bracing, and a material takeoff.",
      },
      {
        type: "youtube",
        videoId: "jeRQJ11WEjs",
        title: "Time Lapse Bamboo Construction — INBAR Bamboo Eye Pavilion",
        caption: "Watch the construction of the INBAR Bamboo Eye Pavilion at Expo 2019 Beijing — a stunning example of bamboo structural engineering at scale.",
      },
      {
        type: "heading",
        level: 2,
        text: "Project Specifications",
      },
      {
        type: "list",
        items: [
          "Plan: 4.0 m × 6.0 m open pavilion (no walls)",
          "Column grid: 2.0 m × 3.0 m (3 columns × 3 columns = 9 posts total)",
          "Post size: BB-100, 3.0 m tall above plinth",
          "Roof pitch: 30° gable, ridge running along the 6 m axis",
          "Beam and rafter size: BB-080",
          "Purlin size: BB-060 at 600 mm spacing",
          "Bracing: BB-060 diagonal in every perimeter bay",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Deliverables",
      },
      {
        type: "list",
        items: [
          "SketchUp model: complete pavilion with all structural members as named Components",
          "Plan view scene with column grid and dimensions",
          "Section view showing roof pitch and building height",
          "Material takeoff: pole type, quantity, average length, total linear meters",
        ],
      },
      {
        type: "tip",
        text: "Save as 'Module2_Pavilion.skp'. In Module 4, you'll import this into Blender to create a photorealistic rendering. In Module 5, you'll generate dimensioned construction drawings from it in FreeCAD.",
      },
    ],
  },
]
