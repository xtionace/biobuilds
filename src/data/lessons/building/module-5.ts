import type { Lesson } from "@/types/course"

// Course A Module 5: Foundations & Hybrid Systems
// This module is entirely new placeholder content

export const buildingModule5Lessons: Lesson[] = [
  {
    id: "b-lesson-1",
    title: "Foundation Systems for Bamboo Buildings",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Compare five foundation types: pad footings, raised plinths, rubble trench, strip, and post-in-sleeve",
          "Choose the right foundation for your soil type and building loads",
          "Understand minimum dimensions and reinforcement requirements",
          "Design foundations that keep bamboo 200+ mm above ground moisture",
        ],
      },
      {
        type: "paragraph",
        text: "The foundation is where your bamboo building meets the earth, and getting this interface right determines how long the structure lasts. Bamboo's greatest vulnerability is moisture — ground contact causes rapid decay. Every foundation system in bamboo construction must accomplish two things: transfer building loads safely into the soil, and keep the bamboo well above ground moisture. This lesson covers the five foundation types used for bamboo buildings in the Philippines and how to choose between them.",
      },
      {
        type: "heading",
        level: 2,
        text: "Concrete Pad Footings",
      },
      {
        type: "paragraph",
        text: "Individual concrete pads placed at each post location are the simplest and most common foundation for bamboo buildings. Each pad spreads the concentrated post load over a larger area of soil, preventing settlement.",
      },
      {
        type: "list",
        items: [
          "Typical size: 400 × 400 × 200 mm for single-storey bamboo buildings on firm soil",
          "Larger pads (600 × 600 mm) for soft or clayey soils, or for posts carrying heavy roof loads",
          "Depth: bottom of pad at least 300 mm below grade (below the topsoil layer)",
          "Reinforcement: a single layer of 10 mm rebar in a grid pattern (3 bars each way) for crack control",
          "Cast a raised plinth or insert a steel pipe sleeve into the wet concrete to connect the bamboo post (see Lesson 2)",
        ],
      },
      {
        type: "tip",
        text: "Pad footings are the best starting point for most bamboo projects. They use the least concrete, are fastest to build, and work well on most Philippine soil types. Only upgrade to strip foundations or slabs if your soil is particularly weak or you are planning continuous masonry walls.",
      },
      {
        type: "heading",
        level: 2,
        text: "Strip Foundations",
      },
      {
        type: "paragraph",
        text: "A continuous concrete strip running under a wall line provides support for both the bamboo frame and any wall infill (ricecrete or masonry). Strip foundations are preferred when ricecrete infill walls require a continuous stem wall to prevent ground moisture from wicking upward.",
      },
      {
        type: "list",
        items: [
          "Width: typically 300–400 mm (wider than the wall thickness above)",
          "Depth: 400–600 mm below grade, depending on soil bearing capacity",
          "Include a stem wall rising at least 150–200 mm above finished ground level — the ricecrete sits on this, never on the ground",
          "Reinforcement: 2 × 10 mm rebar running continuously along the bottom, with 10 mm stirrups at 300 mm centres",
          "Higher concrete cost than pad footings, but simplifies construction of continuous walls",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Rubble Trench Foundations",
      },
      {
        type: "paragraph",
        text: "A rubble trench is a traditional foundation method that uses compacted stone (gravel, river rock, or crushed stone) in a trench to spread loads and provide drainage. It is an excellent low-cost option for bamboo buildings, particularly in areas with high water tables or clay soils where drainage is critical.",
      },
      {
        type: "list",
        items: [
          "Trench width: 400–500 mm, depth: 600–800 mm",
          "Fill with compacted gravel or crushed stone in 150 mm layers, each layer compacted with a hand tamper",
          "Lay a perforated drain pipe at the trench bottom to channel water away from the foundation",
          "Top with a concrete grade beam (150 × 300 mm minimum) as the stem wall",
          "Advantages: excellent drainage, uses locally available stone, less concrete than a full strip foundation",
          "Cost: approximately 30–50% less than a conventional concrete strip foundation",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Slab-on-Grade",
      },
      {
        type: "paragraph",
        text: "A full concrete slab covers the entire building footprint. It serves as the floor and the foundation simultaneously. Slabs are most appropriate when the building requires a hard, flat floor (e.g., for commercial or institutional use) and when the building will use ricecrete infill walls that need a continuous base.",
      },
      {
        type: "list",
        items: [
          "Thickness: 100–150 mm with thickened edges (300 mm) at wall lines and post locations",
          "Sub-base: 100 mm compacted gravel over a polyethylene moisture barrier",
          "Reinforcement: welded wire mesh throughout, with rebar at thickened edges",
          "Cast post connection sleeves into the slab at the correct positions before pouring",
          "Highest concrete cost of all foundation options — use only when a concrete floor is genuinely needed",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Post Plinths (Raised Concrete Piers)",
      },
      {
        type: "paragraph",
        text: "A plinth is a short concrete column rising from a pad footing, designed to elevate the bamboo post well above ground level. Plinths are the most important element in protecting bamboo from moisture and are used in combination with all foundation types above.",
      },
      {
        type: "list",
        items: [
          "Height: minimum 200 mm above finished grade — 300 mm or more in flood-prone areas",
          "Diameter or cross-section: 200 × 200 mm or 200 mm diameter, depending on the post size",
          "Cast a steel pipe sleeve or rebar pin into the plinth top for the bamboo connection",
          "Apply a damp-proof course (DPC) — a strip of bituminous membrane — on the plinth top before installing the bamboo post",
          "The plinth is the single most effective defense against bamboo decay — never omit it",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Philippine Soil Conditions",
      },
      {
        type: "paragraph",
        text: "The Philippines has a wide range of soil types that affect foundation design. Understanding your soil helps you choose the right foundation and size it correctly.",
      },
      {
        type: "list",
        items: [
          "Firm laterite or volcanic soil (common in highland areas): excellent bearing capacity — pad footings at minimum size are sufficient",
          "Clay soils (common in lowland rice-growing areas): expand when wet, shrink when dry. Use rubble trench or strip foundations with good drainage to prevent differential settlement",
          "Sandy soils (coastal areas): good drainage but may require larger pad footings due to lower bearing capacity. Check for high water table —plinths should be extra tall in coastal flood zones",
          "Filled or reclaimed land: highly variable and often unstable. Consult an engineer before building — may require deep foundations or ground improvement",
        ],
      },
      {
        type: "warning",
        text: "Always dig a test pit (at least 1 m deep) at your building site before designing foundations. Check the soil type, water table depth, and whether the soil is firm or soft at foundation depth. If you encounter wet or soft soil within 600 mm of the surface, upgrade to rubble trench or strip foundations and ensure proper drainage.",
      },
    ],
  },
  {
    id: "b-lesson-2",
    title: "Bamboo-to-Concrete Connections",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Install the recommended steel pipe sleeve connection method",
          "Compare four connection approaches from best to worst practice",
          "Understand uplift resistance requirements for typhoon zones",
          "Prevent moisture transfer between concrete and bamboo",
        ],
      },
      {
        type: "paragraph",
        text: "The connection between your bamboo posts and their concrete foundations is the most critical detail in the entire building. Get it right and the building stands firm for decades. Get it wrong and you face moisture decay, wind uplift failure, or posts that slowly shift out of position. This lesson covers four connection methods — from best practice to worst — so you can choose and execute the right approach for your project.",
      },
      {
        type: "heading",
        level: 2,
        text: "Steel Pipe Sleeve (Recommended)",
      },
      {
        type: "paragraph",
        text: "A short section of galvanized steel pipe is cast vertically into the concrete plinth. The bamboo post slides over or into the pipe, and the gap is filled with mortar. This is the best all-around method: it provides positive uplift resistance, allows precise post positioning, and creates an air gap between the bamboo and concrete that prevents moisture transfer.",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m5/steel-pipe-sleeve-connection.jpg",
        alt: "Four photographs of steel pipe sleeve bamboo connections: (a) steel clamp bands securing bamboo to steel pipes under load testing, (b) steel base plate foundation connection with bamboo posts and diagonal braces, (c) assembled bamboo space frame using steel sleeve connectors, (d) close-up of a steel sleeve clamp joining two bamboo culms",
        caption: "Steel pipe sleeve connections — steel pipes and clamp bands create strong, reliable joints between bamboo members and foundations (source: MDPI Buildings)",
      },
      {
        type: "step",
        text: "Select a galvanized steel pipe with an outside diameter approximately 20–30 mm smaller than the bamboo post's interior diameter. For a 100 mm bamboo post, use a 75 mm pipe. Pipe length: 400 mm (200 mm cast into the concrete, 200 mm protruding above).",
      },
      {
        type: "step",
        text: "Cast the pipe into the concrete plinth while the concrete is still wet. Ensure the pipe is perfectly vertical (check with a spirit level in two perpendicular directions) and centered on the footing.",
      },
      {
        type: "step",
        text: "After concrete cures (7+ days), prepare the bamboo post: drill out or punch through the internal diaphragms (node walls) in the base of the post to a depth of at least 250 mm so the pipe can enter.",
      },
      {
        type: "step",
        text: "Apply a DPC membrane (bituminous strip) on the plinth top around the pipe. Slide the bamboo post over the pipe. Check plumb.",
      },
      {
        type: "step",
        text: "Fill the gap between the pipe and bamboo interior with sand-cement mortar (3:1). This locks the post in place and provides a solid bearing surface. Allow mortar to cure for 3 days before applying lateral loads.",
      },
      {
        type: "tip",
        text: "The pipe sleeve method has three advantages over every other method: the steel pipe resists uplift (critical in typhoon zones), the mortar fill creates a rigid post base, and the raised plinth plus DPC keeps moisture away from the bamboo. Use this method for all primary structural posts.",
      },
      {
        type: "heading",
        level: 2,
        text: "Anchor Bolt System",
      },
      {
        type: "paragraph",
        text: "A J-bolt (L-shaped threaded rod) is cast into the concrete plinth with the threaded end protruding upward. The bamboo post has its base internode filled with mortar, a hole is drilled through the mortar-filled base, and the post is bolted down onto the plinth.",
      },
      {
        type: "list",
        items: [
          "J-bolt: 12 mm diameter threaded rod, bent into a J-shape with 100 mm hook embedded in the concrete",
          "Protrusion: 150–200 mm above plinth top — enough to pass through the bamboo base and accept a washer and nut",
          "Bamboo preparation: fill the base internode with mortar, cure 3 days, then drill a 14 mm hole through the mortar fill to accept the bolt",
          "Assembly: DPC on plinth top, bamboo post over the bolt, large washer (50 mm) and nut tightened firmly on top",
          "Advantage: simple, inexpensive, provides good uplift resistance",
          "Limitation: less forgiving of post positioning errors than the pipe sleeve — the bolt position must be precise",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Raised Plinth with Cap Plate (Best for Engineered Structures)",
      },
      {
        type: "paragraph",
        text: "For higher-end or engineered bamboo buildings, a steel cap plate is bolted to the plinth top. The cap plate has a raised edge or welded collar that the bamboo post sits into, plus bolt holes for through-bolting the post to the plate. This provides the most precise, adjustable, and strongest connection.",
      },
      {
        type: "list",
        items: [
          "Cap plate: 6 mm steel plate, 200 × 200 mm, with a central collar (75 mm pipe stub) welded on",
          "Bolted to plinth with 4 × anchor bolts cast into the concrete",
          "Bamboo post slides over the collar, mortar-filled, and through-bolted to the plate",
          "Allows precise leveling using shims between the plate and plinth",
          "Most expensive option — justified for commercial or public buildings",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Direct Embedment — Why NOT to Do This",
      },
      {
        type: "paragraph",
        text: "Direct embedment means setting the bamboo post directly into wet concrete at ground level or in a hole in the ground. This was once common practice but is now considered the worst possible bamboo-to-foundation connection.",
      },
      {
        type: "warning",
        text: "Never embed bamboo directly in concrete or soil. Concrete is porous and wicks moisture into the bamboo by capillary action. The bamboo at the concrete interface remains permanently damp — the perfect environment for rot and termites. A directly embedded post will fail in 2–5 years even if it was chemically treated. Always elevate bamboo above concrete on a plinth with a DPC barrier.",
      },
      {
        type: "list",
        items: [
          "Moisture wicking: concrete pulls ground moisture upward and transfers it to the bamboo — accelerating decay at the most critical structural point",
          "No inspectability: the bamboo-concrete interface is hidden — you cannot see decay developing until the post fails",
          "No replaceability: if the post base rots, you cannot remove and replace it without demolishing the foundation",
          "No uplift resistance: the bamboo can lift straight out of the socket under wind uplift",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Choosing the Right Method",
      },
      {
        type: "list",
        items: [
          "Budget residential projects: anchor bolt system — lowest cost, good performance when executed correctly",
          "Standard residential and pavilion projects: steel pipe sleeve — best balance of cost, strength, and moisture protection",
          "Commercial or public buildings: cap plate system — highest precision and strength, justified by the project scale",
          "Never: direct embedment — regardless of project type or budget",
        ],
      },
    ],
  },
  {
    id: "b-lesson-3",
    title: "Hybrid Bamboo-Ricecrete Wall Systems",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Understand how bamboo frame and ricecrete infill interact structurally",
          "Detail the frame-infill junction for long-lasting performance",
          "Identify all wall layers from plinth to eave in the hybrid system",
          "Design moisture management: stem wall, DPC, and render continuity",
        ],
      },
      {
        type: "paragraph",
        text: "A hybrid bamboo-ricecrete wall combines a structural bamboo frame with ricecrete infill — the bamboo carries the loads while the ricecrete provides insulation, fire resistance, acoustic dampening, and a finished wall surface. This combination is the core building system of this course. In this lesson you will learn how the two materials interact, where the design challenges are, and how to detail the junction between frame and infill for long-lasting performance.",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m5/hybrid-bamboo-wall.jpg",
        alt: "Technical diagram showing two views: left — bamboo-to-timber connection design with threaded rods, nuts, washers, and mortar-filled internodes; right — complete cement-bamboo frame wall section with top rail, bamboo studs, flat bar bracing, metal mesh riblath, mortar plaster cladding, foundation, and bottom rail anchorage bolt",
        caption: "Cement-bamboo frame wall system — connection detail (left) and complete wall section (right) showing bamboo studs, bracing, mesh, and mortar plaster cladding from foundation to top rail (source: MDPI Sustainability)",
      },
      {
        type: "heading",
        level: 2,
        text: "How the System Works",
      },
      {
        type: "paragraph",
        text: "Think of the bamboo frame as the skeleton and the ricecrete infill as the skin. The bamboo posts and beams carry all gravity loads (roof, floor) and lateral loads (wind, earthquake). The ricecrete fills the spaces between the frame members, completing the building envelope. However, the ricecrete is not merely passive filler — it also contributes to the structural behavior of the building by stiffening the frame against lateral forces.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frame-Infill Interaction",
      },
      {
        type: "paragraph",
        text: "When ricecrete is packed around the bamboo frame and cures, it bonds to the frame members and acts as a shear panel — resisting the sideways forces that would otherwise rack (lean) the frame. A wall bay filled with ricecrete is significantly stiffer than the same frame bay with only diagonal bracing. This is a major structural benefit of the hybrid system.",
      },
      {
        type: "list",
        items: [
          "A solid ricecrete infill panel in a standard wall bay can replace diagonal bracing for lateral resistance",
          "The ricecrete must be positively connected to the frame (bamboo lath ties or wire wraps) — loose contact is not sufficient for shear transfer",
          "Wall bays with large openings (doors, windows) provide less shear resistance — compensate with additional bracing in adjacent solid bays",
          "Never rely on ricecrete alone for lateral resistance on all four building sides — maintain bracing as a backup system in at least two wall lines",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Expansion Gaps",
      },
      {
        type: "paragraph",
        text: "Bamboo and ricecrete are different materials that respond differently to temperature and moisture changes. Bamboo shrinks as it dries further after construction and expands slightly in humid conditions. Ricecrete is relatively stable once cured. Without accommodation for this differential movement, cracks will develop at the frame-infill boundary.",
      },
      {
        type: "list",
        items: [
          "Allow a 3–5 mm expansion gap between the ricecrete infill and the bamboo posts at the top and sides of each infill panel",
          "Do NOT pack ricecrete tightly against the underside of beams — leave a 5 mm gap at the top of the wall, filled later with a flexible lime-based filler",
          "Frame connection ties (bamboo laths or wire) cross this gap and maintain the structural connection while allowing slight movement",
          "The lime render coat applied over the finished wall bridges these small gaps and hides them visually",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Connection Detailing",
      },
      {
        type: "paragraph",
        text: "The physical connection between the bamboo frame and the ricecrete infill must be strong enough to transfer shear forces but flexible enough to tolerate movement. The bamboo lath tie method is the most effective approach.",
      },
      {
        type: "step",
        text: "Before casting, nail or screw short bamboo lath pieces (200 × 30 mm) horizontally into each bamboo post at 400 mm vertical spacing. These laths protrude 100 mm into the wall cavity on each side of the post.",
      },
      {
        type: "step",
        text: "As you pack ricecrete during casting, embed these lath ties fully in the ricecrete. The cured ricecrete grips the laths and creates a positive mechanical connection to the frame.",
      },
      {
        type: "step",
        text: "At the beam (top of the wall), wrap galvanized wire around the beam with loops extending 100 mm downward into the last ricecrete lift. This prevents the top of the wall from pulling away from the beam.",
      },
      {
        type: "heading",
        level: 2,
        text: "Thermal Bridging",
      },
      {
        type: "paragraph",
        text: "A thermal bridge occurs wherever a more conductive material penetrates an insulating layer. Bamboo posts passing through the ricecrete wall create thermal bridges — heat transfers through the bamboo faster than through the ricecrete, reducing overall wall insulation performance.",
      },
      {
        type: "list",
        items: [
          "Impact: bamboo has a thermal conductivity of approximately 0.3–0.5 W/m·K versus ricecrete's 0.10–0.15 W/m·K — bamboo conducts heat 2–4× faster",
          "Effect: in hot Philippine conditions, bamboo posts can transfer exterior heat into the interior, creating warm spots on the wall",
          "Mitigation: keep the exterior face of bamboo posts flush with or slightly inset from the exterior ricecrete surface, and cover with lime render to reduce direct sun exposure",
          "In practice: the thermal bridging effect is modest because bamboo posts are small in cross-section relative to the total wall area. A 100 mm post in a 3 m wall bay represents only ~3% of the wall area",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Weatherproofing the Frame-Infill Junction",
      },
      {
        type: "paragraph",
        text: "The junction between the bamboo frame and the ricecrete is the most vulnerable point for water infiltration. Rainwater running down the bamboo post can enter the crack between post and infill, wetting the interior of the wall.",
      },
      {
        type: "list",
        items: [
          "The lime render coat is the primary weather barrier — apply it continuously over both the ricecrete surface and the exposed post faces",
          "At posts, wrap galvanized mesh around the post (one layer) before rendering to provide a key for the lime render to grip",
          "Ensure the roof overhang is generous (900+ mm) to minimize direct rain on the wall surface",
          "At the base of the wall, the stem wall and DPC prevent rising damp from reaching the frame-infill junction",
        ],
      },
      {
        type: "tip",
        text: "The beauty of the hybrid system is that each material compensates for the other's weakness. Bamboo provides strength and ductility that ricecrete lacks. Ricecrete provides fire protection, insulation, and moisture buffering that bamboo alone cannot achieve. Together they create a wall system that outperforms either material individually.",
      },
    ],
  },
  {
    id: "b-lesson-4",
    title: "Floor Systems and Slabs",
    duration: "12 min",
    content: [
      {
        type: "overview",
        items: [
          "Compare four floor systems: compacted earth, concrete slab, raised bamboo, and hybrid",
          "Match floor type to site conditions and building use",
          "Install moisture barriers and termite protection",
          "Design raised bamboo floors for flood-prone areas",
        ],
      },
      {
        type: "paragraph",
        text: "The floor is the surface your occupants interact with every day, and in the Philippines it must handle moisture, flooding risk, termites, and tropical heat. This lesson covers the four main floor options for bamboo-ricecrete buildings and helps you choose the right system for your project conditions.",
      },
      {
        type: "heading",
        level: 2,
        text: "Compacted Earth with Lime Stabilization",
      },
      {
        type: "paragraph",
        text: "The simplest and lowest-cost floor option: compact the natural soil within the building footprint and add a lime-stabilized surface layer. This is the traditional Philippine bahay kubo floor approach, updated with modern stabilization for durability.",
      },
      {
        type: "list",
        items: [
          "Process: excavate topsoil, compact subgrade in 100 mm layers using a hand tamper or plate compactor, then apply a 50–75 mm finish layer of lime-stabilized earth (10% hydrated lime mixed with local soil)",
          "Advantages: lowest cost, uses local materials, breathable floor surface, compatible with the natural building ethos",
          "Disadvantages: susceptible to moisture in wet areas, requires re-compaction if water floods in, not suitable for areas with high water tables",
          "Best for: dry inland areas, outdoor covered spaces (pavilions), utility rooms, and storage areas",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Concrete Slab-on-Grade",
      },
      {
        type: "paragraph",
        text: "A concrete slab is the standard modern floor for Philippine construction. It provides a hard, durable, moisture-proof surface that handles heavy traffic and is easy to clean. For bamboo-ricecrete buildings, the slab also serves as the foundation base on which the stem wall and wall infill sit.",
      },
      {
        type: "list",
        items: [
          "Build-up: 100 mm compacted gravel, polyethylene moisture barrier (0.2 mm minimum), 100 mm concrete slab with welded wire mesh reinforcement",
          "Thickened edges: increase slab thickness to 200–300 mm under wall lines to act as a combined slab and strip footing",
          "Finish: steel trowel for a smooth hard surface, or leave slightly rough for later tile or screed application",
          "Advantages: durable, moisture-proof, termite barrier, handles any use",
          "Disadvantages: highest cost, heat-conducting (hot slab in tropical sun), zero insulation value",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Raised Bamboo Floor",
      },
      {
        type: "paragraph",
        text: "A raised floor elevates the living surface 600–1200 mm above the ground on bamboo or concrete posts. This is the traditional Philippine solution for flood-prone areas and provides excellent natural ventilation beneath the building. The floor surface is made from split bamboo or bamboo slats.",
      },
      {
        type: "list",
        items: [
          "Substructure: bamboo or concrete floor posts at 1.2–1.5 m centres, connected by bamboo floor joists",
          "Floor surface: split bamboo slats (Bambusa blumeana, 80–100 mm wide) laid across joists with 5–10 mm gaps for ventilation",
          "Advantages: flood-resilient (water passes below), cool underfloor ventilation, lightweight, traditional aesthetic",
          "Disadvantages: gaps in floor can be uncomfortable for some uses, requires periodic replacement of bamboo slats (5–10 year cycle even with treatment), not suitable for heavy loads or wheeled equipment",
          "Height above ground: minimum 600 mm for ventilation benefit; 1200 mm or higher in flood zones (design to local flood level data)",
        ],
      },
      {
        type: "tip",
        text: "In flood-prone Philippine locations (many lowland municipalities), a raised bamboo floor is the safest choice. Design the floor height to the 50-year flood level for your area, available from your municipal engineering office or PAGASA flood maps.",
      },
      {
        type: "heading",
        level: 2,
        text: "Ricecrete Screed over Concrete",
      },
      {
        type: "paragraph",
        text: "A ricecrete screed is a thin layer (30–50 mm) of ricecrete applied over a concrete slab to add insulation, acoustic dampening, and a warmer feel underfoot. It is essentially a ricecrete topping coat, and it dramatically improves the comfort of a concrete floor in hot weather.",
      },
      {
        type: "list",
        items: [
          "Mix: same ricecrete mix ratio (8:1:1.5) but with finer rice husk particles — sieve through a 10 mm mesh for a smoother screed",
          "Application: pour over a clean, roughened concrete surface that has been moistened with water. Level with a straight edge and trowel smooth",
          "Thickness: 30–50 mm — thicker provides more insulation but adds load",
          "Curing: same as wall ricecrete — allow 2–4 weeks to dry before applying lime or tile finish",
          "Advantages: adds insulation (noticeably cooler floor surface), acoustic dampening, compatible with lime or tile finishes",
          "Disadvantages: not as hard as concrete — avoid in areas with heavy wheeled traffic",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Choosing the Right Floor for Philippine Conditions",
      },
      {
        type: "list",
        items: [
          "Urban or suburban, no flood risk: concrete slab with optional ricecrete screed — best durability and comfort",
          "Rural, dry inland area: compacted earth with lime stabilization — lowest cost, adequate for residential use",
          "Flood-prone lowland: raised bamboo floor — proven flood-resilient solution used for generations",
          "Mixed use: combine systems — concrete slab in living areas, raised bamboo floor on a rear veranda, compacted earth in a covered outdoor kitchen",
        ],
      },
      {
        type: "warning",
        text: "Never build directly on untreated ground without a moisture barrier. Ground moisture damages both bamboo structures (termites, rot) and ricecrete walls (wicking). At minimum, lay a polyethylene sheet under any ground-contact floor, and always maintain the stem wall and DPC at wall bases.",
      },
    ],
  },
  {
    id: "b-lesson-5",
    title: "Utilities and Services Integration",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Plan all utility routes before casting ricecrete walls",
          "Embed electrical conduit and junction boxes during wall casting",
          "Route plumbing to avoid penetrating ricecrete wherever possible",
          "Design natural ventilation strategies for tropical comfort",
        ],
      },
      {
        type: "paragraph",
        text: "A building is not habitable until it has electrical, plumbing, and ventilation systems. In bamboo-ricecrete construction, these services must be planned and partially installed before you start casting walls — because once the ricecrete is in place, you cannot chase channels or cut holes without damaging the wall. This lesson covers the critical planning-before-casting approach for each utility type.",
      },
      {
        type: "warning",
        text: "Plan ALL utility routes and positions BEFORE you start casting ricecrete. You cannot cut channels into cured ricecrete like you can with concrete block. Retrofit work after casting is extremely difficult and compromises wall integrity. Get it right on paper first.",
      },
      {
        type: "heading",
        level: 2,
        text: "Electrical Conduit",
      },
      {
        type: "paragraph",
        text: "PVC electrical conduit is embedded directly in the ricecrete wall during casting. The conduit protects the wiring and allows future cable replacement without disturbing the wall.",
      },
      {
        type: "step",
        text: "Before casting begins, create an electrical layout plan showing the position of every switch, outlet, light point, and distribution panel. Mark these positions on the bamboo frame with a marker.",
      },
      {
        type: "step",
        text: "Install PVC conduit (20 mm orange electrical conduit is standard in the Philippines) by attaching it to the bamboo frame with cable ties or wire before formwork goes up. Run conduit vertically from outlets/switches up to the beam level, then horizontally along the beam to the distribution panel.",
      },
      {
        type: "step",
        text: "At outlet and switch positions, install standard PVC electrical boxes (utility boxes) fastened to the bamboo frame. These will be flush with the finished wall surface — set them at the correct depth (accounting for wall thickness and render).",
      },
      {
        type: "step",
        text: "When packing ricecrete, carefully pack around the conduit and boxes. Tamp gently near conduit to avoid displacing it. After the wall cures, pull wires through the conduit and make connections.",
      },
      {
        type: "list",
        items: [
          "Standard outlet height: 300 mm above finished floor level",
          "Standard switch height: 1200 mm above finished floor level",
          "Distribution panel: 1500 mm above finished floor, accessible from inside, near the service entrance",
          "All electrical work must comply with the Philippine Electrical Code (PEC) — hire a licensed electrician for final connections and inspection",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Plumbing Routes",
      },
      {
        type: "paragraph",
        text: "Plumbing in ricecrete buildings is best kept external or in accessible service cavities rather than embedded in the wall. Unlike electrical conduit (which is maintenance-free once installed), plumbing connections can leak and need periodic repair — burying them in a solid wall makes maintenance nearly impossible.",
      },
      {
        type: "list",
        items: [
          "Supply pipes: run externally along the wall surface, clipped to bamboo posts, or through the roof space. Cover with a timber or bamboo boxing for a neat appearance",
          "Drain pipes: always external or below the floor slab — never embed drain pipes in ricecrete walls",
          "If embedding is unavoidable (e.g., a shower mixer valve): install the pipe inside a larger sleeve pipe allowing removal and replacement",
          "Access panels: install removable plywood panels at critical valve and connection points for inspection and repair",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Outlets and Switches: Planning Before Casting",
      },
      {
        type: "paragraph",
        text: "The most common utility mistake in ricecrete construction is forgetting to position outlet boxes before casting. Moving an outlet after the wall is built requires cutting a large hole in cured ricecrete, routing new conduit, patching, and re-rendering — at 10× the effort and cost of doing it right the first time.",
      },
      {
        type: "tip",
        text: "Walk through the building plan room by room and visualize daily life: where will the refrigerator go? The TV? The phone charger? The bedside lamp? Mark every outlet position on the frame before casting begins. It is far cheaper to install an extra outlet now than to add one after the wall is finished.",
      },
      {
        type: "heading",
        level: 2,
        text: "Rainwater Harvesting",
      },
      {
        type: "paragraph",
        text: "Bamboo buildings are naturally suited to rainwater collection. The roof area and generous eave overhang provide a large catchment surface, and bamboo can be used to fabricate custom gutters.",
      },
      {
        type: "list",
        items: [
          "Bamboo gutters: split a large-diameter bamboo culm (120+ mm) in half lengthwise, remove the internal diaphragms, and mount along the eave to collect runoff. Seal joints with silicone or lime putty",
          "Downpipes: whole bamboo poles with diaphragms punched through, or PVC pipe — connect to a storage tank",
          "Storage: a raised polyethylene water tank (1,000–5,000 liters) is the standard Philippine rural setup. Elevate the tank on a bamboo or concrete platform for gravity-fed water pressure",
          "First-flush diverter: install a simple first-flush device (a vertical PVC pipe that fills and diverts the first dirty runoff before clean water reaches the tank)",
          "Roof material compatibility: CGI roofing is the best catchment surface — smooth, non-toxic, and easy to clean",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Ventilation Design",
      },
      {
        type: "paragraph",
        text: "Ricecrete walls are vapor-permeable — they breathe naturally, which helps moderate indoor humidity. However, the building still needs active ventilation (air movement) for occupant comfort and indoor air quality, especially in the Philippine tropical climate.",
      },
      {
        type: "list",
        items: [
          "Cross-ventilation: design window openings on opposite walls to allow prevailing wind to pass through the building. In most Philippine locations, the prevailing wind comes from the east or northeast",
          "High-low ventilation: place openings near the floor (cool air inlet) and near the ceiling (hot air exhaust). Hot air rises and exits through the high openings, pulling cool air in through the low openings",
          "Ventilation gaps above ricecrete walls: leave a 50–100 mm gap between the top of the ricecrete infill and the beam, covered with mesh to keep insects out. This allows hot air to move between rooms and escape at roof level",
          "Ceiling fans: plan electrical conduit and outlet boxes for ceiling fan mounting at the roof beam level",
        ],
      },
      {
        type: "paragraph",
        text: "The key lesson for all utility integration is this: plan on paper first, install conduit and boxes before casting, and keep plumbing accessible. The small investment of planning time saves enormous cost and frustration later.",
      },
    ],
  },
  {
    id: "b-lesson-6",
    title: "Module Project: Design a Hybrid Foundation",
    duration: "30 min",
    content: [
      {
        type: "overview",
        items: [
          "Design a complete foundation layout for a 4×5 m bamboo-ricecrete room",
          "Specify connection details, floor system, and utility routes",
          "Calculate concrete quantities and produce a cost estimate",
          "Create a foundation design package ready for construction",
        ],
      },
      {
        type: "paragraph",
        text: "In this project, you will design a complete foundation system for a small bamboo-ricecrete building — a single-room structure approximately 4 × 5 m. This exercise brings together everything from this module: foundation types, bamboo-to-concrete connections, hybrid wall detailing, floor systems, and utility planning. Your deliverable is a foundation design package ready for construction.",
      },
      {
        type: "heading",
        level: 2,
        text: "Project Brief",
      },
      {
        type: "list",
        items: [
          "Building: single room, 4 × 5 m internal dimensions, 2.7 m floor-to-beam height",
          "Structure: bamboo post-and-beam frame with ricecrete infill walls",
          "Roof: hip roof at 30° pitch, CGI covering",
          "Site: assume firm laterite soil with a water table deeper than 2 m (adjust if your actual site conditions differ)",
          "Door: one 900 × 2100 mm door opening",
          "Windows: two 1000 × 1000 mm window openings",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 1: Foundation Plan",
      },
      {
        type: "step",
        text: "Sketch a foundation plan showing the building footprint, all post locations (probably 8–10 posts for this size), and the foundation type at each location. For this project, use concrete pad footings with raised plinths at each post, connected by a strip foundation or stem wall under the wall lines.",
      },
      {
        type: "step",
        text: "Dimension the pad footings: assume each post carries approximately 5–8 kN (roof + wall weight). On firm laterite soil (bearing capacity ~100 kPa), a 300 × 300 mm pad is sufficient. Include these calculations in your plan.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 2: Plinth Design",
      },
      {
        type: "step",
        text: "Design the concrete plinth at each post: specify height (minimum 200 mm above finished grade), cross-section (200 × 200 mm), reinforcement (4 × 10 mm vertical rebar with 6 mm ties at 150 mm spacing), and the bamboo-to-concrete connection method (recommend steel pipe sleeve for primary posts).",
      },
      {
        type: "step",
        text: "Detail the stem wall between plinths: 150 mm wide × 200 mm above grade, with a DPC membrane on top. Show how the ricecrete infill sits on the stem wall.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 3: Materials List",
      },
      {
        type: "list",
        items: [
          "Concrete: calculate total volume for pad footings, plinths, and stem walls. Estimate in m³ and number of 40 kg cement bags (at 1:2:4 mix ratio)",
          "Rebar: 10 mm for pads and plinths, 6 mm for ties — calculate total length in meters",
          "Steel pipe sleeves: quantity and diameter (one per post — 8–10 total)",
          "DPC membrane: calculate total length in meters (perimeter of building × number of wall lines)",
          "Polyethylene moisture barrier: building footprint area in m² (for under the floor slab if applicable)",
          "Gravel: sub-base volume for footings and floor",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 4: Construction Sequence",
      },
      {
        type: "list",
        items: [
          "Day 1: Excavate footing pits and foundation trenches",
          "Day 2: Tie rebar, set pipe sleeves, pour concrete (all pads and stem walls in one pour if possible)",
          "Days 3–9: Cure concrete (7 days minimum). During this time, prepare bamboo posts and beams.",
          "Day 10: Install DPC, erect bamboo posts on plinths, begin beam installation",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 5: Cost Estimate",
      },
      {
        type: "paragraph",
        text: "Estimate the total foundation cost in Philippine pesos. Use local material prices from hardware stores in your area. Typical budget ranges for a 4 × 5 m building foundation:",
      },
      {
        type: "list",
        items: [
          "Cement (approximately 15–20 bags at ₱250–₱300 each): ₱3,750–₱6,000",
          "Gravel and sand: ₱2,000–₱4,000",
          "Rebar and tie wire: ₱2,000–₱3,500",
          "Steel pipe sleeves (8–10 pcs): ₱1,500–₱2,500",
          "DPC membrane: ₱500–₱1,000",
          "Labor (if hiring, 2 workers × 3 days): ₱3,000–₱5,000",
          "Estimated total foundation cost: ₱12,750–₱22,000",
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
          "Foundation plan sketch with dimensions and post locations",
          "Plinth detail drawing showing height, steel pipe sleeve, DPC, and bamboo connection",
          "Stem wall detail showing relationship to ricecrete infill above",
          "Complete materials list with quantities and local unit prices",
          "Construction sequence with timeline (days)",
          "Total cost estimate in Philippine pesos",
        ],
      },
      {
        type: "tip",
        text: "This foundation design becomes the first page of your building plans. A clear, detailed foundation plan gives confidence to your construction crew and demonstrates professionalism to clients. Keep it as a template — adjust dimensions for different building sizes.",
      },
    ],
  },
]
