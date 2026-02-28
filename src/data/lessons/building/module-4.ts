import type { Lesson } from "@/types/course"
import { module3Lessons } from "../module-3"

// Course A Module 4: Formwork & Wall Systems
// Sources: M3-L2 (Formwork Design Principles), M3-L4 (Wall Openings) + placeholders

const existingLessons: Lesson[] = [
  { ...module3Lessons[1], id: "b-lesson-1" }, // Formwork Design Principles
  {
    id: "b-lesson-2",
    title: "Wall Openings: Doors and Windows",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Understand what bucks are and why they're needed for wall openings",
          "Build and install rigid buck frames for doors and windows",
          "Design lintels to carry wall load above openings",
          "Apply waterproofing details at sills and jambs",
        ],
      },
      {
        type: "paragraph",
        text: "Creating openings in cast-in-place ricecrete walls requires 'bucks' — rigid frames built before casting that define the opening shape and provide a fixing surface for door and window frames. Planning and building bucks correctly is essential before any ricecrete is mixed.",
      },
      {
        type: "heading",
        level: 2,
        text: "What Is a Buck?",
      },
      {
        type: "paragraph",
        text: "A buck is a rigid frame — typically bamboo or timber — built to the exact size of the door or window opening. It is installed on the foundation or slab before the ricecrete is cast around it. The buck holds the opening shape during casting and provides a nailing/screwing surface for the final door or window frame.",
      },
      {
        type: "list",
        items: [
          "Buck width: door or window frame width + 10–15 mm clearance on each side",
          "Buck depth: equals your wall thickness exactly",
          "Buck material: bamboo, hardwood, or recycled timber — must be solid and square",
          "Lintel: a horizontal member spanning over the opening must carry the wall above; bamboo beam or reinforced concrete lintel",
          "Sill: the bottom of window openings needs a waterproof sill detail",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Building and Installing Bucks",
      },
      {
        type: "step",
        text: "Step 1 — Measure and cut your buck pieces to match the opening dimensions plus clearance. The buck depth must equal your full wall thickness.",
      },
      {
        type: "step",
        text: "Step 2 — Assemble the buck frame with rigid joints — screwed, bolted, or lashed depending on material. The frame must be perfectly square and strong enough to resist tamping pressure.",
      },
      {
        type: "step",
        text: "Step 3 — Install the buck in position on the stem wall or slab, braced plumb and level. Secure it to the structural frame (bamboo posts) so it cannot shift during casting.",
      },
      {
        type: "step",
        text: "Step 4 — Build the lintel — a bamboo beam or concrete lintel spanning across the top of the opening, bearing onto the posts on each side. The lintel carries the weight of the wall above the opening.",
      },
      {
        type: "tip",
        text: "Wrap the buck faces that contact the ricecrete with plastic sheet or apply a release agent — this makes stripping easier and prevents the lime from bonding to the wood.",
      },
    ],
  },
]

