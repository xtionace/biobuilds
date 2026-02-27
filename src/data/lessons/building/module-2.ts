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
        type: "overview",
        items: [
          "Compare post-and-beam, grid-shell, and hybrid structural systems",
          "Understand foundation requirements for bamboo buildings",
          "Learn the four main connection types for bamboo construction",
          "Apply bracing principles for typhoon-resistant frames",
        ],
      },
      {
        type: "paragraph",
        text: "Before you start building with bamboo, you need to understand how bamboo structures actually stand up. This lesson covers the main structural systems used in bamboo architecture — post-and-beam, grid-shell, and hybrid frames — and how to recognize which system suits your project.",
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
    duration: "18 min",
    content: [
      {
        type: "overview",
        items: [
          "Master four essential bamboo joint types: fish-mouth, lashed, through-bolt, and steel ring",
          "Follow step-by-step fabrication instructions for each joint",
          "Choose the right joint type for each structural situation",
          "Understand why mortar-filled internodes are critical for bolted connections",
        ],
      },
      {
        type: "paragraph",
        text: "Joinery is where bamboo construction succeeds or fails. Unlike timber, you cannot simply drive a nail into bamboo — it will split instantly. Every joint must be designed to work with bamboo's hollow, cylindrical, tapered geometry. In this lesson you will learn the four essential joint types used in Philippine bamboo building: fish-mouth joints, lashed joints, through-bolt connections, and steel ring connectors.",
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
        text: "Fish-Mouth Joint",
      },
      {
        type: "paragraph",
        text: "A fish-mouth is a saddle-shaped cut at the end of one bamboo pole that allows it to sit snugly against the curved surface of another. It is the most common joint in bamboo construction — used wherever a rafter meets a beam, a brace meets a post, or any pole-to-pole connection is needed. A well-cut fish-mouth distributes load over a large contact area, reducing stress concentration.",
      },
      {
        type: "step",
        text: "Mark the joint: hold the incoming pole against the receiving pole and trace the curve of the receiving pole onto the end of the incoming pole using a marker or pencil.",
      },
      {
        type: "step",
        text: "Rough-cut with an angle grinder fitted with a flap disc or a cutting disc. Remove material in passes, checking the fit frequently. Alternatively, use a wood chisel and mallet if power tools are not available — slower but gives more control.",
      },
      {
        type: "step",
        text: "Fine-fit by test-fitting repeatedly and trimming high spots. The goal is full contact across at least 60% of the saddle surface. Use coarse sandpaper wrapped around a scrap pole of the same diameter for final shaping.",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m2/bamboo-joint-types.svg",
        alt: "Four bamboo joint types illustrated side by side: fish-mouth joint showing saddle cut, lashed joint with figure-8 rope wrapping, through-bolt connection with mortar-filled internode and steel washers, and steel ring connector clamped around pole",
        caption: "The four essential bamboo joints — from left: fish-mouth, lashed, through-bolt, and steel ring connector",
      },
      {
        type: "step",
        text: "Secure the joint with lashing, a through-bolt, or both. A fish-mouth alone has zero tensile resistance — it will pull apart under uplift or lateral loads unless mechanically fastened.",
      },
      {
        type: "tip",
        text: "Practice fish-mouth cuts on scrap bamboo before working on structural members. Cutting a good fish-mouth takes 10–15 minutes even for experienced builders. Budget this time into your construction schedule.",
      },
      {
        type: "heading",
        level: 2,
        text: "Lashed Joints (Not Recommended)",
      },
      {
        type: "paragraph",
        text: "Lashing is the oldest and simplest bamboo joining method — wrapping rope, rattan, or wire tightly around two overlapping poles. Lashed joints are flexible, forgiving, and quick to execute. They are ideal for secondary connections (purlin-to-rafter, temporary bracing) and remain widely used in traditional Philippine bamboo houses.",
      },
      {
        type: "list",
        items: [
          "Materials: nylon rope (6–8 mm), rattan strips, or galvanized binding wire (1.5–2 mm)",
          "Figure-8 lashing: the strongest pattern — rope crosses between the poles in a figure-8, pulling them tightly together. Make 8–12 wraps, then finish with 3–4 frapping turns (wraps between the poles perpendicular to the lashing) to cinch the joint tight",
          "Cross lashing: wraps go alternately over and under each pole — simpler than figure-8 but lower clamping force. Use for non-structural connections",
          "Square lashing: used when poles cross at right angles — starts and ends with a clove hitch, with diagonal wraps pulled tight",
        ],
      },
      {
        type: "warning",
        text: "Rope and rattan lashing loosens over time as materials stretch and bamboo shrinks. Lashed joints should be inspected annually and re-tightened or re-lashed. For critical structural connections (beam-to-post, main bracing), use bolted connections instead of or in addition to lashing.",
      },
      {
        type: "heading",
        level: 2,
        text: "Through-Bolt Connections (Recommended)",
      },
      {
        type: "paragraph",
        text: "Through-bolting is the strongest field-buildable bamboo joint. A bolt passes through pre-drilled holes in overlapping bamboo poles, clamped with nuts and large washers. The key to preventing splitting is filling the bamboo internode with mortar before drilling, which reinforces the thin bamboo walls from the inside.",
      },
      {
        type: "step",
        text: "Fill the internode: at each connection point, drill a small hole (10 mm) through the bamboo wall, inject a sand-cement mortar (3:1) mixed to a flowable consistency, and let it cure for at least 3 days.",
      },
      {
        type: "step",
        text: "Drill the bolt hole: use a sharp HSS drill bit sized to your bolt (typically 10–12 mm). Drill slowly with light pressure — high speed generates heat that cracks the bamboo. Drill through the mortar fill, not through empty internodes.",
      },
      {
        type: "step",
        text: "Assemble: insert the bolt, place a large steel washer (minimum 50 mm diameter) on each side, and tighten the nut firmly. The large washers distribute clamping force and prevent the bolt head from pulling through the bamboo wall.",
      },
      {
        type: "step",
        text: "Two-bolt minimum: use at least two bolts per connection to prevent rotation. Space bolts at least 100 mm apart and at least 100 mm from the pole end.",
      },
      {
        type: "tip",
        text: "For critical structural joints (beam-to-column, main bracing), combine a fish-mouth cut with through-bolts. The fish-mouth provides bearing area for compression loads; the bolts handle tension and prevent pullout.",
      },
      {
        type: "heading",
        level: 2,
        text: "Steel Ring Connectors",
      },
      {
        type: "paragraph",
        text: "Steel ring connectors are fabricated metal bands that clamp around bamboo poles, providing a strong anchor point for bolted connections. They are used in engineered bamboo structures where connections must meet specific load ratings. While more expensive than field-built joints, they provide the highest strength and most predictable performance.",
      },
      {
        type: "list",
        items: [
          "Fabrication: cut from 3–5 mm steel plate, formed into a ring matching the bamboo pole diameter, with bolt tabs welded on",
          "Sizing: ring interior diameter should match the bamboo pole diameter closely — a loose ring transfers load unevenly",
          "Installation: slide the ring over the pole end, position at the desired connection point, and tighten the clamping bolts to grip the pole. Fill the internode inside the ring zone with mortar to prevent crushing",
          "Connection: bolt through the ring tabs to connect beams, braces, or gusset plates",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Choosing the Right Joint for the Situation",
      },
      {
        type: "list",
        items: [
          "Beam-to-column (high load, permanent): fish-mouth + through-bolts (or steel ring connector for engineered structures)",
          "Rafter-to-beam: fish-mouth + lashing or single through-bolt",
          "Purlin-to-rafter: lashing (figure-8) — adequate for the lighter loads",
          "Diagonal bracing: through-bolt at each end (bracing carries tension and compression alternately under wind loading)",
          "Temporary bracing: lashing only — easy to remove when permanent bracing is installed",
          "Foundation connection: steel pipe sleeve or anchor bolt (covered in Module 5)",
        ],
      },
    ],
  },
  {
    id: "b-lesson-3",
    title: "Load Paths in Bamboo Frames",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Trace gravity load paths from roof to foundation through a bamboo frame",
          "Understand lateral load paths for typhoon wind and earthquake forces",
          "Apply bracing patterns for complete lateral resistance",
          "Identify the five most common failure modes and how to prevent them",
          "Design for Philippine typhoon conditions using NSCP wind zones",
        ],
      },
      {
        type: "paragraph",
        text: "Understanding how loads travel through your structure is essential for designing safe bamboo buildings. Every force applied to the building — gravity, wind, earthquake — must find a continuous path from the point of application down to the foundations. If any link in that chain is missing or weak, that is where the structure will fail. This lesson maps the critical load paths in a typical bamboo post-and-beam building.",
      },
      {
        type: "heading",
        level: 2,
        text: "Gravity Load Path",
      },
      {
        type: "paragraph",
        text: "Gravity loads include the weight of the roof, walls, furniture, and people. They act vertically downward and follow a clear path through the structure:",
      },
      {
        type: "list",
        items: [
          "Roof covering (CGI sheets, thatch, or nipa) → transfers weight to purlins",
          "Purlins → carry load to rafters at each support point",
          "Rafters → transfer loads to beams at eave and ridge connections",
          "Beams → span between columns, carrying combined roof and wall loads",
          "Columns (posts) → carry everything above down to the foundations",
          "Foundations (plinths, pads, or strips) → spread loads into the soil",
        ],
      },
      {
        type: "paragraph",
        text: "The critical principle is continuity: there must be a solid, connected member at every stage. A rafter that is simply resting on a beam without a fastener can lift off in a storm. A post sitting on soil without a concrete plinth will rot and settle. Check every link.",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m2/load-paths-diagram.svg",
        alt: "Annotated diagram of a bamboo post-and-beam frame showing gravity load path arrows flowing downward from roof through purlins, rafters, beams, and posts to foundations, and lateral load path arrows showing wind force transferred through diagonal bracing to ground",
        caption: "Load paths through a bamboo frame — gravity loads (blue arrows) flow downward; lateral loads (red arrows) transfer through bracing to the foundations",
      },
      {
        type: "heading",
        level: 2,
        text: "Lateral Load Path — Wind",
      },
      {
        type: "paragraph",
        text: "In the Philippines, typhoon wind loads are often the dominant design case. Wind pushes horizontally against the building walls and roof, and this horizontal force must be transferred down to the foundations through a lateral load path.",
      },
      {
        type: "list",
        items: [
          "Wind pressure on walls → cladding transfers force to frame (posts and beams)",
          "Frame → transfers horizontal force to diagonal braces or shear walls (ricecrete infill panels)",
          "Braces/shear walls → transfer force to the base of the posts and into the foundations",
          "Foundations → resist horizontal sliding and overturning through friction and embedment in soil",
        ],
      },
      {
        type: "warning",
        text: "A bamboo frame without diagonal bracing or ricecrete infill panels has almost zero lateral resistance. Under typhoon winds it will rack (lean sideways) and collapse. Every wall bay must have at least one diagonal brace or a continuous ricecrete infill panel acting as a shear wall.",
      },
      {
        type: "heading",
        level: 2,
        text: "Lateral Load Path — Earthquake",
      },
      {
        type: "paragraph",
        text: "Earthquakes shake the building sideways at its base while the mass of the roof and walls tries to stay still (inertia). The resulting forces follow a similar lateral path to wind loads but originate from ground movement rather than air pressure.",
      },
      {
        type: "list",
        items: [
          "Roof mass × ground acceleration → generates horizontal force at roof level",
          "This force travels down through the frame and bracing to the foundations, just like wind",
          "Key difference: earthquake forces are proportional to building weight — lighter buildings (bamboo + ricecrete) experience much lower earthquake forces than heavy concrete structures",
          "Bamboo's natural flexibility is an advantage — it absorbs and dissipates seismic energy rather than fracturing like rigid concrete or masonry",
        ],
      },
      {
        type: "tip",
        text: "Bamboo-ricecrete buildings are inherently earthquake-resistant because they are lightweight and flexible. A well-braced bamboo frame with ricecrete infill will perform far better than an unreinforced concrete hollow block (CHB) building in a typical Philippine earthquake.",
      },
      {
        type: "heading",
        level: 2,
        text: "Bracing Patterns",
      },
      {
        type: "paragraph",
        text: "Diagonal bracing is the most common way to provide lateral resistance in a bamboo frame. The brace converts horizontal forces into axial (push-pull) forces that travel down the posts to the foundations.",
      },
      {
        type: "list",
        items: [
          "Single diagonal: one brace per bay, running corner to corner at approximately 45°. Resists lateral force in one direction only — adequate for interior bays",
          "Cross-bracing (X-brace): two diagonals crossing in an X. Resists force in both directions — preferred for exterior bays and building corners",
          "K-bracing: two shorter diagonals meeting at mid-height of the post. Uses shorter members but creates a more complex connection",
          "Ricecrete infill as shear wall: a continuous ricecrete panel in a wall bay acts as a rigid shear wall, eliminating the need for diagonal braces in that bay",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Common Failure Modes",
      },
      {
        type: "paragraph",
        text: "Most bamboo building failures occur not in the members themselves but at connections and foundations. Understanding failure modes helps you design them out:",
      },
      {
        type: "list",
        items: [
          "Connection failure: a lashed or under-bolted joint pulls apart under wind uplift — the most common failure. Fix: use through-bolts with mortar-filled internodes at all critical joints",
          "Column buckling: a slender post under heavy compressive load bows sideways and collapses. Fix: use adequate diameter posts and ensure lateral bracing restrains column mid-height",
          "Foundation uplift: wind suction on the roof lifts the entire building off its foundations. Fix: positive hold-down connections (anchor bolts, not gravity alone) at every post base",
          "Racking: the frame leans sideways under lateral load because bracing is missing or inadequate. Fix: ensure every wall line has bracing or ricecrete shear panels",
          "Progressive collapse: failure of one connection or member triggers a chain of failures. Fix: redundancy — multiple load paths so that losing one does not collapse the frame",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Designing for Philippine Typhoons",
      },
      {
        type: "paragraph",
        text: "The Philippines lies in the most active typhoon belt in the world. Your bamboo building must be designed for the wind speeds specified in the National Structural Code of the Philippines (NSCP) for your location. Key design rules for typhoon resilience:",
      },
      {
        type: "list",
        items: [
          "Roof pitch of 30–35° — steep enough to reduce uplift, not so steep as to catch wind like a sail",
          "Continuous tie-down from roof to foundation — roof clips, bolted rafter-to-beam connections, post-to-plinth anchor bolts",
          "Cross-bracing in at least two perpendicular wall planes — prevents racking in any wind direction",
          "Hip roofs perform better than gable roofs in high winds — no flat gable end to catch wind",
          "Generous eave overhangs (600–900 mm) for rain protection, but add fascia boards to prevent wind entry under the eaves",
        ],
      },
    ],
  },
  {
    id: "b-lesson-4",
    title: "Roof Framing for Bamboo Structures",
    duration: "18 min",
    content: [
      {
        type: "overview",
        items: [
          "Compare gable and hip roof framing for bamboo structures",
          "Select the optimal roof pitch for Philippine climate and typhoon conditions",
          "Size eave overhangs for rain protection and wind management",
          "Design continuous tie-down connections from roof to foundation",
          "Choose roof covering materials appropriate for bamboo frames",
        ],
      },
      {
        type: "paragraph",
        text: "The roof is the most complex structural assembly in a bamboo building — and also the most critical for typhoon survival. In this lesson you will learn the framing principles and construction details for the two most common roof forms (gable and hip), proper pitch selection for the Philippines, eave overhang sizing, and how to tie the roof down to resist wind uplift.",
      },
      {
        type: "heading",
        level: 2,
        text: "Gable Roof Framing",
      },
      {
        type: "paragraph",
        text: "A gable roof has two sloping planes meeting at a central ridge. It is the simplest roof to frame and the most common form for small bamboo buildings. The key structural members are:",
      },
      {
        type: "list",
        items: [
          "Ridge beam: the horizontal member at the peak, running the full length of the building. Use the largest-diameter bamboo (100–150 mm) — this member carries half the roof weight",
          "Rafters: inclined members running from the ridge beam down to the wall plate (top beam) on each side. Spaced at 600–900 mm centres",
          "Wall plate (top beam): the horizontal beam at the top of each wall that receives the rafter feet. Must be continuous and well-connected to the posts",
          "Purlins: horizontal members spanning rafter to rafter, carrying the roof covering. Spaced at 600–900 mm depending on roofing material",
          "Collar ties: horizontal members connecting opposing rafters at mid-height to prevent the walls from spreading outward under roof load",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Hip Roof Framing",
      },
      {
        type: "paragraph",
        text: "A hip roof slopes inward from all four walls, eliminating the flat gable-end walls. Hip roofs perform significantly better in typhoons because wind flows smoothly over all surfaces — there is no flat gable face to catch wind pressure. The trade-off is more complex framing.",
      },
      {
        type: "list",
        items: [
          "Hip rafters: run diagonally from the ridge beam ends down to the building corners. These carry the highest loads in a hip roof",
          "Jack rafters: shorter rafters that run from the hip rafter to the wall plate, filling in the triangular hip sections",
          "Common rafters: full-length rafters between the ridge beam and wall plate, same as in a gable roof (used in the central rectangular section only)",
          "Ridge beam: shorter than the building length — it extends only between the two hip rafters",
        ],
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m2/gable-vs-hip-roof.svg",
        alt: "Side-by-side 3D isometric diagrams of gable and hip roof framing on bamboo structures, with labeled members: ridge beam, common rafters, hip rafters, jack rafters, purlins, wall plate, and collar ties",
        caption: "Gable roof (left) vs hip roof (right) — hip roofs perform significantly better in typhoons by eliminating flat gable ends",
      },
      {
        type: "tip",
        text: "If you are building in a typhoon-prone area (Wind Zone 2 or 3 under NSCP), strongly consider a hip roof. The extra framing complexity is well worth the dramatically improved wind resistance.",
      },
      {
        type: "heading",
        level: 2,
        text: "Roof Pitch for Philippine Conditions",
      },
      {
        type: "paragraph",
        text: "Roof pitch (angle from horizontal) is a critical design decision in the Philippines, where both heavy rain and extreme wind must be managed simultaneously.",
      },
      {
        type: "list",
        items: [
          "Too flat (below 15°): water pools on the roof, causing leaks and accelerating material degradation. Flat roofs are unsuitable for bamboo buildings",
          "Moderate pitch (20–25°): acceptable for sheltered areas with low wind exposure. Sheds rain adequately but may experience uplift in typhoons",
          "Optimal pitch (30–35°): the recommended range for most Philippine locations. Steep enough for rapid rain shedding, but the angle minimizes net wind uplift (the suction force on the leeward slope partially offsets the pressure on the windward slope)",
          "Too steep (above 40°): increases wind loading on the windward slope — the roof acts like a sail. Also increases material costs and construction difficulty",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Eave Overhang",
      },
      {
        type: "paragraph",
        text: "Generous eave overhangs protect wall surfaces from rain and reduce solar heat gain through the walls. In the Philippines' heavy monsoon rains, adequate overhang prevents constant wall wetting that can degrade even lime-rendered ricecrete over time.",
      },
      {
        type: "list",
        items: [
          "Minimum overhang: 600 mm — acceptable for single-storey buildings with good wall render",
          "Recommended overhang: 900 mm — provides excellent rain protection for most wall types",
          "Maximum practical overhang: 1200 mm — beyond this, the overhang becomes structurally difficult without additional support (brackets or outriggers)",
          "Add fascia boards along the eave edge to prevent wind from entering under the roof sheeting",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Tie-Down Connections for Wind Uplift",
      },
      {
        type: "paragraph",
        text: "In a typhoon, the wind creates suction (negative pressure) on the roof that tries to lift it off the building. Every connection in the roof-to-foundation chain must resist this uplift force. A single missing tie-down link can allow the entire roof to peel away.",
      },
      {
        type: "step",
        text: "Roof covering to purlins: use J-bolts or twisted wire ties at every purlin, not just screws. Screws alone can pull out of bamboo under sustained uplift.",
      },
      {
        type: "step",
        text: "Purlins to rafters: lash or bolt purlins to rafters. At minimum, use wire ties at every crossing point.",
      },
      {
        type: "step",
        text: "Rafters to wall plate (beam): fish-mouth cut plus a through-bolt or metal strap. The rafter must not be able to lift off the beam under any load condition.",
      },
      {
        type: "step",
        text: "Beams to posts: through-bolt connections (mortar-filled internodes). This is the most critical uplift connection — if the beam lifts off the post, the entire roof goes.",
      },
      {
        type: "step",
        text: "Posts to foundations: anchor bolts or steel pipe sleeves cast into the concrete plinth. Gravity alone is not sufficient in typhoon zones — positive mechanical connection is always required.",
      },
      {
        type: "warning",
        text: "Roof blow-off is the most common typhoon damage mode for lightweight buildings. Check every connection in the tie-down chain before the building is occupied. If you can lift or wiggle any connection by hand, it is not adequate for typhoon loading.",
      },
      {
        type: "heading",
        level: 2,
        text: "Roof Covering Options",
      },
      {
        type: "list",
        items: [
          "Corrugated galvanized iron (CGI): the standard in the Philippines — affordable, durable, easy to install. Fix to purlins with self-drilling screws and neoprene washers at every purlin",
          "Nipa palm thatch: traditional, beautiful, excellent insulation, but requires replacement every 3–5 years. Best for covered outdoor areas (pavilions, rest houses)",
          "Corrugated polycarbonate: translucent panels for natural daylighting areas — use sparingly as they transmit solar heat",
          "Clay or concrete tiles: heavy and expensive for bamboo structures — not recommended unless the frame is specifically engineered for the additional weight",
        ],
      },
      {
        type: "tip",
        text: "CGI roofing with proper tie-downs and a 30–35° pitch is the best all-around choice for bamboo buildings in the Philippines. It handles typhoons, heavy rain, and tropical sun while being the most cost-effective option. Save nipa thatch for decorative or semi-outdoor applications.",
      },
    ],
  },
  {
    id: "b-lesson-5",
    title: "Building a Bamboo Post-and-Beam Frame",
    duration: "20 min",
    content: [
      {
        type: "overview",
        items: [
          "Follow the six-phase construction sequence from site prep to roof",
          "Build concrete pad foundations with steel pin anchors",
          "Erect posts, install beams, and bolt permanent bracing",
          "Frame the roof with rafters, purlins, and CGI covering",
          "Apply quality checkpoints at each construction phase",
        ],
      },
      {
        type: "paragraph",
        text: "This lesson is a complete construction walkthrough — from clearing the site to installing the roof frame. It ties together all the structural concepts, joinery techniques, and load path principles from this module into a practical, step-by-step sequence for building a bamboo post-and-beam frame.",
      },
      {
        type: "heading",
        level: 2,
        text: "Phase 1: Site Preparation",
      },
      {
        type: "step",
        text: "Clear and level the building footprint. Remove vegetation, topsoil, and any organic material within the building area plus 1 m beyond the building perimeter. Mark the building corners using string lines and batter boards.",
      },
      {
        type: "step",
        text: "Verify squareness by measuring both diagonals — they must be equal (within 10 mm) for a rectangular building. Adjust corner stakes until diagonals match.",
      },
      {
        type: "step",
        text: "Excavate foundation pits at each post location. Depth depends on your foundation type (see Module 5), but typically 400–600 mm below finished grade for pad footings.",
      },
      {
        type: "heading",
        level: 2,
        text: "Phase 2: Foundation Construction",
      },
      {
        type: "step",
        text: "Pour concrete pad footings at each post location. Standard size: 400 × 400 × 200 mm. Add a vertical steel pin (12 mm rebar, 300 mm long) or a steel pipe sleeve into the wet concrete, centered at each post position. Cure for at least 7 days before loading.",
      },
      {
        type: "step",
        text: "Build the concrete plinth (raised pier) above each footing: 200 × 200 mm, rising at least 200 mm above finished ground level. The plinth keeps the bamboo post safely above ground moisture. Ensure the steel pin or pipe sleeve extends above the plinth top.",
      },
      {
        type: "tip",
        text: "Cast all foundations and plinths at the same time for consistent curing. Use a rotary laser level or a long spirit level with a straight edge to ensure all plinth tops are at exactly the same elevation — this is critical for level beams.",
      },
      {
        type: "heading",
        level: 2,
        text: "Phase 3: Post Erection",
      },
      {
        type: "step",
        text: "Prepare bamboo posts: fill the base internode with sand-cement mortar (3:1) and drill a hole matching the foundation pin. Let mortar cure 3 days.",
      },
      {
        type: "step",
        text: "Stand each post upright on its plinth, sliding it over the steel foundation pin. Check plumb in two perpendicular directions with a spirit level. Install temporary diagonal braces (bamboo or timber) nailed to stakes in the ground to hold each post plumb until beams are installed.",
      },
      {
        type: "step",
        text: "Erect all posts before installing any beams. Verify that all post tops are at the correct height — trim if necessary (measure from the plinth top to ensure consistent beam height across the building).",
      },
      {
        type: "heading",
        level: 2,
        text: "Phase 4: Beam Installation",
      },
      {
        type: "step",
        text: "Cut fish-mouth joints at each beam end to match the post diameters. Lift beams into position — this typically requires 2–3 people for a 4–6 m beam. Rest the beam on the post tops with the fish-mouth seated firmly.",
      },
      {
        type: "step",
        text: "Drill and install through-bolts at every beam-to-post connection (minimum two bolts per joint). Ensure the post internodes at the connection zone are mortar-filled before drilling.",
      },
      {
        type: "step",
        text: "Install all perimeter beams (wall plates) first, then interior beams if any. Check that all beams are level and parallel. Adjust by shimming at the fish-mouth joint if needed.",
      },
      {
        type: "heading",
        level: 2,
        text: "Phase 5: Permanent Bracing",
      },
      {
        type: "step",
        text: "With all beams securely bolted, install permanent diagonal bracing. Place at least one diagonal brace in each exterior wall bay at approximately 45°. Cross-brace corner bays for maximum lateral resistance.",
      },
      {
        type: "step",
        text: "Bolt braces at each end using through-bolts (mortar-filled internodes). Remove temporary braces only after permanent braces are installed and verified tight.",
      },
      {
        type: "heading",
        level: 2,
        text: "Phase 6: Roof Framing",
      },
      {
        type: "step",
        text: "Install the ridge beam on temporary supports (props from the ground or temporary posts). The ridge beam should be the largest-diameter member in the roof.",
      },
      {
        type: "step",
        text: "Install rafters at 600–900 mm centres. Cut fish-mouth joints where rafters meet the ridge beam and the wall plate. Bolt or lash every rafter at both connections.",
      },
      {
        type: "step",
        text: "Install purlins horizontally across the rafters at the spacing required by your roof covering (typically 600–900 mm for CGI). Lash or wire-tie at every rafter crossing.",
      },
      {
        type: "step",
        text: "Install roof covering (CGI sheets) starting from the eave edge and working upward. Overlap sheets by one corrugation sideways and 150 mm vertically. Fix with self-drilling screws and neoprene washers at every purlin.",
      },
      {
        type: "heading",
        level: 2,
        text: "Quality Checkpoints",
      },
      {
        type: "list",
        items: [
          "After foundations: all plinths level, steel pins plumb and centered, concrete fully cured (7+ days)",
          "After posts: all posts plumb (within 5 mm per meter), post tops at correct height, temporary braces firm",
          "After beams: all connections bolted (minimum 2 bolts each), beams level and parallel, no visible gaps at fish-mouth joints",
          "After bracing: at least one diagonal per exterior wall bay, all brace connections bolted, no movement when frame is pushed laterally by hand",
          "After roof: all rafters bolted at ridge and wall plate, purlins tied at every rafter, CGI fixed at every purlin, no loose sheets",
        ],
      },
      {
        type: "warning",
        text: "Never allow workers to climb on the frame until beams and bracing are fully installed and bolted. An unbolted post-and-beam frame can collapse sideways under the weight of a single person at height. Safety first — complete the lateral bracing before any elevated work.",
      },
    ],
  },
  {
    id: "b-lesson-6",
    title: "Module Project: Plan a Bamboo Pavilion Build",
    duration: "30 min",
    content: [
      {
        type: "overview",
        items: [
          "Develop a complete material list with species, sizes, and quantities",
          "Create a week-by-week construction schedule with milestones",
          "Prepare tool, equipment, and labor plans for a 4×6 m pavilion",
          "Estimate total project cost in Philippine pesos",
        ],
      },
      {
        type: "paragraph",
        text: "In this project, you will plan the complete construction of a 4 × 6 m bamboo pavilion — an open-sided roof structure supported by bamboo posts and beams. This is the most common first building project for bamboo builders and the ideal structure to practice your skills before tackling an enclosed building. By the end, you will have a material list, construction schedule, tool checklist, labor plan, and cost estimate ready for building day.",
      },
      {
        type: "heading",
        level: 2,
        text: "Pavilion Specifications",
      },
      {
        type: "list",
        items: [
          "Footprint: 4 m × 6 m (8 posts — 4 corner posts and 4 intermediate posts at the midpoints of the long walls)",
          "Roof type: hip roof at 30° pitch (recommended for typhoon zones)",
          "Height to beam: 2.7 m (comfortable headroom for a Filipino pavilion)",
          "Roof covering: corrugated galvanized iron (CGI)",
          "Foundation: individual concrete pad footings with raised plinths",
          "No walls — open on all sides (wall infill is a separate project)",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Material List",
      },
      {
        type: "list",
        items: [
          "Posts: 8 × Dendrocalamus asper or Bambusa blumeana, 120+ mm diameter, 3.5 m length, treated",
          "Main beams (long sides): 2 × 100+ mm diameter, 6.5 m length (allows 250 mm overhang at each end)",
          "End beams: 2 × 100+ mm diameter, 4.5 m length",
          "Ridge beam: 1 × 120+ mm diameter, 4 m length",
          "Hip rafters: 4 × 80 mm diameter, 3.5 m length",
          "Common and jack rafters: 12–16 × 60–80 mm diameter, varying lengths (calculate from roof geometry)",
          "Purlins: 12–15 × 50–60 mm diameter, 4.5 m length",
          "Diagonal braces: 8 × 50–60 mm diameter, 4 m length (cross-brace all four corner bays)",
          "CGI roofing sheets: approximately 20 sheets (calculate exact quantity from roof area)",
          "Through-bolts (10 mm): 80 pcs with washers and nuts",
          "Concrete: approximately 1.5 m³ for 8 pad footings and plinths",
          "Sand-cement mortar for internode fills: 2 bags cement, 4 bags sand",
          "Binding wire and nylon rope for lashing: 5 kg each",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Construction Schedule",
      },
      {
        type: "list",
        items: [
          "Week 1: Excavate and pour foundations. Install steel pins. Begin curing.",
          "Week 2: Foundations cure (continue bamboo preparation — cutting fish-mouths, mortar-filling internodes for bolt connections).",
          "Week 3: Erect posts, install temporary bracing. Install beams and permanent bracing.",
          "Week 4: Install ridge beam, rafters, purlins. Fix CGI roofing. Final inspection.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Tool and Equipment Checklist",
      },
      {
        type: "list",
        items: [
          "Angle grinder with flap disc (for fish-mouth cutting)",
          "Power drill with HSS bits (10 mm, 12 mm for bolt holes)",
          "Spirit level (1200 mm) and plumb bob",
          "Tape measure (8 m minimum), string line, and marking pen",
          "Spanner set for bolt tightening",
          "Machete and wood chisel for bamboo trimming",
          "Concrete mixing tools: wheelbarrow, shovel, hoe, buckets",
          "Scaffolding or two sturdy A-frame ladders for elevated work",
          "PPE: hard hats, gloves, safety glasses for all workers",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Labor Plan",
      },
      {
        type: "list",
        items: [
          "Minimum crew: 3 workers (1 skilled bamboo builder + 2 helpers)",
          "Ideal crew: 5 workers (speeds up post erection and beam lifting)",
          "Skills needed: basic concrete work, bamboo cutting and joinery, working at height",
          "Safety briefing required before work begins each day — cover fall prevention, tool safety, and lifting protocol",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Cost Estimate",
      },
      {
        type: "paragraph",
        text: "Estimate costs in Philippine pesos using local pricing from your Module 1 sourcing plan. The following are rough guidelines based on 2025 Philippine market prices:",
      },
      {
        type: "list",
        items: [
          "Bamboo (all members, treated): ₱8,000–₱15,000",
          "Concrete and rebar (foundations): ₱5,000–₱8,000",
          "CGI roofing sheets and fasteners: ₱6,000–₱10,000",
          "Hardware (bolts, washers, wire, rope): ₱2,000–₱3,000",
          "Tools (if purchasing new): ₱5,000–₱10,000",
          "Labor (if hiring, 4 weeks × 3 workers): ₱25,000–₱40,000",
          "Total estimated range: ₱51,000–₱86,000 (materials + labor)",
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
          "Complete material list with quantities, species, sizes, and local sourcing plan",
          "Week-by-week construction schedule with milestones",
          "Tool and equipment checklist",
          "Labor plan with crew size and skills",
          "Safety plan covering working at height, tool use, and concrete work",
          "Cost estimate in Philippine pesos (itemized by category)",
        ],
      },
      {
        type: "tip",
        text: "This pavilion plan is your builder's portfolio piece. A well-documented plan demonstrates to clients that you can organize and deliver a bamboo construction project professionally. Save it as a template you can adapt for future projects.",
      },
    ],
  },
]

export const buildingModule2Lessons: Lesson[] = [
  ...existingLessons,
  ...placeholderLessons,
]
