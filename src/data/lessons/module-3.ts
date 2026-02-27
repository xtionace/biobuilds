import type { Lesson } from "@/types/course"

export const module3Lessons: Lesson[] = [
  {
    id: "lesson-1",
    title: "Ricecrete as a Building System",
    duration: "10 min",
    content: [
      {
        type: "paragraph",
        text: "Cast-in-place ricecrete is directly analogous to hempcrete — a mixture of natural aggregate (rice husks instead of hemp hurd), lime binder, and water that is packed into temporary formwork to form walls. The process, tools, and structural logic are nearly identical. The video below shows hempcrete being built; everywhere you see hemp hurd, picture rice husks.",
      },
      {
        type: "youtube",
        videoId: "TODO_hempcrete_overview_what_is_it",
        title: "What Is Hempcrete? — Overview of Cast-in-Place Natural Wall Building",
        caption: "Hempcrete construction overview. Ricecrete uses the same cast-in-place method with rice husks as the aggregate instead of hemp hurd.",
      },
      {
        type: "heading",
        level: 2,
        text: "How Ricecrete Works",
      },
      {
        type: "paragraph",
        text: "Rice husks are the hard outer shell of the rice grain — an abundant agricultural byproduct in the Philippines. When mixed with hydrated lime and water, the lime slowly carbonates around each husk particle, binding them into a solid, lightweight, insulating wall material. The curing process actually sequesters CO₂, making ricecrete carbon-negative.",
      },
      {
        type: "list",
        items: [
          "Mix ratio (by volume): ~8 parts rice husks : 1 part lime binder : ~1.5 parts water",
          "Typical wall thickness: 200–300 mm (8–12 inches)",
          "Compressive strength: 0.3–0.5 MPa — not structural, used with a bamboo or timber frame",
          "Thermal resistance: excellent — rice husks trap air, reducing heat transfer",
          "Fire resistance: lime is inherently non-combustible",
          "Curing time: 4–6 weeks for full strength",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Where Ricecrete Fits in the Building System",
      },
      {
        type: "paragraph",
        text: "Ricecrete is an infill wall material — it does not carry structural loads. The building's frame (bamboo posts and beams in our system) carries the roof and floor loads. Ricecrete fills the wall cavities between structural members, providing insulation, thermal mass, fire protection, and finished wall surfaces.",
      },
      {
        type: "tip",
        text: "Think of bamboo as the skeleton and ricecrete as the skin. The bamboo frame stands alone structurally; ricecrete is packed around it to form walls.",
      },
      {
        type: "heading",
        level: 2,
        text: "Ricecrete vs. Traditional CHB (Concrete Hollow Block)",
      },
      {
        type: "list",
        items: [
          "Weight: Ricecrete walls are 4–6× lighter than concrete, reducing foundation loads",
          "Insulation: Ricecrete has far superior thermal resistance (R-value ~2.5 per inch vs ~0.2 for concrete)",
          "Carbon footprint: Ricecrete sequesters CO₂; concrete production emits ~0.9 kg CO₂ per kg",
          "Cost: Raw materials (rice husks, lime) are locally abundant and low-cost in the Philippines",
          "Skill: Cast-in-place requires different skills than CHB laying — but no mortar mixing experience needed",
        ],
      },
      {
        type: "warning",
        text: "Ricecrete is not waterproof on its own. Exterior surfaces must be protected with a lime render or natural plaster, and foundations must include a moisture barrier to prevent wicking.",
      },
    ],
  },
  {
    id: "lesson-2",
    title: "Formwork Design Principles",
    duration: "12 min",
    content: [
      {
        type: "paragraph",
        text: "Formwork is the temporary mold that holds wet ricecrete in shape while it cures. Good formwork design is the single biggest factor in a successful cast-in-place wall. Watch the video below to see how professional hempcrete builders set up, fill, and strip formwork — the same process applies to ricecrete.",
      },
      {
        type: "youtube",
        videoId: "TODO_hempcrete_formwork_casting",
        title: "Hempcrete Formwork: Assembly, Packing, and Stripping",
        caption: "Hempcrete formwork and wall casting process. The technique is identical for ricecrete walls.",
      },
      {
        type: "heading",
        level: 2,
        text: "Formwork Basics",
      },
      {
        type: "paragraph",
        text: "Formwork panels are placed on both sides of the bamboo frame to define the wall cavity. The wet ricecrete mix is packed in by hand in lifts (layers) of 200–300 mm. After each lift sets enough to hold its shape (typically 24 hours), the forms are stripped and moved up to the next lift.",
      },
      {
        type: "list",
        items: [
          "Panel material: 12 mm plywood is standard — lightweight, reusable 4–6 times",
          "Panel width: typically matches one lift height (200–300 mm) for easy repositioning",
          "Panel length: match to wall bay width or use overlapping panels for longer walls",
          "Tie rods: pass through the wall cavity to keep form faces parallel under the packing pressure",
          "Spacers: keep the tie rods at the correct wall thickness",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Lift Sequence",
      },
      {
        type: "step",
        text: "Step 1 — Set the bottom course of formwork at slab level. Ensure it is plumb and the gap between panels equals your target wall thickness.",
      },
      {
        type: "step",
        text: "Step 2 — Mix ricecrete in small batches. The mix should hold its shape when squeezed in your fist but not feel wet. Crumbly, not soupy.",
      },
      {
        type: "step",
        text: "Step 3 — Pack the mix around the bamboo frame members in 100 mm layers, tamping firmly but not aggressively — you want density without crushing the aggregate.",
      },
      {
        type: "step",
        text: "Step 4 — After 24 hours (or when the lift holds shape), strip the forms and set them for the next lift. Work continuously up the wall.",
      },
      {
        type: "step",
        text: "Step 5 — Leave the completed wall to cure for 4–6 weeks before applying lime render. Do not paint or seal prematurely — the wall must breathe.",
      },
      {
        type: "tip",
        text: "In Philippine tropical humidity, curing is faster than in temperate climates. Check wall hardness at 2 weeks — it may be ready for render sooner.",
      },
      {
        type: "heading",
        level: 2,
        text: "What to Design in SketchUp",
      },
      {
        type: "paragraph",
        text: "In the next lesson, you will model the formwork system in SketchUp. The goal is to produce a 3D model showing: wall panel layout, tie rod positions, lift sequence, and how formwork wraps around door and window openings. This model becomes your construction guide.",
      },
    ],
  },
  {
    id: "lesson-3",
    title: "Modeling Formwork in SketchUp",
    duration: "18 min",
    content: [
      {
        type: "paragraph",
        text: "This lesson walks through modeling a ricecrete wall system in SketchUp — the bamboo frame, wall cavity, and formwork panels as a construction guide model. First, watch this SketchUp tutorial covering the Push/Pull and Follow Me tools, which you'll use extensively for wall and panel geometry.",
      },
      {
        type: "youtube",
        videoId: "TODO_sketchup_pushpull_walls",
        title: "SketchUp Push/Pull Tool — Modeling Walls and Cavities",
        caption: "Core SketchUp tools for modeling wall geometry: Push/Pull, Offset, and Follow Me.",
      },
      {
        type: "heading",
        level: 2,
        text: "Workflow: Wall Bay Model",
      },
      {
        type: "step",
        text: "Step 1 — Start with your bamboo frame model from Module 2. Identify one wall bay: the rectangular space between two posts.",
      },
      {
        type: "step",
        text: "Step 2 — Draw a rectangle at floor level representing the wall face (post-to-post width × floor-to-beam height). Use Push/Pull to extrude to your wall thickness (e.g. 250 mm).",
      },
      {
        type: "step",
        text: "Step 3 — Use the Offset tool on the wall face to create a thin face for each formwork panel (12 mm plywood thickness on each side). This shows the net wall cavity.",
      },
      {
        type: "step",
        text: "Step 4 — Model a single formwork panel as a Component. Set its dimensions to match your chosen lift height (e.g. 250 mm tall × bay width × 12 mm thick). Duplicate vertically to show the full wall height in lifts.",
      },
      {
        type: "step",
        text: "Step 5 — Model tie rods as thin cylinders passing through the wall at 600 mm horizontal spacing and at mid-height of each lift. Use Components so they're easy to count.",
      },
      {
        type: "tip",
        text: "Use SketchUp Layers/Tags to separate: Frame, Wall Cavity, Formwork Panels, Tie Rods. Turn tags on/off to show different construction stages in your construction documentation.",
      },
    ],
  },
  {
    id: "lesson-4",
    title: "Wall Openings: Doors and Windows",
    duration: "15 min",
    content: [
      {
        type: "paragraph",
        text: "Designing openings in cast-in-place ricecrete walls requires 'bucks' — rigid frames built before casting that define the opening shape and provide a fixing surface for door and window frames. Watch this SketchUp tutorial on cutting openings and working with components, then we'll apply it to ricecrete bucks.",
      },
      {
        type: "youtube",
        videoId: "TODO_sketchup_openings_doors_windows",
        title: "SketchUp — Modeling Door and Window Openings in Walls",
        caption: "How to cut openings and model door/window bucks in SketchUp.",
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
        text: "Modeling Bucks in SketchUp",
      },
      {
        type: "step",
        text: "Step 1 — In your wall model, use the Rectangle tool to draw the opening outline on the wall face. Use Push/Pull to cut through the full wall thickness.",
      },
      {
        type: "step",
        text: "Step 2 — Model the buck as a separate Component: a rectangular frame matching the opening perimeter × wall thickness deep.",
      },
      {
        type: "step",
        text: "Step 3 — Model the lintel as a bamboo beam or concrete beam spanning across the top of the opening and bearing onto the posts on each side.",
      },
      {
        type: "step",
        text: "Step 4 — Tag everything: 'Bucks', 'Lintels', 'Wall Panels'. Create a scene showing the wall at frame stage (before casting) to use as a construction drawing.",
      },
      {
        type: "tip",
        text: "In SketchUp, use 'Section Cuts' to show a vertical cross-section through the wall and opening — extremely useful for explaining the construction sequence to builders.",
      },
    ],
  },
  {
    id: "lesson-5",
    title: "Calculating Material Quantities",
    duration: "12 min",
    content: [
      {
        type: "paragraph",
        text: "One of the most valuable things your SketchUp model does is calculate how much material you need before you buy anything. Watch this tutorial on using SketchUp's Entity Info and Generate Report features to extract quantities from your model.",
      },
      {
        type: "youtube",
        videoId: "TODO_sketchup_quantities_report",
        title: "SketchUp — Using Generate Report to Calculate Material Quantities",
        caption: "How to use SketchUp's report tools to count components and calculate volumes.",
      },
      {
        type: "heading",
        level: 2,
        text: "Calculating Ricecrete Volume",
      },
      {
        type: "paragraph",
        text: "The total volume of ricecrete you need equals the total wall cavity volume minus the volume occupied by the bamboo frame members and any openings.",
      },
      {
        type: "list",
        items: [
          "Wall cavity volume: wall length × wall height × wall thickness",
          "Subtract openings: door width × door height × wall thickness for each opening",
          "Subtract bamboo posts: post diameter × post height for each post in the wall",
          "Add 15% waste factor for spillage, overfill, and material loss",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Mix Quantities from Volume",
      },
      {
        type: "paragraph",
        text: "From the total ricecrete volume, calculate ingredient quantities using the mix ratio (8:1:1.5 rice husks : lime : water by volume):",
      },
      {
        type: "list",
        items: [
          "Rice husks needed = (8/10.5) × total volume",
          "Lime needed = (1/10.5) × total volume — convert to bags by lime bag volume",
          "Water = (1.5/10.5) × total volume",
          "Plywood for formwork = 2 × wall face area (both sides) ÷ panel reuse factor (typically 4)",
        ],
      },
      {
        type: "tip",
        text: "Use SketchUp's 'Entity Info' panel to check the volume of any solid group. Select the ricecrete cavity solid, then Window → Entity Info to see its volume in cubic meters.",
      },
    ],
  },
  {
    id: "lesson-6",
    title: "Module Project: Design a Ricecrete Wall System",
    duration: "40 min",
    content: [
      {
        type: "paragraph",
        text: "This project brings together everything from Module 3. You'll design the complete wall system for a small 3×4 m room with one door and one window, produce a SketchUp model with formwork layout, and calculate your material quantities.",
      },
      {
        type: "youtube",
        videoId: "TODO_hempcrete_full_build_timelapse",
        title: "Hempcrete House Build — Full Construction Timelapse",
        caption: "Watch a complete cast-in-place natural wall system built from frame to finish. This is what your model will represent.",
      },
      {
        type: "heading",
        level: 2,
        text: "Project Brief",
      },
      {
        type: "list",
        items: [
          "Room size: 3.0 m × 4.0 m internal",
          "Wall height: 2.4 m (floor to underside of beam)",
          "Wall thickness: 250 mm",
          "Door: 900 mm wide × 2100 mm high (one, centered on the 4 m wall)",
          "Window: 1200 mm wide × 900 mm high (one, on the 3 m wall, sill at 900 mm)",
          "Frame: bamboo posts at 1200 mm centres",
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
          "SketchUp model: bamboo frame + ricecrete wall cavity + bucks + formwork panels",
          "Section cut showing wall thickness and frame relationship",
          "Formwork layout diagram (elevation view with lift lines)",
          "Material quantity table: rice husks (m³), lime (bags), plywood panels (count), tie rods (count)",
        ],
      },
      {
        type: "tip",
        text: "Save your SketchUp model as 'Module3_RicecreteWall.skp' and keep it — you'll import it into Blender in Module 4 to create a photorealistic rendering.",
      },
    ],
  },
]