const placeholderLessons: Lesson[] = [
  {
    id: "b-lesson-3",
    title: "Building Formwork Panels",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Select the right plywood grade and thickness for reusable panels",
          "Size panels to match your lift height and wall bay width",
          "Build stiffened panels with battens and a tie rod system",
          "Apply release agents and maintain panels for 20+ reuses",
        ],
      },
      {
        type: "paragraph",
        text: "Good formwork is the difference between a smooth, plumb ricecrete wall and a wavy, uneven mess that needs extensive patching. In this lesson you will learn to build reusable formwork panels that are stiff, easy to handle, and designed for repeated assembly and stripping across many lifts and many wall bays.",
      },
      {
        type: "heading",
        level: 2,
        text: "Plywood Selection",
      },
      {
        type: "paragraph",
        text: "Marine-grade plywood (12 mm thickness) is the standard panel face material. It resists moisture from the wet ricecrete mix, maintains flatness through repeated use, and can be cut to any panel size. Ordinary interior plywood will delaminate after 2–3 uses. The extra cost of marine-grade pays for itself within the first wall — you will reuse these panels dozens of times.",
      },
      {
        type: "list",
        items: [
          "Thickness: 12 mm minimum — 15 mm for panels wider than 1.2 m",
          "Grade: marine-grade or exterior-grade (BWP — boiling water proof) plywood",
          "Standard sheet size in the Philippines: 4 × 8 feet (1220 × 2440 mm) — cut to your panel dimensions",
          "Avoid: ordinary interior ply, MDF, or particle board — these fail rapidly when exposed to moisture",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Panel Dimensions",
      },
      {
        type: "paragraph",
        text: "Panel size is driven by two factors: lift height and wall bay width. A standard lift height of 250–300 mm keeps packing effort manageable and allows easy stripping. Panel width should match your typical wall bay (usually 1.0–1.5 m between bamboo posts). Overlapping panels can cover longer bays.",
      },
      {
        type: "list",
        items: [
          "Recommended panel height: 300 mm (matches one standard lift)",
          "Recommended panel width: 1200–1500 mm (one standard bay width)",
          "For longer bays: use overlapping panels with 100 mm overlap, clamped together",
          "Make all panels identical dimensions for interchangeability across the build",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Stiffener Framing",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m4/formwork-panel.jpg",
        alt: "Hempcrete being hand-placed into formwork around a central softwood timber frame, showing the bio-aggregate packed between plywood form panels with the structural posts visible",
        caption: "Hand-placed hempcrete cast around a structural frame — ricecrete uses the same technique: pack the mix into formwork in layers around the bamboo frame, then tamp firm (image: The Last Straw)",
      },
      {
        type: "paragraph",
        text: "The plywood face alone will flex under tamping pressure. Stiffen each panel by screwing 50 × 50 mm timber battens across the back face. These stiffeners keep the panel flat and prevent the plywood from bowing inward during packing.",
      },
      {
        type: "list",
        items: [
          "Batten size: 50 × 50 mm (2 × 2 inch) softwood timber",
          "Spacing: 300 mm centres across the panel width (horizontal orientation)",
          "Attachment: countersunk wood screws from the plywood face into the battens — do not use nails (they loosen with repeated use)",
          "Prime exposed timber with a coat of linseed oil to protect against moisture",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Tie Rod System",
      },
      {
        type: "paragraph",
        text: "Tie rods pass through the wall cavity to hold the two opposing panels at the correct spacing (your wall thickness — typically 250 mm). Without tie rods, packing pressure will push the panels apart and your wall will be too thick or uneven.",
      },
      {
        type: "list",
        items: [
          "Rod material: 6 mm threaded steel rod cut to wall thickness + 100 mm (for nuts and washers on both sides)",
          "Spacing: 600 mm centres horizontally and at the top and bottom of each panel",
          "Washers: use large flat washers (50 mm diameter) to spread load on the plywood face",
          "Spacer tubes: slide a PVC pipe sleeve (interior diameter slightly larger than 6 mm) over each rod inside the cavity to set the exact wall thickness and allow easy rod removal after casting",
          "After stripping: remove rods from below, slide out spacer tubes. The small holes in the wall self-heal during rendering",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Release Agent",
      },
      {
        type: "paragraph",
        text: "Apply a release agent to the panel face before every pour. This prevents the ricecrete from bonding to the plywood and allows clean stripping without damaging the wall surface or the panel.",
      },
      {
        type: "list",
        items: [
          "Best option: commercial form release oil (available at construction supply stores)",
          "Budget option: cooking oil (coconut oil works well) applied with a brush or rag",
          "Apply a thin, even coat — too much oil will stain the wall surface",
          "Reapply before every single lift — never skip this step",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Assembly Sequence",
      },
      {
        type: "step",
        text: "Cut plywood sheets to your standard panel dimensions (e.g., 1200 × 300 mm).",
      },
      {
        type: "step",
        text: "Screw stiffener battens across the back face at 300 mm centres using countersunk screws.",
      },
      {
        type: "step",
        text: "Drill tie rod holes through the plywood (and battens if aligned) at 600 mm horizontal spacing, 50 mm from top and bottom edges.",
      },
      {
        type: "step",
        text: "Sand any rough edges and apply linseed oil to all timber surfaces. Apply form release oil to the plywood face.",
      },
      {
        type: "step",
        text: "Test-assemble a pair of panels with tie rods and spacer tubes. Verify the cavity width equals your target wall thickness (250 mm). Adjust spacer tube length if needed.",
      },
      {
        type: "heading",
        level: 2,
        text: "Panel Storage and Maintenance",
      },
      {
        type: "list",
        items: [
          "Store panels flat, stacked face-to-face with spacers between them to prevent warping",
          "Keep under cover and off the ground — moisture warps plywood and rots timber stiffeners",
          "After each use: scrape off any adhered ricecrete, reapply release agent before storage",
          "Inspect before each use: replace any panels with delaminating plywood or loose stiffeners",
          "Well-maintained marine plywood panels last 20–30 uses before replacement is needed",
        ],
      },
      {
        type: "tip",
        text: "Build a few extra panels beyond what one wall bay needs. Having spare panels means you can start the next lift while the previous one is still firming up — this speeds up your casting significantly.",
      },
    ],
  },
  {
    id: "b-lesson-4",
    title: "Reinforcement in Ricecrete Walls",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Identify where reinforcement is needed: corners, openings, and tall walls",
          "Prepare and place bamboo strip reinforcement in horizontal courses",
          "Install wire mesh around door and window openings",
          "Create positive connections between ricecrete infill and bamboo frame",
        ],
      },
      {
        type: "paragraph",
        text: "Ricecrete is an infill material — it insulates and encloses, but on its own it has very low tensile strength. In most of your wall, the bamboo frame handles all structural loads and the ricecrete simply fills the space between posts. However, certain locations in the wall need additional reinforcement to prevent cracking, improve connection to the frame, and handle localized stresses. This lesson covers when, where, and how to add reinforcement to your ricecrete walls.",
      },
      {
        type: "heading",
        level: 2,
        text: "When Reinforcement Is Needed",
      },
      {
        type: "list",
        items: [
          "Corners: where two walls meet at 90° — the junction is a stress concentration point",
          "Around openings: door and window frames create stress risers at their corners",
          "Tall walls: wall bays exceeding 2.4 m in height benefit from horizontal reinforcement at mid-height",
          "Exposed walls: exterior walls subject to wind pressure may need mesh for surface integrity",
          "Connection zones: where the ricecrete infill meets the bamboo frame members",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Bamboo Strip Reinforcement",
      },
      {
        type: "paragraph",
        text: "Split bamboo laths (strips) are the most accessible and sustainable reinforcement option. They are strong in tension, flexible enough to bend around corners, and bond well with the lime matrix. Use them for horizontal courses, corner reinforcement, and around openings.",
      },
      {
        type: "step",
        text: "Split mature bamboo culms into strips approximately 20–30 mm wide and 5–8 mm thick. Use a sharp machete or splitting tool. Remove the hard outer skin with a drawknife for better lime adhesion.",
      },
      {
        type: "step",
        text: "Soak strips in borax-boric acid solution for 48 hours to prevent insect attack within the wall.",
      },
      {
        type: "step",
        text: "Place strips horizontally in the wall during casting — lay them into the ricecrete at every third or fourth lift (approximately every 900–1200 mm of wall height). Overlap strip ends by at least 300 mm.",
      },
      {
        type: "step",
        text: "At corners, bend strips around the corner and extend at least 400 mm into each wall. Use two strips in opposite directions for a cross pattern.",
      },
      {
        type: "heading",
        level: 2,
        text: "Wire Mesh Reinforcement",
      },
      {
        type: "paragraph",
        text: "Galvanized welded wire mesh provides uniform two-directional reinforcement across larger wall areas. It is particularly useful around door and window openings where cracking stresses concentrate. Use lightweight mesh — heavy reinforcement is unnecessary for ricecrete infill.",
      },
      {
        type: "list",
        items: [
          "Mesh type: galvanized welded wire mesh, 50 × 50 mm grid, 2–3 mm wire diameter",
          "Placement: embed mesh in the center of the wall thickness — use small spacers to keep it centered",
          "Around openings: extend mesh at least 300 mm past all corners of the opening",
          "Overlap: minimum 100 mm overlap where mesh sheets join, secured with tie wire",
          "Cut mesh with tin snips and wear gloves — cut wire ends are sharp",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Connection to the Bamboo Frame",
      },
      {
        type: "paragraph",
        text: "The ricecrete infill must grip the bamboo frame to prevent separation and cracking along the frame-infill boundary. Without positive connection, the wall can pull away from posts during temperature changes or building settlement.",
      },
      {
        type: "list",
        items: [
          "Bamboo lath ties: nail or screw short bamboo lath pieces (200 mm long) horizontally into bamboo posts at 400 mm vertical spacing. These laths protrude into the wall cavity and become embedded in the ricecrete",
          "Wire ties: wrap galvanized wire around the bamboo post in a spiral, with protruding loops every 300 mm that anchor into the ricecrete",
          "Score the bamboo post surface with a rasp or coarse sandpaper at the wall zone to improve mechanical bond",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Lintel Reinforcement",
      },
      {
        type: "paragraph",
        text: "Above every door and window opening, you need a lintel — a horizontal member that carries the weight of the wall above the opening. In a bamboo-ricecrete system, the bamboo beam usually serves as the lintel. However, if the ricecrete wall extends above the beam, add additional reinforcement.",
      },
      {
        type: "list",
        items: [
          "Minimum lintel extension: 200 mm past each side of the opening",
          "Bamboo strip lintel: two parallel bamboo strips across the opening, tied to the frame with wire",
          "Mesh lintel: a strip of wire mesh extending 300 mm past the opening on each side, at the top of the opening",
          "Never cast ricecrete above an opening without a lintel — it will crack and sag under its own weight",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Reinforcement Placement During Casting",
      },
      {
        type: "paragraph",
        text: "Plan your reinforcement placement before you start casting. All reinforcement must be positioned as the wall goes up — you cannot add it after the fact. Prepare and cut all strips, mesh, and ties before mix day.",
      },
      {
        type: "tip",
        text: "Create a simple reinforcement schedule drawing that shows the location of every strip, mesh panel, and frame tie for each wall bay. Tape it to the formwork as a reference during casting so nothing gets missed in the pressure of pouring day.",
      },
      {
        type: "warning",
        text: "Do not over-reinforce ricecrete walls. Excessive mesh or steel disrupts the lime matrix, creates moisture traps, and can cause localized cracking rather than preventing it. Ricecrete is a flexible, breathable system — minimal, well-placed reinforcement is better than heavy steel.",
      },
    ],
  },
  {
    id: "b-lesson-5",
    title: "Cast-in-Place Construction Sequence",
    duration: "20 min",
    content: [
      {
        type: "overview",
        items: [
          "Complete the pre-casting checklist before mix day",
          "Follow the day-by-day strip–inspect–reposition casting cycle",
          "Place reinforcement at the correct lift intervals",
          "Manage curing conditions for 4–6 weeks to full strength",
          "Avoid the six most common casting mistakes",
        ],
      },
      {
        type: "paragraph",
        text: "This lesson walks you through the complete day-by-day process of casting a ricecrete wall from bottom to top. It ties together everything you have learned about mix design, formwork, and reinforcement into a practical construction sequence. Follow this sequence and you will produce a solid, well-finished wall on your first attempt.",
      },
      {
        type: "heading",
        level: 2,
        text: "Before You Start: Pre-Casting Checklist",
      },
      {
        type: "list",
        items: [
          "Bamboo structural frame fully erected, braced, and inspected",
          "Stem wall and DPC (damp-proof course) in place — ricecrete never touches the ground",
          "All door and window bucks installed, level, and braced",
          "Frame connection ties (bamboo laths or wire wraps) installed on all posts",
          "Reinforcement strips and mesh cut, treated, and ready",
          "Formwork panels assembled, tested, and release agent applied",
          "Rice husks, lime, and water on site in sufficient quantity (plus 10% overage)",
          "PPE ready: gloves, eye protection, dust masks for mixing crew",
          "Weather forecast checked — do not start casting if heavy rain is expected within 24 hours",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Day 0 (Setup and First Lift)",
      },
      {
        type: "step",
        text: "Morning: Install formwork panels for Lift 1. Set panels on both sides of the wall bay, resting on the stem wall. Insert tie rods with spacer tubes. Check plumb with a spirit level and adjust by shimming under the panel base. Apply release agent.",
      },
      {
        type: "step",
        text: "Mid-morning: Mix ricecrete in small batches (one wheelbarrow load at a time). Use the standard ratio: 8 parts rice husks : 1 part hydrated lime : ~1.5 parts water (by volume). Perform the squeeze test on every batch — the mix holds its shape in your fist but your hand is not wet.",
      },
      {
        type: "step",
        text: "Pack ricecrete into the formwork cavity in 100 mm layers. After each 100 mm layer, tamp firmly with a flat wooden tamper. Press evenly — do not pound aggressively. Work around bamboo posts carefully, packing fully on all sides. If reinforcement strips are required at this height, place them now.",
      },
      {
        type: "step",
        text: "Fill the formwork to the top (300 mm lift height). Level the top surface with a straight edge. Leave the formwork in place.",
      },
      {
        type: "heading",
        level: 2,
        text: "Day 1 (Strip and Second Lift)",
      },
      {
        type: "step",
        text: "Morning: Check Lift 1 firmness. Press the top surface with your thumb — it should resist without collapsing. If the surface is still soft, wait another few hours. Once firm, carefully strip the formwork: remove tie rod nuts and washers, pull tie rods from below, and gently remove panels. Do not lever against the wall.",
      },
      {
        type: "step",
        text: "Inspect the stripped lift: look for voids, soft corners, or surface defects. Minor voids can be filled with a damp ricecrete patch pressed in by hand. Major defects (large voids, wall not plumb) must be addressed before proceeding — it is easier to fix now than after the wall is complete.",
      },
      {
        type: "step",
        text: "Reposition formwork for Lift 2: place panels on top of the cured Lift 1 surface. Insert tie rods, check plumb, apply release agent. Mix, pack, and tamp Lift 2 following the same procedure.",
      },
      {
        type: "heading",
        level: 2,
        text: "Days 2–5 (Continue to Full Height)",
      },
      {
        type: "paragraph",
        text: "Repeat the strip-inspect-reposition cycle at a pace of 1–2 lifts per day, depending on curing speed and your crew size. A 2.7 m wall at 300 mm lifts requires 9 lifts — achievable in 5 working days with a small crew.",
      },
      {
        type: "list",
        items: [
          "Add horizontal bamboo strip reinforcement at every 3rd lift (approximately 900 mm intervals)",
          "Place mesh reinforcement around door and window openings when you reach those heights",
          "Check plumb after every 2nd lift with a spirit level — correct any drift by shimming the formwork base",
          "Protect completed lifts from rain with temporary plastic sheeting — but do not wrap tightly (allow air movement)",
          "Keep a daily log: record date, lift number, batch count, squeeze test result, weather, and any issues",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "After the Last Lift: Curing",
      },
      {
        type: "step",
        text: "Strip the final lift formwork after 24 hours. Remove all tie rods and spacer tubes from the full wall.",
      },
      {
        type: "step",
        text: "Install temporary rain protection: tarps or roof sheeting above the wall with a 300 mm air gap for ventilation. The wall must stay dry from rain but must not be wrapped airtight.",
      },
      {
        type: "step",
        text: "Allow 4–6 weeks of curing. During this time, lime carbonation hardens the wall. Ensure good cross-ventilation through the building (open window and door bucks). Check weekly for even drying — cool or damp spots indicate trapped moisture.",
      },
      {
        type: "step",
        text: "At 6 weeks, perform the palm test: press your hand flat against the wall for 10 seconds. If your hand comes away cool or damp, the wall needs more time. When the surface feels dry and room-temperature, the wall is ready for lime render.",
      },
      {
        type: "heading",
        level: 2,
        text: "Common Mistakes and How to Avoid Them",
      },
      {
        type: "list",
        items: [
          "Too much water in the mix — the wall slumps when formwork is stripped. Fix: reduce water and always squeeze-test",
          "Under-tamping — leaves voids that weaken the wall and show as holes after stripping. Fix: tamp every 100 mm layer firmly",
          "Over-tamping — crushes rice husks and destroys insulation value. Fix: use firm, even pressure, not pounding",
          "Casting in rain — water dilutes the mix and washes lime out of the surface. Fix: check weather and have tarps ready",
          "Rendering too early — traps moisture, prevents carbonation, causes mold. Fix: wait the full 4–6 weeks and palm-test",
          "Using cement render — seals the wall and traps moisture. Fix: always use lime render only",
        ],
      },
      {
        type: "warning",
        text: "Do not rush the curing period. Rendering or painting a wall that is not fully dry is the single most common cause of ricecrete wall failure. Patience during curing is repaid with decades of durability.",
      },
    ],
  },
  {
    id: "b-lesson-6",
    title: "Module Project: Build a Sample Wall Panel",
    duration: "45 min",
    content: [
      {
        type: "overview",
        items: [
          "Build a 600×600×250 mm test formwork box",
          "Mix, pack, and cure a sample ricecrete panel",
          "Evaluate surface finish, density, and structural integrity",
          "Document results as a quality reference for full-scale wall work",
        ],
      },
      {
        type: "paragraph",
        text: "Before committing to a full-size wall, build a small test panel to practice your mix design, formwork setup, and tamping technique. This project produces a 600 × 600 × 250 mm ricecrete sample — large enough to evaluate mix quality, surface finish, and structural integrity, but small enough to complete in an afternoon.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 1: Build Test Formwork",
      },
      {
        type: "step",
        text: "Cut four pieces of 12 mm plywood to form an open-top box: two side panels (600 × 250 mm) and two end panels (600 × 274 mm — accounting for plywood thickness overlap). Screw together with 40 mm wood screws at the corners.",
      },
      {
        type: "step",
        text: "Cut a base panel (624 × 274 mm) and screw the box onto it. Line the inside of the box with plastic sheeting or apply release agent (cooking oil) to all surfaces.",
      },
      {
        type: "step",
        text: "Optionally, insert a short bamboo offcut vertically in the center of the mold to simulate casting around a bamboo post — this tests your ability to pack fully around frame members.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 2: Calculate Mix Quantities",
      },
      {
        type: "list",
        items: [
          "Panel volume: 0.6 × 0.6 × 0.25 = 0.09 m³ (90 liters)",
          "Rice husks: approximately 2 large buckets (~80 liters, allowing for compaction)",
          "Hydrated lime: approximately 10 liters (~5 kg)",
          "Water: approximately 15 liters (adjust with squeeze test)",
          "Add 20% extra husks and lime for your first attempt — wastage is higher while learning",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 3: Mix and Cast",
      },
      {
        type: "step",
        text: "Mix one batch of ricecrete at the standard 8:1:1.5 ratio (husks:lime:water by volume). Perform the squeeze test — adjust water until the mix holds shape in your fist without wetting your hand.",
      },
      {
        type: "step",
        text: "Pack the mix into your test formwork in three layers, each approximately 80 mm thick. After each layer, tamp firmly with a flat piece of timber. Pack tightly around the bamboo offcut if included.",
      },
      {
        type: "step",
        text: "Level the top surface. Cover loosely with plastic to protect from rain but leave the ends open for airflow. Place in shade.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 4: Assess After 7 Days",
      },
      {
        type: "paragraph",
        text: "After 7 days, carefully strip the formwork (unscrew the sides and peel away). Evaluate the panel using these criteria:",
      },
      {
        type: "list",
        items: [
          "Surface quality: smooth and uniform, or rough with voids? Minor surface imperfections are normal; large voids indicate under-tamping",
          "Hardness: press your thumbnail into the surface — it should resist without crumbling. Score the surface with a key — only a shallow scratch should be possible",
          "Edge quality: clean, sharp edges or crumbling corners? Crumbling suggests too little water or insufficient tamping",
          "Around bamboo: is the ricecrete fully packed against the bamboo offcut with no gaps? Gaps cause thermal bridging and moisture paths",
          "Color: uniform grey-white is normal. Dark spots indicate uneven moisture — these areas are slower to cure and may need better ventilation",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Your Deliverables",
      },
      {
        type: "list",
        items: [
          "Photographs of your test formwork, mixing process, and finished panel",
          "Mix ratio used and any adjustments made during casting",
          "Assessment of the cured panel: surface, hardness, edges, around-bamboo quality",
          "Lessons learned: what worked well, what you would change for a full wall",
          "A go/no-go decision on your mix design for the real wall build",
        ],
      },
      {
        type: "tip",
        text: "This test panel is your proof of concept. If the panel passes all checks, you have a validated mix design and verified technique for your full-scale wall. If it fails, adjust and retest — better to learn on a small panel than discover problems after casting an entire wall.",
      },
    ],
  },
]

export const buildingModule4Lessons: Lesson[] = [
  ...existingLessons,
  ...placeholderLessons,
]
