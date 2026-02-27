import type { Lesson } from "@/types/course"

// Course B Module 3: Ricecrete & Ecocrete (Building Focus)
// Sources: adapted from M1-L4 and M3-L1 with SketchUp/digital design content removed

const existingLessons: Lesson[] = [
  {
    id: "b-lesson-1",
    title: "Introduction to Ricecrete and Limecrete",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Understand what ricecrete and limecrete are and how they relate to hempcrete",
          "Compare cast-in-place ricecrete walls to compressed eco-blocks",
          "Learn the seven-step cast-in-place construction process",
          "Evaluate ricecrete advantages vs. traditional CHB construction",
        ],
      },
      {
        type: "paragraph",
        text: "BioBuilds works with rice husk — the papery outer shell of rice grains removed during milling. The Philippines produces over 19 million metric tons of rice per year, generating enormous volumes of husk that is often burned in open fields. Ricecrete turns this waste stream into a building material.",
      },
      {
        type: "paragraph",
        text: "Ricecrete is closely related to hempcrete — both are natural aggregate (rice husk or hemp hurd) mixed with a lime binder. The construction technique is identical. The video below shows hempcrete being made and used; everywhere you see hemp hurd, picture rice husks.",
      },
      {
        type: "youtube",
        videoId: "yIldL6QRtLo",
        title: "Introduction to Natural Hempcrete Construction Methods — GreenHome Institute",
        caption:
          "Comprehensive hempcrete construction overview by GreenHome Institute — the same cast-in-place technique used for ricecrete. Everywhere you see hemp hurd, picture rice husks.",
      },
      {
        type: "heading",
        level: 2,
        text: "Two Forms: Blocks vs. Cast-in-Place",
      },
      {
        type: "paragraph",
        text: "Rice husk can be incorporated into construction in two fundamentally different ways, and understanding both is essential before you start building.",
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
        text: "Here, loose rice husks are mixed with a lime or cement binder and packed wet into temporary formwork (like concrete), then the formwork is removed once it sets. This is essentially the same technique as hempcrete construction — which uses hemp hurds instead of rice husks — and it's the primary construction method covered in this course.",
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
        text: "Remove formwork shortly after packing — if the ricecrete is mixed correctly it will hold in place on its own. Cure slowly for 4–6 weeks — protect from direct sun and rain. The wall must dry from inside out; never seal it.",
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
        text: "Planning Your Wall Build",
      },
      {
        type: "paragraph",
        text: "Before you start casting, you need to know your quantities. Calculate the total wall cavity volume (wall length × wall height × wall thickness), subtract openings and the space occupied by bamboo frame members, then apply the mix ratio to determine ingredient quantities.",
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
  },
  {
    id: "b-lesson-2",
    title: "Ricecrete as a Building System",
    duration: "20 min",
    content: [
      {
        type: "overview",
        items: [
          "Understand the science behind lime-aggregate binding and carbonation",
          "Identify all layers in a ricecrete wall section from stem wall to roof",
          "Learn the complete wall assembly: stem wall, DPC, frame, ricecrete, render",
          "Compare ricecrete thermal, moisture, and structural performance to CHB",
        ],
      },
      {
        type: "paragraph",
        text: "Cast-in-place ricecrete is directly analogous to hempcrete — a mixture of natural aggregate (rice husks instead of hemp hurd), lime binder, and water that is packed into temporary formwork to form walls. The process, tools, and structural logic are nearly identical. The video below shows hempcrete being built; everywhere you see hemp hurd, picture rice husks.",
      },
      {
        type: "youtube",
        videoId: "fYnHnrw20WY",
        title: "Hempcrete After Rain and Hail — Sergiy Kovalenkov, Hemp Building Workshop Lithuania 2024",
        caption:
          "Hempcrete holding up after rain and hail — demonstrating the durability and weather resistance of lime-aggregate walls. Ricecrete behaves the same way thanks to its vapor-permeable, lime-bound structure.",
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
        type: "heading",
        level: 3,
        text: "The Carbon Story",
      },
      {
        type: "paragraph",
        text: "As the GreenHome Institute video explains, lime-based natural wall systems are carbon-negative across their lifecycle. The lime binder reabsorbs CO₂ from the atmosphere as it cures (a process called carbonation), and the rice husks themselves are sequestered plant carbon. A typical ricecrete wall stores more CO₂ than was emitted producing and transporting its materials — the opposite of concrete or fired brick.",
      },
      {
        type: "list",
        items: [
          "Mix ratio (by volume): ~8 parts rice husks : 1 part lime binder : ~1.5 parts water",
          "Typical wall thickness: 200–300 mm (8–12 inches)",
          "Compressive strength: 0.3–0.5 MPa — not structural, used with a bamboo or timber frame",
          "Thermal resistance: excellent — rice husks trap air, reducing heat transfer",
          "Fire resistance: lime is inherently non-combustible; the mineral matrix protects the organic aggregate",
          "Curing time: 4–6 weeks for full strength; carbonation continues for months",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Vapor Permeability — Why Breathable Walls Matter",
      },
      {
        type: "paragraph",
        text: "One of the most important properties highlighted in the video is vapor permeability — the wall's ability to allow moisture to pass through it in vapor form. Unlike concrete or plastic-wrapped stud walls, ricecrete walls 'breathe'. Moisture from inside the building migrates outward through the wall, and damp air from outside can dry inward, without ever condensing inside the wall. This is critical in the Philippines' tropical humidity.",
      },
      {
        type: "paragraph",
        text: "This breathability means you must never seal a ricecrete wall with impermeable coatings like cement render, acrylic paint, or vinyl wallpaper. The finish coat must be lime-based (lime render, lime wash) or another vapor-open system. Trapping moisture inside the wall will cause mold, rot, and structural failure.",
      },
      {
        type: "heading",
        level: 2,
        text: "Where Ricecrete Fits in the Building System",
      },
      {
        type: "paragraph",
        text: "Ricecrete is an infill wall material — it does not carry structural loads. The building's frame (bamboo posts and beams in our system) carries the roof and floor loads. Ricecrete fills the wall cavities between structural members, providing insulation, thermal mass, fire protection, acoustic dampening, and finished wall surfaces.",
      },
      {
        type: "heading",
        level: 3,
        text: "Foundation and Base Course",
      },
      {
        type: "paragraph",
        text: "As the video emphasizes, you must keep ricecrete off the ground. The base of a ricecrete wall sits on a stem wall or foundation toe-up — typically 150–200 mm of concrete or stone masonry above finished ground level. This prevents ground moisture from wicking up into the ricecrete by capillary action. A waterproof membrane or DPC (damp-proof course) layer between the foundation and the ricecrete is essential.",
      },
      {
        type: "tip",
        text: "Think of bamboo as the skeleton and ricecrete as the skin. The bamboo frame stands alone structurally; ricecrete is packed around it to form walls. But the skin must be kept dry at its feet — a stem wall and DPC are non-negotiable.",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m3/wall-cross-section.svg",
        alt: "Annotated vertical cross-section of a ricecrete wall showing layers from bottom to top: concrete stem wall, DPC membrane, bamboo frame post, ricecrete infill packed around the frame, and lime render finish coat on both sides",
        caption: "Ricecrete wall cross-section — stem wall and DPC keep moisture out; lime render protects the surface",
      },
      {
        type: "heading",
        level: 2,
        text: "The Mix and Tamping Technique",
      },
      {
        type: "paragraph",
        text: "Getting the mix right is the most important hands-on skill. The video demonstrates the 'drop test' — grab a handful of mix, squeeze it firmly, and open your hand. The mix should hold its shape and not crumble apart, but your hand shouldn't be wet. If it crumbles, add a little more water. If it's wet or sloppy, add more aggregate. The correct consistency looks like damp gravel, not wet concrete.",
      },
      {
        type: "paragraph",
        text: "Tamping is equally critical. You pack the mix into the formwork in 100–150 mm layers, pressing firmly with a flat tamper. The goal is to consolidate the mix without crushing the rice husks — you want each husk intact, trapping air inside it. Over-tamping destroys the insulation value. Under-tamping leaves voids that weaken the wall. Firm, even pressure — not aggressive pounding.",
      },
      {
        type: "heading",
        level: 2,
        text: "Tools and Equipment",
      },
      {
        type: "list",
        items: [
          "Mixing: a mortar mixer, cement mixer, or large trough for hand mixing — mix in small batches to maintain consistency",
          "Tamping: flat wooden tampers (200 × 100 mm face, 600 mm handle) — one per person",
          "Formwork: reusable plywood panels, braces, and tie rods (see Lesson 3)",
          "Measuring: buckets for consistent volume-based batching — do not mix by weight",
          "Moisture testing: a simple squeeze test on every batch before placing",
          "PPE: gloves (lime is caustic when wet), eye protection, dust masks during mixing",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Acoustic Properties",
      },
      {
        type: "paragraph",
        text: "The video notes that hempcrete and similar lime-aggregate walls provide excellent sound insulation — significantly better than hollow concrete block of comparable thickness. The porous, fibrous aggregate structure dampens sound transmission across a wide frequency range. A 250 mm ricecrete wall will noticeably reduce external noise, making it well-suited for residential comfort in the Philippines' often noisy environment.",
      },
      {
        type: "heading",
        level: 2,
        text: "Pest and Mold Resistance",
      },
      {
        type: "paragraph",
        text: "The high pH of the lime binder (alkaline environment, pH ~12 during curing) makes ricecrete inhospitable to mold, fungi, and insects. Termites cannot digest the lime-coated aggregate. Rice husks also contain high levels of silica, adding a further deterrent. This is a major advantage over timber-framed walls with synthetic insulation, where pests can nest in the insulation layer.",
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
          "Breathability: Ricecrete regulates indoor humidity naturally; CHB traps moisture and promotes mold",
          "Acoustics: Ricecrete significantly outperforms hollow block for sound insulation",
          "Longevity: Lime-based walls get stronger with age (continued carbonation); CHB degrades from inside out",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Drying and Curing Science",
      },
      {
        type: "paragraph",
        text: "After the formwork is stripped, the wall must dry evenly — this is the most patient part of the process. The video explains that hempcrete walls can take 6–12 weeks to fully dry in temperate climates. In the Philippines' tropical heat and humidity, drying is faster but still cannot be rushed. The wall must dry from the inside out: moisture migrates from the core to the exterior surface and evaporates.",
      },
      {
        type: "paragraph",
        text: "During curing, the lime binder undergoes carbonation — Ca(OH)₂ reacts with atmospheric CO₂ to form CaCO₃ (calcium carbonate), the same mineral as limestone. This is what gives the wall its strength. Rushed drying, sealing, or painting stops this reaction and leaves you with a weaker wall.",
      },
      {
        type: "list",
        items: [
          "0–48 hours: keep formwork on, protect from rain and direct sun",
          "48 hours – 2 weeks: strip formwork, allow air circulation, shade from direct sun",
          "2–6 weeks: wall hardens progressively, monitor moisture levels, check for even drying",
          "6+ weeks: apply lime render once the wall is dry to touch and no cool spots remain",
          "Never: apply cement render, acrylic paint, or any impermeable coating",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Finishing: Lime Render",
      },
      {
        type: "paragraph",
        text: "The final finish on a ricecrete wall must be vapor-open — lime render (a mix of lime putty, sand, and water) is the standard. The video shows the rendering process: a 10–15 mm lime render coat is applied in two layers (scratch coat, then finish coat). Lime render bonds chemically with the lime in the wall, creating a monolithic system that breathes, flexes slightly, and is self-healing — small cracks close themselves as lime re-carbonates.",
      },
      {
        type: "warning",
        text: "Ricecrete is not waterproof on its own. Exterior surfaces must be protected with a lime render or natural plaster, and foundations must include a stem wall and moisture barrier to prevent wicking. Never use cement render — it traps moisture and will destroy the wall.",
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
    ],
  },
]

const placeholderLessons: Lesson[] = [
  {
    id: "b-lesson-3",
    title: "Ricecrete Mix Design and Testing",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Source and assess rice husk quality from local mills",
          "Follow the standard 4:1:1 mix ratio (husks:lime:water) and adjust for conditions",
          "Perform the squeeze test to verify correct moisture content",
          "Cast and test quality control cubes at 7, 14, and 28 days",
        ],
      },
      {
        type: "paragraph",
        text: "Getting the mix right is the most critical hands-on skill in ricecrete construction. As the GreenHome Institute hempcrete video demonstrates, the same principles apply: the right aggregate-to-binder ratio, the right water content, and consistent batch-to-batch quality determine whether your wall will be strong, insulating, and durable — or weak and crumbly.",
      },
      {
        type: "heading",
        level: 2,
        text: "Rice Husk Quality and Sourcing",
      },
      {
        type: "paragraph",
        text: "Not all rice husks are equal. Fresh husks from a local mill are ideal — they should be dry, clean, and free of grain fragments. Aged husks that have been sitting in the rain will have started to decompose and will produce weaker walls. Avoid husks that have been burned or partially carbonized (rice husk ash is a different product with different uses).",
      },
      {
        type: "list",
        items: [
          "Source: local rice mills — negotiate bulk pricing, husks are often free or very cheap",
          "Freshness: use husks milled within the past 3 months for best results",
          "Moisture: husks should be air-dry, not damp — store under cover off the ground",
          "Particle size: natural mill run is fine; do not grind or sieve",
          "Contaminants: reject husks mixed with soil, sand, or large quantities of broken grain",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Lime Types",
      },
      {
        type: "paragraph",
        text: "The binder choice matters. Hydrated lime (calcium hydroxide, Ca(OH)₂) is the standard for natural building because it cures by carbonation — absorbing CO₂ from the air — making the wall carbon-negative. Hydraulic lime (NHL) contains silica compounds that allow it to set in the presence of water, giving faster initial strength but at higher cost and carbon footprint.",
      },
      {
        type: "list",
        items: [
          "Hydrated lime (Ca(OH)₂): slow cure (4–6 weeks), carbon-negative, cheapest, most breathable",
          "Natural hydraulic lime (NHL 2 or NHL 3.5): faster set (days), still breathable, higher cost",
          "Portland cement: NOT recommended — too rigid, cracks, traps moisture, destroys breathability",
          "Lime-cement blends: sometimes used for speed but reduce vapor permeability — use sparingly if at all",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "The Standard Mix Ratio",
      },
      {
        type: "paragraph",
        text: "The baseline ricecrete mix is 8 parts rice husks : 1 part hydrated lime : approximately 1.5 parts water (all by volume, measured with buckets). This ratio produces a wall with good insulation, adequate strength for infill, and proper moisture behavior.",
      },
      {
        type: "paragraph",
        text: "Adjustments depend on your conditions: in very humid environments (like the Philippines), you may reduce water slightly. If you need slightly higher early strength (for faster formwork stripping), you can substitute 10–20% of the lime with NHL, but never more.",
      },
      {
        type: "heading",
        level: 2,
        text: "The Squeeze Test",
      },
      {
        type: "paragraph",
        text: "The GreenHome Institute video shows this essential field test: grab a handful of mixed ricecrete and squeeze it firmly in your fist. When you open your hand, the mix should hold its shape as a solid clump — it should not crumble or fall apart. But your hand should not be wet or have a film of water on it. If it crumbles, add a little more water. If your hand is wet, add more aggregate. Do this test on every batch.",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m3/squeeze-test-comparison.svg",
        alt: "Three-panel diagram showing the ricecrete squeeze test: left panel shows a hand opening to reveal a crumbling mix labeled 'Too Dry — add water', center panel shows a solid clump with a dry hand labeled 'Correct — holds shape, hand is dry', right panel shows a wet hand with sloppy mix labeled 'Too Wet — add more husks'",
        caption: "The squeeze test — the single most important quality check for every batch of ricecrete mix",
      },
      {
        type: "heading",
        level: 2,
        text: "Test Cubes",
      },
      {
        type: "paragraph",
        text: "Before building any wall, make test cubes to verify your mix. Pour the mix into 100 mm cube molds (simple plywood boxes), tamp lightly, and cure them alongside your wall. Test at 7, 14, and 28 days by standing on them or applying weight. A proper mix will support a person's weight at 28 days. If cubes crumble at 14 days, adjust your ratio.",
      },
      {
        type: "tip",
        text: "Make at least 6 test cubes per mix design — test 2 at each interval (7, 14, 28 days). Label them clearly with the date and mix ratio. This is your quality record.",
      },
    ],
  },
  {
    id: "b-lesson-4",
    title: "Curing, Drying, and Finishing Ricecrete",
    duration: "12 min",
    content: [
      {
        type: "overview",
        items: [
          "Follow the full curing timeline from formwork stripping to render-ready",
          "Manage drying conditions to prevent surface cracking",
          "Apply lime render in two coats: scratch coat and finish coat",
          "Choose appropriate surface finishes for Philippine climate",
        ],
      },
      {
        type: "paragraph",
        text: "After casting, the wall enters the most patient phase of the build — curing and drying. As the GreenHome Institute hempcrete video explains, this phase cannot be rushed without compromising the wall's long-term strength and moisture behavior. The science is the same for ricecrete: lime carbonation requires time, air, and CO₂.",
      },
      {
        type: "heading",
        level: 2,
        text: "Curing Timeline",
      },
      {
        type: "list",
        items: [
          "0–48 hours: formwork stays on, protecting the wall from disturbance. Keep shaded from direct sun.",
          "48 hours: strip formwork carefully. The wall will be soft but hold its shape.",
          "48 hours – 2 weeks: allow full air circulation on all surfaces. Shade from direct sun to prevent the surface drying faster than the core. Do not cover with plastic.",
          "2–6 weeks: the wall hardens progressively as lime carbonates (Ca(OH)₂ + CO₂ → CaCO₃). Check for even drying — cool spots indicate trapped moisture.",
          "6+ weeks: once the wall is uniformly dry to touch and no cool spots remain, it is ready for lime render.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Drying Science: Inside Out",
      },
      {
        type: "paragraph",
        text: "A ricecrete wall dries from the outside surfaces inward. Moisture from the core migrates outward through the vapor-permeable matrix and evaporates from the surfaces. This is why you must never seal, paint, or render the wall before it is fully dry — you would trap moisture inside, stopping carbonation and creating conditions for mold.",
      },
      {
        type: "paragraph",
        text: "In the Philippines' tropical climate, drying is faster than in temperate regions (the video shows 6–12 weeks for UK hempcrete). Expect 4–6 weeks in warm, humid conditions with good air circulation. Use a simple touch test: press your palm flat against the wall surface for 10 seconds. If your hand comes away cool or damp, the wall is not ready.",
      },
      {
        type: "heading",
        level: 2,
        text: "Moisture Management During Curing",
      },
      {
        type: "list",
        items: [
          "Protect from rain — use temporary roof sheeting or tarps, but allow air circulation underneath",
          "Avoid direct sun on freshly stripped walls — rapid surface drying causes cracking and splits",
          "Ensure cross-ventilation through the building during curing — open window and door bucks",
          "In very humid conditions, a small fan can help air circulation but do not point it directly at the wall",
          "Monitor with a cheap moisture meter if available: target <5% moisture content before rendering",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Lime Render Application",
      },
      {
        type: "paragraph",
        text: "The video emphasizes that lime render is the only appropriate finish for hempcrete — and the same applies to ricecrete. Lime render (lime putty + sand + water) is vapor-open, bonds chemically with the lime in the wall, and is self-healing — tiny cracks close as exposed lime re-carbonates. Apply in two coats:",
      },
      {
        type: "step",
        text: "Scratch coat: a thin (5–8 mm) base coat of lime/sand at 1:3 ratio. Dampen the wall surface first. Key the scratch coat with a notched trowel or comb for the finish coat to grip.",
      },
      {
        type: "step",
        text: "Finish coat: a 5–8 mm top coat applied to the cured scratch coat (wait at least 3 days). Smooth with a sponge float for a natural texture, or trowel for a polished look.",
      },
      {
        type: "step",
        text: "Cure the render: mist lightly with water for 3 days to prevent surface cracking. Lime render cures by carbonation, just like the wall itself.",
      },
      {
        type: "heading",
        level: 2,
        text: "What NOT to Use",
      },
      {
        type: "warning",
        text: "Never apply cement render, acrylic paint, vinyl wallpaper, or any impermeable coating to ricecrete. These trap moisture inside the wall, preventing carbonation and causing mold, structural degradation, and eventually wall failure. The wall must breathe — this is non-negotiable.",
      },
      {
        type: "heading",
        level: 2,
        text: "Post-Render Options",
      },
      {
        type: "list",
        items: [
          "Lime wash: a thin lime-water paint that adds weather protection while remaining fully breathable — the traditional finish",
          "Silicate mineral paint: a modern, breathable option with color variety",
          "Natural earth pigments: mix into the lime render or wash for integral color",
          "Leave it natural: lime render weathers attractively and can be left uncoated in sheltered areas",
        ],
      },
    ],
  },
  {
    id: "b-lesson-5",
    title: "Ricecrete Performance and Testing",
    duration: "12 min",
    content: [
      {
        type: "overview",
        items: [
          "Evaluate ricecrete thermal insulation compared to concrete block",
          "Understand moisture buffering and its benefits in tropical climates",
          "Assess fire resistance, acoustic performance, and structural capacity",
          "Compare ricecrete to CHB across cost, comfort, and sustainability metrics",
        ],
      },
      {
        type: "paragraph",
        text: "Understanding how ricecrete performs in real buildings helps you build with confidence and explain the benefits to clients. The GreenHome Institute video covers key performance metrics for hempcrete — thermal, moisture, fire, and acoustic — all of which transfer directly to ricecrete.",
      },
      {
        type: "heading",
        level: 2,
        text: "Thermal Performance",
      },
      {
        type: "paragraph",
        text: "Ricecrete provides excellent thermal insulation. A 250 mm wall has an R-value of approximately R-10 to R-12 (imperial), compared to R-1 for equivalent concrete block. But the real advantage is thermal mass combined with insulation: ricecrete absorbs heat during the day and releases it at night, naturally moderating indoor temperatures. In the Philippines, this means noticeably cooler interiors during the day without air conditioning.",
      },
      {
        type: "heading",
        level: 2,
        text: "Moisture and Humidity Regulation",
      },
      {
        type: "paragraph",
        text: "The video explains that hempcrete walls act as a 'humidity buffer' — they absorb excess moisture from indoor air when humidity is high and release it when humidity drops. Ricecrete behaves identically. In the Philippines' high-humidity climate, this is a major comfort and health advantage over sealed concrete buildings where mold thrives because moisture has nowhere to go.",
      },
      {
        type: "heading",
        level: 2,
        text: "Fire Resistance",
      },
      {
        type: "paragraph",
        text: "Ricecrete is highly fire-resistant. The lime binder is non-combustible (it's essentially rock), and it encases the organic rice husks in a mineral matrix. Under direct flame, the surface chars but the wall does not sustain combustion — remove the flame and it stops burning. Lime-rendered ricecrete walls have passed fire resistance tests comparable to masonry walls.",
      },
      {
        type: "heading",
        level: 2,
        text: "Acoustic Insulation",
      },
      {
        type: "paragraph",
        text: "The porous, fibrous structure of ricecrete provides excellent sound dampening. A 250 mm ricecrete wall significantly outperforms hollow concrete block for sound transmission loss (STC/Rw ratings). This makes it well-suited for residential buildings in noisy environments — a common situation in Philippine neighborhoods.",
      },
      {
        type: "heading",
        level: 2,
        text: "Pest and Mold Resistance",
      },
      {
        type: "paragraph",
        text: "The high pH of the lime binder (~12 during curing) creates an alkaline environment hostile to mold, fungi, and insects. Termites — a constant threat in the Philippines — cannot digest the lime-bound aggregate. The silica content of rice husks adds an additional deterrent. Unlike timber-framed walls with synthetic insulation, there is no cavity for pests to nest in.",
      },
      {
        type: "heading",
        level: 2,
        text: "Long-Term Durability",
      },
      {
        type: "paragraph",
        text: "Lime-based walls get stronger with age — carbonation continues for years, slowly converting remaining Ca(OH)₂ to CaCO₃ (limestone). Well-maintained hempcrete and limecrete buildings in Europe are expected to last 100+ years. Ricecrete, with proper foundation, render, and roof protection, should achieve similar longevity.",
      },
      {
        type: "tip",
        text: "The three enemies of ricecrete longevity are: rising damp (prevent with a good stem wall and DPC), trapped moisture (use only lime render, never cement or acrylic coatings), and exposure (maintain the lime render and ensure a good roof overhang).",
      },
    ],
  },
  {
    id: "b-lesson-6",
    title: "Module Project: Plan a Ricecrete Wall",
    duration: "30 min",
    content: [
      {
        type: "overview",
        items: [
          "Calculate ricecrete volume and material quantities for a single wall bay",
          "Create a material shopping list with local sourcing plan",
          "Develop a day-by-day casting and curing schedule",
          "Prepare a quality checklist for on-site wall construction",
        ],
      },
      {
        type: "paragraph",
        text: "In this project you will plan a complete ricecrete wall build for a single wall bay — roughly 3 m long × 2.7 m high × 250 mm thick. By the end, you will have a material shopping list, a supplier plan, a day-by-day casting schedule, and a quality checklist you can take straight to the job site. This is the kind of preparation that separates a smooth build from a chaotic one.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 1: Define Your Wall",
      },
      {
        type: "paragraph",
        text: "Start with the dimensions of one wall bay between two bamboo posts. For this project, assume a bay width of 3 m, a floor-to-beam height of 2.7 m, and a wall thickness of 250 mm. Subtract any door or window openings — for simplicity, assume one window opening of 1.0 m × 1.0 m.",
      },
      {
        type: "list",
        items: [
          "Gross wall volume: 3.0 m × 2.7 m × 0.25 m = 2.025 m³",
          "Subtract window opening: 1.0 m × 1.0 m × 0.25 m = 0.25 m³",
          "Subtract bamboo frame members (estimated): ~0.05 m³",
          "Net ricecrete volume required: approximately 1.73 m³",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 2: Calculate Material Quantities",
      },
      {
        type: "paragraph",
        text: "Using the standard mix ratio of 8 parts rice husks : 1 part hydrated lime : 1.5 parts water (by volume), calculate quantities for 1.73 m³ of finished wall. Add 10% wastage allowance.",
      },
      {
        type: "list",
        items: [
          "Rice husks: approximately 38 bags (50-liter sacks) — ~1,900 liters total",
          "Hydrated lime: approximately 5 bags (25 kg bags) — ~240 liters total",
          "Water: approximately 360 liters (adjust on site with the squeeze test)",
          "Wastage allowance (10%): add 4 extra bags husks, 1 extra bag lime",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 3: Source Your Materials",
      },
      {
        type: "paragraph",
        text: "Identify at least two suppliers for each key material in your area. For rice husks, visit local rice mills directly — husks are often free or very cheap (₱5–₱20 per sack). For hydrated lime, check hardware stores and construction supply shops. Record supplier names, contact info, prices, and delivery options.",
      },
      {
        type: "tip",
        text: "Call rice mills during milling season (harvest months) when husks are most abundant. Arrange storage early — you need a dry, covered area to keep husks off the ground and out of the rain.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 4: Plan Your Formwork",
      },
      {
        type: "list",
        items: [
          "Number of formwork panels needed: 4 panels (2 per side, each 1.5 m wide × 300 mm lift height)",
          "Panel material: 12 mm marine plywood with 50×50 mm timber stiffeners",
          "Tie rods: 6 mm threaded rod, spaced at 600 mm centres — 5 per panel pair",
          "Release agent: cooking oil or commercial form release — apply before every pour",
          "Reuse plan: panels can be stripped and reset for each lift — expect 9 lifts total for 2.7 m wall height",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 5: Create a Casting Schedule",
      },
      {
        type: "step",
        text: "Day 1 AM: Set formwork for Lift 1 (ground level to 300 mm). Mix 3–4 batches of ricecrete. Pack and tamp firmly in 100 mm layers.",
      },
      {
        type: "step",
        text: "Day 1 PM: Strip Lift 1 formwork (if mix holds shape). Reset formwork for Lift 2 (300–600 mm). Mix and pack Lift 2.",
      },
      {
        type: "step",
        text: "Days 2–5: Continue at 2 lifts per day. By end of Day 5, you should reach approximately 2.7 m (9 lifts).",
      },
      {
        type: "step",
        text: "Days 6–42: Curing period. Protect from rain and direct sun. Allow full air circulation. Do not render or paint.",
      },
      {
        type: "step",
        text: "Week 7: Apply two-coat lime render once wall is uniformly dry.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 6: Quality Checkpoint Checklist",
      },
      {
        type: "list",
        items: [
          "☐ Squeeze test passed on every batch before placing",
          "☐ Each lift tamped evenly — no voids visible after stripping",
          "☐ Wall plumb checked with spirit level after every second lift",
          "☐ Window buck/frame level and square before casting around it",
          "☐ No rain contact on uncured lifts — tarps in place",
          "☐ Moisture meter reads <5% before rendering (or palm test shows no cool spots)",
          "☐ Lime render applied in two coats with scratch coat keyed",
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
          "Completed material quantity table with supplier names and costs",
          "Formwork panel inventory and reuse schedule",
          "Day-by-day casting schedule for the full wall height",
          "Quality checkpoint checklist (printed for site use)",
          "Estimated total cost in Philippine pesos (materials only)",
        ],
      },
      {
        type: "tip",
        text: "Keep this plan as a template — you can scale it to any wall bay by adjusting dimensions in Step 1 and recalculating. A well-prepared wall plan saves hours of confusion on site.",
      },
    ],
  },
]

export const buildingModule3Lessons: Lesson[] = [
  ...existingLessons,
  ...placeholderLessons,
]
