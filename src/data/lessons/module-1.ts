import type { Lesson } from "@/types/course"

const lesson1: Lesson = {
  id: "lesson-1",
  title: "Why Digital Design for Natural Building?",
  duration: "7 min",
  content: [
    {
      type: "overview",
      items: [
        "Understand why digital design tools matter for natural building",
        "Learn what SketchUp, Blender, and FreeCAD each contribute to the design workflow",
        "See how 3D models prevent costly construction mistakes",
        "Discover who this course is designed for and what you'll build",
      ],
    },
    {
      type: "paragraph",
      text: "Welcome to Digital Design for Sustainable Building! By the end of this course, you'll be able to design bamboo structures and ricecrete buildings in 3D — using free software that professionals use every day. You don't need any prior design experience. If you can use a web browser, you can learn this.",
    },
    {
      type: "heading",
      level: 2,
      text: "The Problem with Building 'By Eye'",
    },
    {
      type: "paragraph",
      text: "Builders who work with natural materials — bamboo, earth, rice husk concrete — have long relied on intuition and tradition. That knowledge is invaluable. But intuition alone makes it hard to communicate your design to others, calculate how much material you need, or catch structural problems before you start cutting bamboo.",
    },
    {
      type: "paragraph",
      text: "A 3D model lets you walk through your design before a single pole is cut. You can measure everything, test proportions, and share a clear visual with your builder, your family, or your bank.",
    },
    {
      type: "heading",
      level: 2,
      text: "What Digital Design Gives You",
    },
    {
      type: "list",
      items: [
        "Visualize your structure from any angle before you build",
        "Catch design problems early, when they're cheap to fix",
        "Calculate accurate material quantities (poles, concrete volume, formwork area)",
        "Communicate your design clearly to builders and contractors",
        "Experiment freely — digital mistakes cost nothing",
        "Create professional drawings that building departments can review",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "The Three Tools You'll Learn",
    },
    {
      type: "paragraph",
      text: "This course teaches three free tools that together cover the full design workflow — from first idea to construction document.",
    },
    {
      type: "step",
      text: "SketchUp Free (Modules 1–2): Intuitive 3D modeling right in your browser. You'll use this to build your first bamboo frameworks and experiment with form. No installation required.",
    },
    {
      type: "step",
      text: "Blender (Module 4): A professional 3D suite used by architects and film studios. You'll use it to create photorealistic renderings of your designs — images good enough for project presentations and social media.",
    },
    {
      type: "step",
      text: "FreeCAD (Module 5): An open-source parametric CAD program for generating accurate 2D technical drawings. These are the drawings your builder actually needs to construct from.",
    },
    {
      type: "tip",
      text: "All three tools are completely free. SketchUp Free runs in your browser with no download. Blender and FreeCAD are free downloads for Windows, Mac, and Linux.",
    },
    {
      type: "heading",
      level: 2,
      text: "Who This Course Is For",
    },
    {
      type: "paragraph",
      text: "This course is designed for people who want to build with bamboo or ricecrete but have never used 3D design software before. It's for self-builders in the Philippines and across Southeast Asia, for architects curious about natural materials, and for anyone who believes we should build more sustainably.",
    },
    {
      type: "paragraph",
      text: "Module 1 covers concepts and gets you started in SketchUp. By Lesson 8 you'll have your first 3D bamboo model. Let's go.",
    },
  ],
}

const lesson2: Lesson = {
  id: "lesson-2",
  title: "Understanding Bamboo as a Building Material",
  duration: "8 min",
  content: [
    {
      type: "overview",
      items: [
        "Understand bamboo's unique structural properties compared to timber and steel",
        "Learn the anatomy of a bamboo culm — nodes, internodes, and wall structure",
        "Identify the critical role of species and age in structural performance",
        "Recognize why untreated bamboo fails and how to prevent it",
        "Apply five key principles for bamboo durability in buildings",
      ],
    },
    {
      type: "paragraph",
      text: "Before you design with bamboo, you need to understand what makes it special — and what makes it challenging. Bamboo is not just 'tropical wood.' It's a grass with structural properties that rival steel in tension and hardwood in compression, but it behaves very differently in a building.",
    },
    {
      type: "heading",
      level: 2,
      text: "What Bamboo Actually Is",
    },
    {
      type: "paragraph",
      text: "Bamboo is a giant woody grass. The hollow cylindrical stem — called a culm — grows to full height within a single rainy season and reaches structural maturity at 3–5 years. The culm wall is thicker at the base and tapers toward the top. Inside, it's hollow with solid nodes (the rings you see on the outside) spaced along its length.",
    },
    {
      type: "paragraph",
      text: "The nodes are critical to how bamboo behaves structurally. They stiffen the culm and prevent buckling, but they're also the weakest points in tension. When designing connections, you always want to avoid cutting through a node — keep connections at the internodal sections.",
    },
    {
      type: "image",
      src: "/images/lessons/building/b-m1/bamboo-culm-anatomy.png",
      alt: "Bamboo culm anatomy photograph showing three views: a whole green culm with labeled nodes and internodes, a transverse cut section revealing lacuna and septa, and a cross-section showing the ring of vascular bundles with a magnified microscopy inset",
      caption: "Bamboo culm anatomy — whole culm with nodes and internodes, transverse section showing lacuna and septa, and cross-section with magnified vascular bundle detail",
    },
    {
      type: "heading",
      level: 2,
      text: "Structural Properties You Need to Know",
    },
    {
      type: "list",
      items: [
        "Tensile strength: ~160 N/mm² — roughly 3× higher than most structural timber",
        "Compressive strength: 40–80 N/mm² along the grain — comparable to good hardwood",
        "Dry density: 500–800 kg/m³ — much lighter than concrete (2,400 kg/m³) or steel (7,800 kg/m³)",
        "Flexibility: bamboo bends significantly before breaking — this is an advantage in earthquakes",
        "High strength-to-weight ratio — more load-bearing capacity per kilogram than almost any structural material",
      ],
    },
    {
      type: "tip",
      text: "In structural engineering terms, bamboo performs like a hollow steel tube — strong in the direction of its grain, weaker against splitting, and requiring careful connection design.",
    },
    {
      type: "heading",
      level: 2,
      text: "The Critical Variable: Species and Age",
    },
    {
      type: "paragraph",
      text: "The numbers above vary dramatically by species, age, and moisture content. Guadua angustifolia (native to South America) and Dendrocalamus asper (common in Southeast Asia including the Philippines) are the two species most used for structural building. Both reach peak strength at 3–5 years. Bamboo harvested too young is soft and weak; too old and it becomes brittle and susceptible to insects.",
    },
    {
      type: "warning",
      text: "Never use unspecified bamboo. From your earliest design drawings to final construction, always specify the species and minimum age (3–5 years, properly dried) in every design document you create.",
    },
    {
      type: "heading",
      level: 2,
      text: "Why Bamboo Fails — and How to Prevent It",
    },
    {
      type: "paragraph",
      text: "Untreated bamboo exposed to moisture will rot from fungal attack within 1–3 years. Bamboo exposed to insects (particularly the powder-post beetle) can be destroyed within months. Most structural failures in bamboo buildings come not from the material being weak, but from poor detailing that lets moisture in.",
    },
    {
      type: "list",
      items: [
        "Keep bamboo off the ground — use concrete footings, raise connections above rain splash",
        "Cover bamboo from rain — wide overhanging roofs protect the structure",
        "Treat bamboo with borax solution or smoke treatment before use",
        "Design all connections to drain — no water-trapping pockets",
        "Internal bamboo (covered by roof, ventilated) lasts 25+ years when kept dry",
      ],
    },
  ],
}

const lesson3: Lesson = {
  id: "lesson-3",
  title: "Key Design Principles for Bamboo Structures",
  duration: "10 min",
  content: [
    {
      type: "overview",
      items: [
        "Compare post-and-beam and grid-shell structural systems",
        "Understand how load paths flow through a bamboo frame",
        "Apply the five key design principles for bamboo construction",
        "Design connections for strength while managing bamboo's splitting weakness",
        "Plan moisture protection strategies from foundation to roof",
      ],
    },
    {
      type: "paragraph",
      text: "Knowing bamboo's material properties is step one. Step two is understanding how to arrange bamboo poles into a structure that actually holds up. Bamboo construction follows a small set of structural systems — once you recognize them, you'll see them in every bamboo building you encounter.",
    },
    {
      type: "heading",
      level: 2,
      text: "The Two Main Structural Systems",
    },
    {
      type: "heading",
      level: 3,
      text: "Post-and-Beam",
    },
    {
      type: "paragraph",
      text: "Post-and-beam is the simplest bamboo structural system and the best one to start with. Vertical poles (posts) carry load down to the ground. Horizontal poles (beams) span between posts to support the roof or floor above. Diagonal bracing prevents the frame from racking (leaning sideways).",
    },
    {
      type: "paragraph",
      text: "Post-and-beam works well for rectangular buildings: houses, open pavilions, storage structures. The grid of posts defines the floor plan. In the Philippines, most traditional bamboo construction uses this system.",
    },
    {
      type: "heading",
      level: 3,
      text: "Grid-Shell (Curved Lattice)",
    },
    {
      type: "paragraph",
      text: "A grid-shell is a curved surface made from a regular grid of bamboo poles that cross at angles. When the grid is doubly-curved (like a dome or saddle shape), it becomes structurally very efficient — loads distribute across the entire surface. Grid-shells are the system used for dramatic curved bamboo buildings like those by IBUKU in Bali.",
    },
    {
      type: "tip",
      text: "Start with post-and-beam for your first designs. Grid-shells require understanding of form-finding and are harder to model and build. Module 2 focuses on post-and-beam; grid-shells are introduced in Module 2's advanced lessons.",
    },
    {
      type: "heading",
      level: 2,
      text: "Connections: The Most Critical Part of Any Bamboo Design",
    },
    {
      type: "paragraph",
      text: "Most bamboo structures fail at their connections, not in their poles. Because bamboo is hollow and splits easily along its grain, connections need to transfer loads without splitting the culm.",
    },
    {
      type: "list",
      items: [
        "Traditional lashing (rattan or rope): simple, strong in shear, weak in tension — good for lightweight structures",
        "Bolted connections through the culm: always fill the bamboo cavity with concrete or mortar at bolt locations to prevent crushing",
        "Steel ring connectors (bolted rings around the culm exterior): strongest option, used in engineered bamboo buildings",
        "Mortar-filled base connections: sink bamboo poles into concrete footings with mortar — do not let raw bamboo touch concrete directly (moisture wicks up)",
      ],
    },
    {
      type: "warning",
      text: "Never drill through a node. Nodes are the strongest part of the culm — cutting through one creates a weak point. Place all bolt holes in the internodal sections between rings.",
    },
    {
      type: "heading",
      level: 2,
      text: "The Durability by Design Principle",
    },
    {
      type: "paragraph",
      text: "When designing a bamboo building, ask yourself three questions about every element: Does rain hit it? Does moisture collect on it? Does it touch the ground? If the answer to any question is yes, you need to redesign that detail.",
    },
    {
      type: "step",
      text: "Roof: extend the eaves far enough to keep rain off the walls and columns. A 600–900 mm overhang is typical; 1.2 m is better in Philippine rainfall conditions.",
    },
    {
      type: "step",
      text: "Column bases: raise bamboo posts at least 150 mm off the ground on concrete plinths. Water splashes up to 150 mm during heavy rain.",
    },
    {
      type: "step",
      text: "Beam-to-post connections: slope or angle the connection so water runs off rather than pooling in a joint pocket.",
    },
    {
      type: "step",
      text: "Roof penetrations: if your roof structure is bamboo, all penetrations for pipes or bolts must be sealed with appropriate caulk.",
    },
    {
      type: "heading",
      level: 2,
      text: "Sizing Rules of Thumb",
    },
    {
      type: "paragraph",
      text: "These aren't substitutes for structural engineering, but they'll keep your design exercises in the right ballpark:",
    },
    {
      type: "list",
      items: [
        "Column diameter: span-to-diameter ratio of roughly 50:1. A 3 m tall column should be ~60 mm diameter minimum.",
        "Beam span: bamboo beams should span no more than 20–25× their outer diameter unsupported. An 80 mm diameter beam can span ~1.6–2.0 m.",
        "For longer spans, use paired beams (two poles side by side) or truss them.",
        "Always use at least 3 poles per column in a structural application — this provides redundancy if one is damaged.",
      ],
    },
  ],
}

const lesson4: Lesson = {
  id: "lesson-4",
  title: "Introduction to Ricecrete and Limecrete",
  duration: "15 min",
  content: [
    {
      type: "overview",
      items: [
        "Understand what ricecrete is and how it relates to hempcrete",
        "Compare eco-block and cast-in-place construction methods",
        "Learn the basic mix ratio and construction process",
        "See why rice husk is an ideal building aggregate for the Philippines",
      ],
    },
    {
      type: "paragraph",
      text: "BioBuilds works with rice husk — the papery outer shell of rice grains removed during milling. Philippines produces over 19 million metric tons of rice per year, generating enormous volumes of husk that is often burned in open fields. Ricecrete turns this waste stream into a building material.",
    },
    {
      type: "paragraph",
      text: "Ricecrete is closely related to hempcrete — both are natural aggregate (rice husk or hemp hurd) mixed with a lime binder. The construction technique is identical. The video below shows hempcrete being made and used; everywhere you see hemp hurd, picture rice husks.",
    },
    {
      type: "youtube",
      videoId: "yIldL6QRtLo",
      title: "Introduction to Natural Hempcrete Construction Methods — GreenHome Institute",
      caption: "Comprehensive hempcrete construction overview by GreenHome Institute — the same cast-in-place technique used for ricecrete. This is an excellent reference; everywhere you see hemp hurd, picture rice husks.",
    },
    {
      type: "heading",
      level: 2,
      text: "Two Forms: Blocks vs. Cast-in-Place",
    },
    {
      type: "paragraph",
      text: "Rice husk can be incorporated into construction in two fundamentally different ways, and understanding both is essential for digital design.",
    },
    {
      type: "heading",
      level: 3,
      text: "Pre-formed Eco-Blocks (BioBuilds' Current Product)",
    },
    {
      type: "paragraph",
      text: "Rice husks are mixed with lime (calcium hydroxide) and compressed or molded into rectangular blocks. These behave similarly to conventional hollow concrete blocks (CHB) in construction — stacked in courses with mortar joints. The blocks BioBuilds produces are lighter than CHB, provide better thermal insulation, and are carbon-negative (lime absorbs CO₂ as it cures).",
    },
    {
      type: "heading",
      level: 3,
      text: "Cast-in-Place Ricecrete (Ecocrete)",
    },
    {
      type: "paragraph",
      text: "Here, loose rice husks are mixed with a lime or cement binder and poured wet into temporary formwork (like concrete), then the formwork is removed once it sets. This is essentially the same technique as hempcrete construction — which uses hemp hurds instead of rice husks — and it's where this course's design skills are most useful.",
    },
    {
      type: "tip",
      text: "Cast-in-place ricecrete is not structural on its own — it's insulating infill. You still need a structural frame (bamboo, timber, or concrete) and the ricecrete fills the walls between frame members.",
    },
    {
      type: "heading",
      level: 2,
      text: "Why Lime-Aggregate Walls Are Carbon-Negative",
    },
    {
      type: "paragraph",
      text: "As the GreenHome Institute video explains, this building system is one of the few that is genuinely carbon-negative. The rice husks are sequestered plant carbon. The lime binder, when it cures, reabsorbs CO₂ from the atmosphere through carbonation (Ca(OH)₂ + CO₂ → CaCO₃). A typical ricecrete or hempcrete wall stores more CO₂ over its lifetime than was emitted producing and transporting all its materials combined.",
    },
    {
      type: "heading",
      level: 2,
      text: "Material Properties of Ricecrete",
    },
    {
      type: "list",
      items: [
        "Compressive strength: 0.5–3 MPa (much lower than concrete's 20–40 MPa) — not structural, used as infill",
        "Thermal conductivity: 0.10–0.15 W/m·K — roughly 10× better insulation than concrete",
        "Density: 400–700 kg/m³ — much lighter than concrete (2,400 kg/m³)",
        "Vapor permeable: allows water vapour to pass through — the wall 'breathes', buffering indoor humidity naturally",
        "Carbon sequestration: both the rice husks and the lime binder absorb and store CO₂",
        "Natural pest resistance: the silica in rice husks and the high-pH lime environment (pH ~12) repel insects, termites, and fungi",
        "Acoustic insulation: porous aggregate structure dampens sound across a wide frequency range",
        "Fire resistance: lime is non-combustible; the mineral matrix protects the organic aggregate",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "The Cast-in-Place Construction Process",
    },
    {
      type: "paragraph",
      text: "The video walks through this process in detail for hempcrete — it is identical for ricecrete:",
    },
    {
      type: "step",
      text: "Build your structural frame first (bamboo, timber, or concrete columns and beams). The frame takes all structural loads.",
    },
    {
      type: "step",
      text: "Install a stem wall or toe-up — 150–200 mm of concrete or masonry above ground level with a damp-proof course (DPC). Ricecrete must never sit directly on the ground.",
    },
    {
      type: "step",
      text: "Erect formwork on both sides of the wall bay — typically plywood panels held by ties through the wall.",
    },
    {
      type: "step",
      text: "Mix ricecrete: rice husks + lime + water. Test every batch with the squeeze test — the mix should hold its shape in your fist but your hand shouldn't be wet. Damp gravel texture, not wet concrete.",
    },
    {
      type: "step",
      text: "Pack in 100–150 mm lifts, tamping firmly with a flat wooden tamper. Press firmly and evenly — don't pound aggressively. You want to consolidate without crushing the husks (which destroys insulation value).",
    },
    {
      type: "step",
      text: "Leave formwork for 24–48 hours, then strip. Cure slowly for 4–6 weeks — protect from direct sun and rain. The wall must dry from inside out; never seal it.",
    },
    {
      type: "step",
      text: "Apply lime render (not cement render) once the wall is fully dry. Lime render is vapor-open and bonds chemically with the lime in the wall.",
    },
    {
      type: "warning",
      text: "Never use cement render, acrylic paint, or any impermeable coating on ricecrete. As the video emphasizes, the wall must breathe — trapping moisture inside causes mold, rot, and structural failure.",
    },
    {
      type: "heading",
      level: 2,
      text: "What You Design Digitally for Cast-in-Place",
    },
    {
      type: "paragraph",
      text: "When designing a cast-in-place ricecrete building, your 3D model needs to capture both the structural frame and the wall infill. In SketchUp, you model the bamboo frame first, then use rectangles and push/pull to model the wall panels between frame members. The digital model lets you calculate: wall area (for material quantities), formwork panel count, and how the wall panels relate to openings for doors and windows.",
    },
    {
      type: "list",
      items: [
        "Standard wall thickness: 200–300 mm for most climates; 300 mm recommended in the Philippines for thermal performance",
        "Formwork panels: calculate length × height for each wall segment, less door/window openings",
        "Material: roughly 60 kg rice husks + 20 kg lime + water per 0.1 m³ of wall (adjust for your specific mix)",
      ],
    },
  ],
}

const lesson5: Lesson = {
  id: "lesson-5",
  title: "The Design Workflow: From Sketch to Build",
  duration: "10 min",
  content: [
    {
      type: "overview",
      items: [
        "Follow the six-step design process from sketch to construction documents",
        "Understand how SketchUp, Blender, and FreeCAD fit into the workflow",
        "Learn why design iteration is cheaper digitally than on site",
        "Preview what you'll build in the module project",
      ],
    },
    {
      type: "paragraph",
      text: "Professional bamboo and natural building designers follow a process — not a single leap from idea to construction. Understanding this workflow helps you know where digital design fits and what you're actually producing at each stage.",
    },
    {
      type: "heading",
      level: 2,
      text: "The 6-Step Design Process",
    },
    {
      type: "step",
      text: "Step 1 — Sketch Your Concept: Start on paper. Draw the floor plan: how many rooms, what size, what activities happen where? Sketch the elevation (what the building looks like from outside). Don't worry about accuracy — this is about getting ideas out of your head.",
    },
    {
      type: "step",
      text: "Step 2 — Choose a Structural System: Decide whether you're using post-and-beam, grid-shell, or a hybrid. For most first-time builders, post-and-beam is the right choice. Mark where your columns will be on the floor plan — these define your structural grid.",
    },
    {
      type: "step",
      text: "Step 3 — Build a Digital 3D Model (SketchUp): Transfer your sketch into SketchUp. Model the structural frame first (columns and beams), then add walls, openings, and roof. The 3D model lets you walk around your design, check proportions, and measure everything accurately.",
    },
    {
      type: "step",
      text: "Step 4 — Physical Scale Model (Optional but Recommended): For complex structures or curved forms, build a small physical model at 1:20 or 1:50 scale. Bamboo skewers work well. A physical model reveals things that are hard to see in a screen — especially for grid-shell structures where the geometry gets complex.",
    },
    {
      type: "step",
      text: "Step 5 — Render and Present (Blender): Import your SketchUp model into Blender, add materials and lighting, and render photorealistic images. Use these for presentations, planning applications, social media, or just to share your vision with the people who'll live in the building.",
    },
    {
      type: "step",
      text: "Step 6 — Technical Drawings (FreeCAD): Generate dimensioned floor plans, sections, and elevations from your 3D model. These are the drawings your builder works from. They show exact pole positions, connection details, and overall dimensions.",
    },
    {
      type: "tip",
      text: "You don't need to complete every step for every project. A simple bamboo garden shade might only need Steps 1 and 3. A house needs all six.",
    },
    {
      type: "heading",
      level: 2,
      text: "How This Course Maps to the Workflow",
    },
    {
      type: "list",
      items: [
        "Module 1 (this module): Concepts + Step 1-3 introduction using SketchUp",
        "Module 2: Step 3 in depth — designing complete bamboo frameworks in SketchUp",
        "Module 3: Step 3 for ricecrete — designing formwork and wall systems",
        "Module 4: Step 5 — rendering in Blender",
        "Module 5: Step 6 — technical drawings in FreeCAD",
        "Module 6: Case studies showing the full workflow applied to real buildings",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "A Note on Design Iteration",
    },
    {
      type: "paragraph",
      text: "Professional designers don't go through this workflow once in a straight line. You go through it in loops. You sketch, model, realize the roof is too low, re-sketch, re-model. Your physical model reveals a connection that won't work, so you go back to the 3D model. Your render shows the proportions look wrong, so you adjust the model.",
    },
    {
      type: "paragraph",
      text: "Digital tools make iteration cheap. Changing a column spacing in SketchUp takes 30 seconds. Changing it on a physical building takes days and costs real money. The more you iterate digitally, the better your physical build will be.",
    },
    {
      type: "heading",
      level: 2,
      text: "What You'll Build in This Module",
    },
    {
      type: "paragraph",
      text: "In Lessons 6–9 you'll set up SketchUp and learn the essential tools. In Lesson 10 (the module project), you'll design a simple 3×3 m bamboo post-and-beam frame — applying Steps 1–3 of the workflow. It won't be a complete building, but it'll be your first real structure designed in 3D.",
    },
  ],
}

const lesson6: Lesson = {
  id: "lesson-6",
  title: "Setting Up SketchUp Free",
  duration: "12 min",
  content: [
    {
      type: "overview",
      items: [
        "Create a Trimble account and open SketchUp Free in your browser",
        "Navigate the SketchUp interface: toolbars, panels, and axes",
        "Master orbit, pan, and zoom navigation controls",
        "Configure your modeling environment for building design",
      ],
    },
    {
      type: "paragraph",
      text: "SketchUp Free is a full 3D modeling application that runs entirely in your web browser — no download or installation required. You'll need a free account and a modern browser (Chrome or Edge recommended).",
    },
    {
      type: "youtube",
      videoId: "ee0cbPgDf44",
      title: "Getting Started with SketchUp Free — Official Tutorial",
      caption: "Official SketchUp Free setup and interface orientation. Visit youtube.com/@SketchUp and search 'Getting Started' or 'SketchUp Free beginner'.",
    },
    {
      type: "heading",
      level: 2,
      text: "Creating Your Account",
    },
    {
      type: "step",
      text: "Go to app.sketchup.com in your browser. Click 'Start Modeling' and create a free Trimble account using your email address.",
    },
    {
      type: "step",
      text: "Once logged in, you'll see the SketchUp for Web home screen. Click the '+' button or 'New' to create a new model.",
    },
    {
      type: "image",
      src: "/images/lessons/design/d-m1/sketchup-home-screen.png",
      alt: "SketchUp for Web home screen showing model thumbnails and the option to create a new model",
      caption: "The SketchUp for Web home screen. Click the '+' button or 'Create New' to start a new model. Your saved models appear as thumbnails below.",
    },
    {
      type: "step",
      text: "When prompted to choose a template, select 'Simple' under the Architecture/Interior category. Set units to Meters (important for building design — you're working at human scale).",
    },
    {
      type: "heading",
      level: 2,
      text: "The SketchUp Interface",
    },
    {
      type: "paragraph",
      text: "When your new model opens, you'll see a person-shaped figure standing on a flat surface. This figure is called 'Sang' and exists to give you a sense of scale. You can ignore or delete it.",
    },
    {
      type: "list",
      items: [
        "Left toolbar: your drawing and modeling tools",
        "Right panel: entity info, components browser, materials",
        "Bottom bar: shows measurements as you draw",
        "Top bar: undo/redo, camera controls, view options",
        "3 colored axes: Red = X axis (left-right), Green = Y axis (front-back), Blue = Z axis (up-down)",
      ],
    },
    {
      type: "image",
      src: "/images/lessons/design/d-m1/sketchup-interface-overview.png",
      alt: "SketchUp Free interface showing left toolbar with drawing tools, right panel with properties, bottom measurement bar, and the three colored axes with default person figure for scale",
      caption: "The SketchUp Free interface. The left toolbar has your drawing and editing tools, the right panel shows properties and components, and the three colored axes (red, green, blue) define your 3D workspace.",
    },
    {
      type: "tip",
      text: "The blue axis always points up. When you draw on a flat horizontal surface, you're drawing in the red-green plane. When drawing walls, you'll work along the blue axis.",
    },
    {
      type: "heading",
      level: 2,
      text: "Navigation Controls",
    },
    {
      type: "paragraph",
      text: "Navigation is the most important skill to learn first. If you can't move around your model comfortably, everything else is frustrating.",
    },
    {
      type: "list",
      items: [
        "Orbit (rotate view): Hold the middle mouse button and drag. On a trackpad, hold Ctrl and drag.",
        "Pan (slide view): Hold Shift + middle mouse button and drag. Or hold Shift + Ctrl on trackpad.",
        "Zoom: Scroll the mouse wheel. On a trackpad, use two-finger scroll.",
        "Zoom to fit: Press Shift + Z to fit the entire model in view.",
        "Zoom to selection: Select an object, then press Z.",
      ],
    },
    {
      type: "warning",
      text: "If you get lost in your model (zoomed too far in, or accidentally navigated to black empty space), press Shift+Z to zoom to fit. This always brings you back.",
    },
    {
      type: "heading",
      level: 2,
      text: "Setting Up Your Modeling Environment",
    },
    {
      type: "step",
      text: "Turn on Length Snapping: In the right panel, look for the 'Length Snapping' toggle. Set it to 10 mm. This makes your cursor snap to 10 mm increments — helpful for keeping dimensions clean.",
    },
    {
      type: "image",
      src: "/images/lessons/design/d-m1/length-snapping-panel.png",
      alt: "SketchUp Model Info panel showing Length Snapping enabled with 10mm snap interval in the Units section",
      caption: "The Model Info panel with Length Snapping enabled. Set the snap interval to 10 mm so your dimensions stay clean and consistent.",
    },
    {
      type: "step",
      text: "Turn on Edge Style > Profiles: In the top View menu, this makes edges look bolder and your model easier to read.",
    },
    {
      type: "step",
      text: "Set your camera to Perspective: Under Camera menu, select Perspective. This gives you a realistic view of your model rather than an orthographic projection.",
    },
    {
      type: "heading",
      level: 2,
      text: "Saving Your Work",
    },
    {
      type: "paragraph",
      text: "SketchUp Free saves to the cloud automatically — you'll see an autosave indicator in the top bar. Your models are stored in your Trimble account and accessible from any browser. For extra safety, periodically use File > Download to save a .skp file to your computer.",
    },
  ],
}

const lesson7: Lesson = {
  id: "lesson-7",
  title: "Essential SketchUp Tools",
  duration: "14 min",
  content: [
    {
      type: "overview",
      items: [
        "Master the seven core tools: Line, Rectangle, Circle, Push/Pull, Move, Rotate, Eraser",
        "Use typed dimensions for precise modeling (e.g., '3m' Enter)",
        "Create and manage Groups to keep geometry organized",
        "Copy and array objects efficiently for structural grids",
      ],
    },
    {
      type: "paragraph",
      text: "SketchUp has dozens of tools, but you'll do 90% of your bamboo modeling with seven of them. Learn these seven well and everything else is an extension of the same concepts.",
    },
    {
      type: "youtube",
      videoId: "3KHGW2ePk0I",
      title: "SketchUp Essential Tools — Line, Rectangle, Push/Pull, Circle, Move, Rotate, Scale",
      caption: "The core SketchUp tools every beginner must master. Search 'SketchUp basic tools tutorial' on The SketchUp Essentials YouTube channel (@TheSketchUpEssentials).",
    },
    {
      type: "heading",
      level: 2,
      text: "Tool 1: Line (L)",
    },
    {
      type: "paragraph",
      text: "The Line tool draws edges. Click to set the start point, move your cursor, and click again to set the end point. Keep clicking to draw connected lines. Press Escape to finish.",
    },
    {
      type: "tip",
      text: "While drawing a line, type a number and press Enter to set an exact length. Example: type '3m' and press Enter to draw a 3-meter line. This is how you get accurate dimensions.",
    },
    {
      type: "heading",
      level: 2,
      text: "Tool 2: Rectangle (R)",
    },
    {
      type: "paragraph",
      text: "Click and drag to draw a rectangle. While dragging, type dimensions separated by a comma: '3m,4m' then Enter draws a rectangle exactly 3 m × 4 m. SketchUp creates a flat face inside the rectangle automatically.",
    },
    {
      type: "heading",
      level: 2,
      text: "Tool 3: Circle (C)",
    },
    {
      type: "paragraph",
      text: "Click to set the center, then click again to set the radius. Or type the radius after placing the center: click center, type '50mm', press Enter for a 50 mm radius circle. The circle becomes a polygon — SketchUp uses 24 segments by default, which looks smooth enough for bamboo poles.",
    },
    {
      type: "heading",
      level: 2,
      text: "Tool 4: Push/Pull (P) — The Most Important Tool",
    },
    {
      type: "paragraph",
      text: "Push/Pull is what turns 2D shapes into 3D objects. Click on any flat face, then move your cursor to extrude it in or out. Click again to finish, or type a distance: '3m' then Enter for a 3-meter extrusion.",
    },
    {
      type: "step",
      text: "Try it: Draw a rectangle on the ground. Press P. Click the rectangle face. Move your cursor upward. Type '2.5m' and press Enter. You've made a 2.5 m tall wall.",
    },
    {
      type: "image",
      src: "/images/lessons/design/d-m1/push-pull-wall.png",
      alt: "A rectangle extruded into a 3D wall using the Push/Pull tool in SketchUp, showing the extrusion height in the measurements box",
      caption: "The Push/Pull tool in action. Click a flat face and pull it upward — type a dimension like '2.5m' to set an exact height. This is how you turn any 2D shape into a 3D object.",
    },
    {
      type: "step",
      text: "For bamboo poles: Draw a circle on the ground (50 mm radius for a 100 mm diameter pole). Press P. Click the circle face. Type '3m' Enter. You have a 3 m tall bamboo post.",
    },
    {
      type: "heading",
      level: 2,
      text: "Tool 5: Move (M)",
    },
    {
      type: "paragraph",
      text: "Select an object (click it), then press M. Click to pick up the object, move it, then click to place it. You can type a move distance during the operation.",
    },
    {
      type: "tip",
      text: "Hold Ctrl (or Option on Mac) while using the Move tool to copy an object. Click to place the first copy, then type '×4' to create 4 evenly spaced copies in a line — perfect for repeating bamboo posts.",
    },
    {
      type: "heading",
      level: 2,
      text: "Tool 6: Rotate (Q)",
    },
    {
      type: "paragraph",
      text: "Select an object, press Q. Click to set the rotation center, click again to set the start direction, then drag or type an angle. Hold Ctrl while rotating to copy.",
    },
    {
      type: "heading",
      level: 2,
      text: "Tool 7: Eraser (E)",
    },
    {
      type: "paragraph",
      text: "Click edges to erase them. Be careful — erasing an edge that borders a face will delete the face too. To delete a face, right-click on it and choose Erase.",
    },
    {
      type: "heading",
      level: 2,
      text: "Essential Workflow Concept: Groups",
    },
    {
      type: "paragraph",
      text: "In SketchUp, geometry 'sticks together' — if two objects touch, their faces and edges merge. This is a problem when you're building complex structures. The solution is Groups.",
    },
    {
      type: "step",
      text: "After creating each bamboo pole: select it all (triple-click to select connected geometry), right-click, choose 'Make Group'. Now the pole is isolated — it won't merge with other poles when they touch.",
    },
    {
      type: "step",
      text: "To edit inside a group: double-click it. You'll enter 'group editing mode'. Click anywhere outside to exit the group.",
    },
    {
      type: "warning",
      text: "Get into the habit of grouping everything immediately after you create it. Ungrouping accidentally merged geometry later is tedious and sometimes impossible to recover cleanly.",
    },
  ],
}

const lesson8: Lesson = {
  id: "lesson-8",
  title: "Your First 3D Model: A Bamboo Pole",
  duration: "15 min",
  content: [
    {
      type: "overview",
      items: [
        "Model a bamboo culm using Circle and Push/Pull to correct dimensions",
        "Create the hollow interior for realistic cross-section",
        "Save poles as reusable Components for efficient modeling",
        "Build a simple column grid by arraying pole copies",
      ],
    },
    {
      type: "paragraph",
      text: "Time to build something real. In this lesson you'll model a bamboo culm — a single structural pole — and then copy it to make a simple column grid. By the end, you'll have the core element of any bamboo structure in 3D.",
    },
    {
      type: "heading",
      level: 2,
      text: "Step 1: Set Up Your View",
    },
    {
      type: "step",
      text: "Open a new SketchUp model (Meters template). Press Shift+Z to zoom to fit. Orbit so you're looking at the model at roughly a 45° angle — you should see the ground plane and two axes clearly.",
    },
    {
      type: "step",
      text: "Delete the default person figure if present: click to select it, press Delete.",
    },
    {
      type: "heading",
      level: 2,
      text: "Step 2: Draw the Base Circle",
    },
    {
      type: "step",
      text: "Press C to activate the Circle tool. Click on the ground at the origin (where the three axes meet). Move your cursor outward — SketchUp shows the radius in the bottom measurement box.",
    },
    {
      type: "step",
      text: "Type '50mm' and press Enter. You've created a circle with a 50 mm radius — representing a 100 mm (10 cm) diameter bamboo pole. This is a common size for structural posts.",
    },
    {
      type: "tip",
      text: "Real bamboo culms taper from base to tip. For now, model it as a uniform cylinder. In Module 2 we'll add taper using the Scale tool applied to the top face.",
    },
    {
      type: "heading",
      level: 2,
      text: "Step 3: Extrude the Pole with Push/Pull",
    },
    {
      type: "step",
      text: "Press P to activate Push/Pull. Click on the circular face you just drew — your cursor should show a small upward arrow.",
    },
    {
      type: "step",
      text: "Move your cursor upward. Type '3000mm' and press Enter. (Or '3m' — both work.) You now have a 3-meter tall bamboo pole.",
    },
    {
      type: "step",
      text: "Orbit around the pole using your middle mouse button. Look at it from the side, from above, from below. Get comfortable with the orbit navigation.",
    },
    {
      type: "image",
      src: "/images/lessons/design/d-m1/bamboo-pole-at-origin.png",
      alt: "A single bamboo pole modeled in SketchUp — a vertical cylinder at the origin with the three colored axes visible",
      caption: "Your first bamboo pole: a 100 mm diameter × 3 m tall cylinder created with Circle and Push/Pull. Orbit around it to practice 3D navigation.",
    },
    {
      type: "heading",
      level: 2,
      text: "Step 4: Make It a Group",
    },
    {
      type: "step",
      text: "Triple-click on the pole — this selects all connected geometry (faces and edges). You should see everything highlighted in blue.",
    },
    {
      type: "step",
      text: "Right-click on the selection and choose 'Make Group'. The pole is now a group — a single, movable, independent object.",
    },
    {
      type: "heading",
      level: 2,
      text: "Step 5: Copy the Pole to Make a Column Grid",
    },
    {
      type: "step",
      text: "Press M to activate the Move tool. Click on the pole group to select it. Then hold Ctrl (Option on Mac) to switch to Copy mode — you'll see a '+' symbol appear on your cursor.",
    },
    {
      type: "step",
      text: "Click on the base of the pole, then move your cursor along the Red axis (left-right). Type '3m' and press Enter. A copy appears 3 meters away.",
    },
    {
      type: "step",
      text: "Immediately type '×3' and press Enter. SketchUp creates 3 more copies evenly spaced — you now have 4 poles in a row, 3 m apart.",
    },
    {
      type: "step",
      text: "Select all 4 poles (drag a selection box around them). Copy them along the Green axis: hold Ctrl, click, move along Green, type '3m', Enter. Then '×2' Enter. You now have a 4×3 grid of 12 poles — the skeleton of a small building.",
    },
    {
      type: "image",
      src: "/images/lessons/design/d-m1/pole-grid-12.png",
      alt: "A grid of bamboo poles in SketchUp arranged in rows, viewed from a perspective angle showing the column layout",
      caption: "Bamboo poles arrayed into a structural column grid using Move + Copy. This grid forms the skeleton of a post-and-beam building.",
    },
    {
      type: "heading",
      level: 2,
      text: "Step 6: Add a Beam",
    },
    {
      type: "paragraph",
      text: "A post-and-beam structure needs horizontal beams connecting the tops of the columns. Let's add one.",
    },
    {
      type: "step",
      text: "Orbit so you're looking at two poles from the side. Press C for Circle. Click on the top center of one pole. Type '40mm' Enter — beams are typically smaller diameter than posts.",
    },
    {
      type: "step",
      text: "Press P, click the circle, and extrude horizontally toward the next pole. Click the endpoint at the top of the next pole to snap exactly to it.",
    },
    {
      type: "step",
      text: "Triple-click to select, right-click, Make Group. You now have a beam. Repeat or use Copy to duplicate it across all column tops.",
    },
    {
      type: "tip",
      text: "Use the colored axis guides as you draw. When your cursor snaps to the Red axis, SketchUp draws in red — meaning you're moving perfectly horizontally. This is how you keep beams level.",
    },
    {
      type: "heading",
      level: 2,
      text: "What You've Built",
    },
    {
      type: "paragraph",
      text: "You now have a 3D structural grid — columns and beams — that forms the skeleton of a bamboo post-and-beam structure. This is the fundamental building block. In Lesson 10 (the module project), you'll use exactly this technique to design a complete 3×3 m frame.",
    },
  ],
}

const lesson9: Lesson = {
  id: "lesson-9",
  title: "Exploring 3D Warehouse",
  duration: "6 min",
  content: [
    {
      type: "overview",
      items: [
        "Access and search SketchUp's 3D Warehouse library",
        "Find bamboo structure reference models and components",
        "Import, position, and scale downloaded models in your project",
        "Convert Groups to Components for efficient reuse",
      ],
    },
    {
      type: "paragraph",
      text: "3D Warehouse is SketchUp's free library of user-uploaded 3D models. There are millions of models — furniture, buildings, vehicles, trees, and yes, bamboo structures. Using existing models saves time and gives you real-world reference for your own designs.",
    },
    {
      type: "heading",
      level: 2,
      text: "Accessing 3D Warehouse",
    },
    {
      type: "step",
      text: "In SketchUp Free, click the search icon in the left toolbar (or press the Components panel icon). A panel opens on the right side with a search bar and a link to '3D Warehouse'.",
    },
    {
      type: "step",
      text: "Alternatively, visit 3dwarehouse.sketchup.com in a new browser tab. You can browse and search without logging in, but you need to be logged in to download directly into SketchUp.",
    },
    {
      type: "heading",
      level: 2,
      text: "Searching for Bamboo References",
    },
    {
      type: "list",
      items: [
        "Search 'bamboo structure' — you'll find pavilions, frames, and full buildings",
        "Search 'bamboo house Philippines' for locally relevant examples",
        "Search 'bamboo column' or 'bamboo pole' for individual component models",
        "Search 'tropical pavilion' for open bamboo structures common in the region",
      ],
    },
    {
      type: "warning",
      text: "3D Warehouse models vary wildly in quality and polygon count. Avoid models marked 'Heavy' or with huge file sizes — they slow down SketchUp. Look for models under 5 MB.",
    },
    {
      type: "image",
      src: "/images/lessons/design/d-m1/3d-warehouse-search.png",
      alt: "3D Warehouse search results for 'bamboo structure' showing thumbnail previews of bamboo building models with download counts and file sizes",
      caption: "Searching the 3D Warehouse for 'bamboo structure'. You can find pavilions, houses, and structural components uploaded by the community. Check file sizes before downloading — smaller models load faster.",
    },
    {
      type: "heading",
      level: 2,
      text: "Importing a Model",
    },
    {
      type: "step",
      text: "Find a model you like. Click 'Download' and select 'Download for SketchUp'. The model imports directly into your current SketchUp model file.",
    },
    {
      type: "step",
      text: "The imported model appears attached to your cursor. Click to place it in your scene. It comes in as a Component (like a Group but smarter — editing one instance updates all copies).",
    },
    {
      type: "step",
      text: "Use Move, Rotate, and Scale to position the reference model. You can use it as a visual reference while building your own model alongside it.",
    },
    {
      type: "heading",
      level: 2,
      text: "Using Models as Components in Your Design",
    },
    {
      type: "paragraph",
      text: "SketchUp's Component system is powerful for bamboo design. If you save your bamboo pole as a Component (not just a Group), every copy of it updates when you edit the original. This means you can change the diameter of all poles in your building by editing a single component.",
    },
    {
      type: "step",
      text: "To convert your pole Group into a Component: right-click the group, choose 'Make Component'. Give it a name like 'Bamboo Post 100mm'. Now when you copy it, all copies stay linked.",
    },
    {
      type: "tip",
      text: "You can also upload your own components to 3D Warehouse and share them with the community — or keep them private in your personal account for reuse across projects.",
    },
    {
      type: "heading",
      level: 2,
      text: "Attribution",
    },
    {
      type: "paragraph",
      text: "Models on 3D Warehouse are uploaded under various licenses. Most allow free use in your own designs. If you're publishing or selling designs that incorporate downloaded models, check the model's license. For learning exercises in this course, you can freely use any 3D Warehouse model.",
    },
  ],
}

const lesson10: Lesson = {
  id: "lesson-10",
  title: "Module Project: Design a Simple Bamboo Frame",
  duration: "30 min",
  content: [
    {
      type: "overview",
      items: [
        "Design a complete 3×3 m bamboo post-and-beam frame in SketchUp",
        "Model posts, beams, and diagonal bracing to correct dimensions",
        "Apply Groups and Components for an organized model",
        "Export your design as images and a saved SketchUp file",
      ],
    },
    {
      type: "paragraph",
      text: "This is your first real design project. You'll apply everything from Lessons 1–9 to create a complete 3×3 m bamboo post-and-beam frame in SketchUp. This is the foundational structure for a small garden pavilion, a workshop, or the framework of a tiny house.",
    },
    {
      type: "heading",
      level: 2,
      text: "Project Brief",
    },
    {
      type: "list",
      items: [
        "Structure: simple post-and-beam pavilion, open sides",
        "Footprint: 3 m × 3 m",
        "Height: 2.8 m to the top of the beams (wall height)",
        "Posts: 4 corner columns, 100 mm diameter bamboo",
        "Beams: connecting all tops of columns at wall height, 80 mm diameter bamboo",
        "Roof structure: optional — two ridge beams across the top to suggest the roof",
        "No walls — this is a structural frame only",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Step 1: Sketch First (5 minutes)",
    },
    {
      type: "paragraph",
      text: "Before opening SketchUp, draw it on paper. A top-down floor plan (bird's eye view) showing 4 dots at the corners of a 3×3 m square. Then a side elevation showing the post height and beam position. This sketch is your reference — it doesn't need to be beautiful.",
    },
    {
      type: "heading",
      level: 2,
      text: "Step 2: Model the 4 Corner Posts",
    },
    {
      type: "step",
      text: "Open a new SketchUp model. Draw a Circle at the origin, radius 50mm. Push/Pull upward 2800mm. Triple-click, Make Group.",
    },
    {
      type: "step",
      text: "Copy the post 3 m along the Red axis (hold Ctrl + Move, type '3m' Enter). Copy both posts 3 m along the Green axis. You now have 4 corner posts.",
    },
    {
      type: "image",
      src: "/images/lessons/design/d-m1/frame-4-corner-posts.png",
      alt: "Four bamboo corner posts standing at the corners of a 3×3 meter square in SketchUp, viewed from a perspective angle",
      caption: "Four corner posts placed at 3 m spacing in both directions. These posts form the structural skeleton of your bamboo frame.",
    },
    {
      type: "heading",
      level: 2,
      text: "Step 3: Add the Top Beams",
    },
    {
      type: "step",
      text: "Zoom in on the top of one corner post. Draw a Circle at the center of the top face, radius 40mm. Push/Pull horizontally to connect to the adjacent post. Group it.",
    },
    {
      type: "step",
      text: "Repeat for all 4 sides. You should now have a complete rectangular frame: 4 posts connected at the top by 4 beams.",
    },
    {
      type: "tip",
      text: "To snap exactly to the center of the top circle: hover your cursor over the circle edge until you see a blue dot labeled 'Center', then click. SketchUp will snap perfectly to center.",
    },
    {
      type: "heading",
      level: 2,
      text: "Step 4: Add Diagonal Bracing (Optional but Recommended)",
    },
    {
      type: "paragraph",
      text: "Without diagonal bracing, a post-and-beam frame has no lateral stability — push sideways on it and it'll rack like a parallelogram. Add at least two diagonal braces (×-bracing or k-bracing) on two faces of your pavilion.",
    },
    {
      type: "step",
      text: "Use the Line tool to draw a diagonal from a bottom corner to the top beam on the opposite corner. Give it circular cross-section using the Follow Me tool (advanced — skip this for now and represent braces as simple lines if needed).",
    },
    {
      type: "heading",
      level: 2,
      text: "Step 5: Check Your Design",
    },
    {
      type: "list",
      items: [
        "Orbit all the way around — does the frame look right from all angles?",
        "Look from below — are all 4 posts grounded at the same level?",
        "Look from the side — are the beams truly horizontal (not angled)?",
        "Use the Tape Measure tool (T) to verify dimensions: measure column height (should be 2800 mm), measure footprint (should be 3000 × 3000 mm)",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Step 6: Save and Export Views",
    },
    {
      type: "step",
      text: "Orbit to a good perspective view showing the whole frame. Use File > Export Image to save a PNG screenshot of your model.",
    },
    {
      type: "image",
      src: "/images/lessons/design/d-m1/frame-perspective-view.png",
      alt: "Completed bamboo frame viewed from a perspective angle in SketchUp showing four vertical posts connected at the top",
      caption: "Your completed bamboo frame from a perspective view. Check that all posts are vertical, beams are level, and the structure looks solid from all angles.",
    },
    {
      type: "step",
      text: "Orbit to a top-down view (press numpad 9 or use Camera > Standard Views > Top). Export another image — this is your floor plan view.",
    },
    {
      type: "image",
      src: "/images/lessons/design/d-m1/frame-top-view.png",
      alt: "Top-down plan view of the bamboo frame in SketchUp showing four circular pole cross-sections at the corners of a square grid",
      caption: "The top-down (plan) view shows your column layout clearly. This view is essential for checking spacing and alignment. Use Camera > Standard Views > Top.",
    },
    {
      type: "heading",
      level: 2,
      text: "Congratulations — You've Completed Module 1",
    },
    {
      type: "paragraph",
      text: "You now have a working 3D model of a real structural bamboo frame. You understand bamboo's material properties, the key design principles, how ricecrete works alongside bamboo, and the full design workflow from sketch to technical drawing. And you've got the SketchUp skills to keep building.",
    },
    {
      type: "paragraph",
      text: "Module 2 goes deeper into SketchUp for bamboo — you'll design a complete small building, add a roof, model connections in detail, and start thinking about material quantities. Move on when you're ready.",
    },
    {
      type: "tip",
      text: "Share your Module 1 project with us! Email your exported images to sales@biobuildsystems.com — we'd love to see what you built.",
    },
  ],
}

export const module1Lessons: Lesson[] = [
  lesson1,
  lesson2,
  lesson3,
  lesson4,
  lesson5,
  lesson6,
  lesson7,
  lesson8,
  lesson9,
  lesson10,
]
