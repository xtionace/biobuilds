import type { Lesson } from "@/types/course"
import { module1Lessons } from "../module-1"

// Course A Module 1: Bamboo as a Building Material
// Sources: M1-L2 (Understanding Bamboo), M1-L3 (Design Principles) + placeholder lessons

const existingLessons: Lesson[] = [
  { ...module1Lessons[1], id: "b-lesson-1" }, // Understanding Bamboo as a Building Material
  { ...module1Lessons[2], id: "b-lesson-2" }, // Key Design Principles for Bamboo Structures
]

const placeholderLessons: Lesson[] = [
  {
    id: "b-lesson-3",
    title: "Bamboo Species Selection for Builders",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Identify the four main structural bamboo species in the Philippines",
          "Compare wall thickness, diameter, and load capacity across species",
          "Match each species to the right construction application",
          "Apply field identification techniques to verify species",
          "Understand cost and availability in the Philippine market",
        ],
      },
      {
        type: "paragraph",
        text: "Choosing the right bamboo species is the first decision that determines how strong, durable, and workable your structure will be. The Philippines is home to dozens of bamboo species, but only a handful are suitable for structural construction. In this lesson you will learn to identify the key species, understand their properties, and match each species to the right application in your building project.",
      },
      {
        type: "heading",
        level: 2,
        text: "Bambusa blumeana — Kawayan Tinik",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m1/bamboo-species-comparison.svg",
        alt: "Side-by-side comparison of four Philippine bamboo species showing relative culm diameter, wall thickness, and typical height: Kawayan Tinik, Giant Bamboo, Guadua, and Kawayan Kiling",
        caption: "Philippine structural bamboo species compared — diameter and wall thickness determine load capacity",
      },
      {
        type: "paragraph",
        text: "Kawayan Tinik is the most widely available structural bamboo in the Philippines. It grows prolifically across Luzon, Visayas, and Mindanao, forming dense thorny clumps along rivers, roads, and farm boundaries. Its thick walls, moderate diameter (80–120 mm), and excellent strength-to-weight ratio make it the workhorse species for post-and-beam construction.",
      },
      {
        type: "list",
        items: [
          "Wall thickness: 10–15 mm — excellent for structural posts and beams",
          "Culm length: 15–20 m with usable straight sections of 6–10 m",
          "Strength: comparable to structural softwood timber when properly treated",
          "Availability: abundant and inexpensive throughout the Philippines (₱30–₱80 per culm)",
          "Drawback: thorny nodes make handling difficult — always wear heavy gloves",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Dendrocalamus asper — Giant Bamboo (Kawayan Bayog)",
      },
      {
        type: "paragraph",
        text: "Giant Bamboo is the largest species commonly available in the Philippines, with culm diameters reaching 100–200 mm. Its thick walls (15–25 mm) and large cross-section give it the highest load-carrying capacity of any locally available species. It is the preferred choice for primary structural members — main columns, primary beams, and ridge beams where maximum strength is needed.",
      },
      {
        type: "list",
        items: [
          "Wall thickness: 15–25 mm — the thickest-walled species available locally",
          "Culm diameter: 100–200 mm — excellent for posts and primary beams",
          "Culm length: 20–30 m with straight usable sections up to 8 m",
          "Strength: highest compressive and bending strength of Philippine species",
          "Availability: cultivated in plantations across the Philippines — slightly more expensive than Kawayan Tinik",
          "Best use: main columns, primary beams, any member where maximum load capacity is needed",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Guadua angustifolia — The Gold Standard",
      },
      {
        type: "paragraph",
        text: "Guadua angustifolia from South America is widely considered the world's best structural bamboo species. It has been the most extensively tested and engineered bamboo for construction, with published design values used by engineers worldwide. However, it is not native to the Philippines and availability is limited to a few plantations. If you can source it, it is excellent; if not, Kawayan Tinik and Giant Bamboo are fully capable alternatives.",
      },
      {
        type: "list",
        items: [
          "Wall thickness: 15–22 mm with exceptionally dense fibre distribution",
          "Culm diameter: 90–150 mm — ideal structural range",
          "Published engineering data available for formal structural design",
          "Limited availability in the Philippines — check specialty suppliers",
          "Cost: significantly higher than local species due to scarcity",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Bambusa vulgaris — Kawayan Kiling",
      },
      {
        type: "paragraph",
        text: "Kawayan Kiling is one of the most common bamboo species in the Philippines — you have probably seen its bright green or yellow-striped culms everywhere. It is easy to find and inexpensive, but its thinner walls and lower density make it unsuitable for primary structural members. Use it for secondary elements: purlins, rafters, temporary bracing, scaffolding, and non-structural partitions.",
      },
      {
        type: "warning",
        text: "Do not use Bambusa vulgaris for posts, main beams, or any member carrying significant structural load. Its thin walls (5–10 mm) and lower fibre density mean it is roughly 40% weaker than Kawayan Tinik in compression. It is also more susceptible to insect attack if not treated.",
      },
      {
        type: "heading",
        level: 2,
        text: "Species Selection Guide by Application",
      },
      {
        type: "list",
        items: [
          "Main columns and posts → Dendrocalamus asper or Bambusa blumeana (100+ mm diameter, 12+ mm wall)",
          "Primary beams → Dendrocalamus asper (large diameter handles longer spans)",
          "Secondary beams and rafters → Bambusa blumeana (80–100 mm diameter)",
          "Purlins and secondary framing → Bambusa blumeana or Bambusa vulgaris (60–80 mm)",
          "Temporary bracing and scaffolding → Bambusa vulgaris (any diameter — acceptable for non-structural use)",
          "Decorative and finishing → Bambusa vulgaris (attractive appearance, easy to work)",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "How to Identify Species in the Field",
      },
      {
        type: "list",
        items: [
          "Kawayan Tinik: dense thorny clumps, medium diameter, dark green culms with whitish nodes when mature",
          "Giant Bamboo: very large diameter culms, brown fibrous sheaths on young culms, often cultivated in rows",
          "Kawayan Kiling: bright green or yellow-striped culms, smooth nodes, thinner walls — knock on it and it sounds hollow",
          "Ask local farmers — they know their bamboo. A farmer who has lived near a bamboo stand for decades can identify species instantly",
        ],
      },
      {
        type: "tip",
        text: "When sourcing bamboo, always inspect the clump yourself before buying. Check culm diameter, wall thickness (cut a sample), and straightness. A good supplier will let you select individual culms. Avoid pre-cut bamboo where you cannot verify the source species.",
      },
      {
        type: "heading",
        level: 2,
        text: "Cost and Availability in the Philippine Market",
      },
      {
        type: "paragraph",
        text: "Bamboo pricing varies by region, species, and season. In general, expect to pay ₱30–₱80 per culm for Kawayan Tinik from roadside sellers or farm sources, ₱80–₱200 per culm for Giant Bamboo from plantations, and ₱20–₱50 for Kawayan Kiling. Prices increase significantly if bamboo is pre-treated or delivered. Buying directly from growers or rural bamboo stands is almost always cheaper than urban suppliers.",
      },
      {
        type: "tip",
        text: "Build relationships with bamboo growers early. A reliable local supplier who understands your quality requirements is worth more than finding the cheapest price. Consistency in species and quality across your project prevents structural surprises.",
      },
    ],
  },
  {
    id: "b-lesson-4",
    title: "Bamboo Treatment and Preservation",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Understand why untreated bamboo fails within 1–3 years",
          "Follow the step-by-step borax-boric acid soaking method",
          "Apply Vertical Soak Diffusion for freshly cut bamboo",
          "Compare smoke treatment and lime washing as supplementary methods",
          "Implement proper drying and storage after treatment",
        ],
      },
      {
        type: "paragraph",
        text: "Untreated bamboo in contact with weather and insects lasts 1–3 years before it becomes structurally compromised. Properly treated bamboo lasts 15–25 years or more — even in the Philippines' harsh tropical conditions. Treatment is not optional for any structural application. This lesson covers the most effective and accessible preservation methods, with step-by-step instructions for borax-boric acid treatment — the gold standard for small to medium building projects.",
      },
      {
        type: "heading",
        level: 2,
        text: "Why Bamboo Must Be Treated",
      },
      {
        type: "paragraph",
        text: "Bamboo is rich in starch and sugars that attract powder-post beetles (bukbok), termites, and fungi. In the Philippines' warm, humid climate, untreated bamboo stored outdoors will show insect bore holes within weeks. Structural failure from beetle or termite damage is the number one cause of bamboo building deterioration. Treatment replaces the starch with preservative chemicals that repel insects and inhibit fungal growth.",
      },
      {
        type: "heading",
        level: 2,
        text: "Borax-Boric Acid Soak (Recommended Method)",
      },
      {
        type: "paragraph",
        text: "A solution of borax (sodium tetraborate) and boric acid in water is the most effective, safest, and most accessible treatment for building bamboo. It is non-toxic to humans at working concentrations, odorless, does not change bamboo color, and provides long-lasting protection against insects and fungi. The method works by diffusing the preservative solution into the bamboo's cell structure through soaking.",
      },
      {
        type: "step",
        text: "Prepare the solution: dissolve 1 kg borax and 1 kg boric acid in 50 liters of warm water (2% concentration each). Stir until fully dissolved. Both chemicals are available at agricultural supply stores.",
      },
      {
        type: "step",
        text: "Prepare the bamboo: use freshly harvested culms if possible (higher moisture content aids diffusion). Drill holes through the internal diaphragms (node walls) using a long steel rod or rebar so the solution can penetrate the full length of the culm.",
      },
      {
        type: "step",
        text: "Build a soaking trough: use a long, shallow trough made from concrete, timber-lined plastic sheeting, or a halved PVC pipe large enough to fully submerge the bamboo culms.",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m1/borax-soaking-trough.svg",
        alt: "Diagram of a bamboo soaking trough setup showing a long rectangular trough with bamboo culms fully submerged in borax-boric acid solution, weighted down with concrete blocks, and covered with a tarp",
        caption: "Borax-boric acid soaking trough — submerge culms completely and weight down to prevent floating",
      },
      {
        type: "step",
        text: "Submerge the bamboo completely in the solution. Weight down with concrete blocks to prevent floating. Ensure all surfaces are covered — any exposed section remains untreated.",
      },
      {
        type: "step",
        text: "Soak for a minimum of 7 days for green bamboo, or 14 days for dried bamboo. Longer soaking improves penetration — 21 days is ideal for thick-walled species like Giant Bamboo.",
      },
      {
        type: "step",
        text: "Remove the bamboo and stack it under cover to dry on raised supports with good air circulation. Drying takes 2–4 weeks depending on weather. Target moisture content below 12% before use in construction.",
      },
      {
        type: "heading",
        level: 2,
        text: "Vertical Soak Diffusion (VSD)",
      },
      {
        type: "paragraph",
        text: "VSD is a faster alternative that treats freshly cut green bamboo while it is still standing upright. Immediately after cutting, stand the bamboo culm upright with the butt end submerged in a container of borax-boric acid solution. The green bamboo actively draws the solution upward through transpiration. After 5–7 days, invert the culm and repeat. VSD works best on small-diameter culms and within 24 hours of cutting.",
      },
      {
        type: "tip",
        text: "VSD is ideal when you are harvesting from your own bamboo stand and can treat immediately on site. The key is speed — the transpiration effect drops off rapidly once the bamboo starts drying.",
      },
      {
        type: "heading",
        level: 2,
        text: "Smoke Treatment (Traditional Method)",
      },
      {
        type: "paragraph",
        text: "Smoking bamboo over a slow fire for several weeks is a traditional Philippine preservation method. The smoke deposits creosote and other compounds into the bamboo surface that deter insects. Smoke treatment is moderately effective — it significantly extends bamboo life compared to untreated, but does not achieve the deep penetration of chemical soaking. It is best used as a supplementary treatment or when chemical preservatives are unavailable.",
      },
      {
        type: "list",
        items: [
          "Hang bamboo horizontally above a low, smoky fire (coconut husks or hardwood)",
          "Maintain smoke (not flames) for 2–4 weeks, rotating culms regularly",
          "Bamboo turns dark brown to black — this is normal and desirable",
          "Effectiveness: moderate — extends life to 5–10 years in sheltered conditions",
          "Limitation: smoke only penetrates the outer few millimeters — interior remains vulnerable",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Lime Washing (Surface Treatment)",
      },
      {
        type: "paragraph",
        text: "Coating bamboo surfaces with a lime wash (calcium hydroxide slurry) creates a high-pH surface that deters insects and inhibits fungal growth. Lime washing is quick and cheap but provides only surface-level protection — it does not penetrate the bamboo's internal structure. Use it as a supplementary treatment on already borax-treated bamboo, or for non-structural elements where full treatment is impractical.",
      },
      {
        type: "heading",
        level: 2,
        text: "Safety Precautions",
      },
      {
        type: "warning",
        text: "Borax and boric acid are low-toxicity chemicals but can cause eye and skin irritation at working concentrations. Always wear rubber gloves, safety glasses, and a dust mask when handling dry powder. Do not ingest the solution. Keep the soaking trough covered to prevent animals from drinking. Dispose of spent solution by diluting heavily with water and pouring onto non-food-producing soil.",
      },
      {
        type: "heading",
        level: 2,
        text: "Drying After Treatment",
      },
      {
        type: "paragraph",
        text: "Proper drying is as important as the treatment itself. Stack treated bamboo horizontally on raised supports (at least 300 mm off the ground) under a roofed area with good cross-ventilation. Do not lean culms against walls — they will bow. Rotate culms every few days for even drying. In the Philippines, expect 2–4 weeks to reach the target moisture content of below 12%. Never use bamboo that is still wet — it will shrink, crack, and loosen its joints.",
      },
      {
        type: "tip",
        text: "Mark treated bamboo with a paint dot or tag indicating treatment date, species, and method. This simple quality control practice prevents untreated or under-treated culms from accidentally entering your build.",
      },
    ],
  },
  {
    id: "b-lesson-5",
    title: "Bamboo Grading and Quality Control",
    duration: "12 min",
    content: [
      {
        type: "overview",
        items: [
          "Assess bamboo age using visual and physical field tests",
          "Apply visual defect grading criteria for structural acceptance",
          "Measure and evaluate straightness, wall thickness, and moisture content",
          "Perform tap, thumbnail, flex, and weight field tests",
          "Establish accept/reject thresholds for structural members",
        ],
      },
      {
        type: "paragraph",
        text: "Not every bamboo culm that comes from a supplier or bamboo stand is suitable for structural construction. Just as a carpenter grades timber before building, you must inspect and grade every bamboo culm before it becomes part of your structure. This lesson covers the key criteria for grading bamboo, practical field testing techniques, and clear accept/reject standards you can apply on site.",
      },
      {
        type: "heading",
        level: 2,
        text: "Age Assessment: 3–5 Years Is the Sweet Spot",
      },
      {
        type: "paragraph",
        text: "Bamboo reaches peak structural strength between 3 and 5 years of age. Younger culms (under 3 years) have not fully lignified — their cell walls are still soft and weak. Older culms (over 6 years) become brittle and increasingly vulnerable to cracking. Learning to estimate culm age in the field is an essential skill.",
      },
      {
        type: "list",
        items: [
          "1–2 years: bright green color, culm sheaths still attached, soft when scored with a knife — reject for structural use",
          "3–5 years: deeper green to yellowish-green, sheaths have fallen away, nodes have a whitish or grey ring, hard when scored — accept for structural use",
          "6+ years: yellowish to brown, surface lichen or moss growth, hollow tapping sound, may show micro-cracks — reject for primary structural members, may be acceptable for secondary framing",
        ],
      },
      {
        type: "tip",
        text: "The easiest field test for age is the thumbnail test: press your thumbnail firmly into the culm surface. If it dents easily, the bamboo is too young. Mature structural bamboo should resist your thumbnail with only a slight mark.",
      },
      {
        type: "heading",
        level: 2,
        text: "Moisture Content",
      },
      {
        type: "paragraph",
        text: "Structural bamboo should be dried to a moisture content below 12% before use. High-moisture bamboo will shrink as it dries in place, loosening joints, creating gaps, and potentially cracking. A pin-type moisture meter (the same kind used for timber) gives accurate readings — insert the pins into the culm wall between nodes.",
      },
      {
        type: "list",
        items: [
          "Target: below 12% moisture content for structural bamboo",
          "15–20%: needs further drying — stack under cover with good ventilation",
          "Above 20%: green or insufficiently dried — do not use until properly dried",
          "Below 8%: over-dried — may become brittle. Store in shade to reabsorb some moisture",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Visual Defect Grading",
      },
      {
        type: "paragraph",
        text: "Inspect every culm visually before accepting it for structural use. Rotate the culm fully and examine its entire length. Look for the following defects:",
      },
      {
        type: "list",
        items: [
          "Longitudinal cracks: hairline surface cracks are acceptable if less than 1 mm wide and less than 300 mm long. Wider or longer cracks — reject for structural members",
          "Insect bore holes: small round holes (1–3 mm) indicate powder-post beetle damage. Isolated holes near the surface are acceptable if treated after; multiple holes or holes with active frass (powder) — reject",
          "Fungal staining: blue-black discoloration on the surface indicates mold exposure. Shallow surface staining is cosmetic only if the bamboo is structurally sound. Deep discoloration with soft spots — reject",
          "End splitting: cracks radiating from cut ends are common during drying. Minor end splits (less than one culm diameter in length) can be trimmed off. Major splits — reject",
          "Node damage: cracked, broken, or crushed nodes weaken the culm significantly — reject if damage is at or near a connection point",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Straightness",
      },
      {
        type: "paragraph",
        text: "Bamboo is a natural material and no culm is perfectly straight. However, excessive bowing creates assembly problems and uneven load distribution. Lay the culm on a flat surface and measure the maximum deviation from straight.",
      },
      {
        type: "list",
        items: [
          "Posts (vertical members): maximum bow of 10 mm per meter of length — straighter is better",
          "Beams (horizontal members): maximum bow of 15 mm per meter — orient bow upward so gravity straightens it under load",
          "Purlins and secondary members: maximum bow of 20 mm per meter — more tolerance because spans are shorter",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Wall Thickness",
      },
      {
        type: "paragraph",
        text: "Measure wall thickness at the cut end of each culm. Wall thickness determines load-carrying capacity — thin-walled culms are weaker and more prone to splitting at connections.",
      },
      {
        type: "list",
        items: [
          "Structural posts and beams: minimum wall thickness of 10 mm (preferably 12+ mm)",
          "Secondary framing (purlins, rafters): minimum wall thickness of 8 mm",
          "Non-structural elements: no minimum, but thicker walls are always easier to connect",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Field Testing Techniques",
      },
      {
        type: "list",
        items: [
          "Tap test: strike the culm with your knuckle — a clear, ringing tone indicates mature, dry bamboo. A dull thud means too green or too wet",
          "Thumbnail test: press your thumbnail firmly into the surface — mature bamboo resists with minimal marking",
          "Flex test: support the culm at both ends and press the center — it should flex elastically and spring back. If it creaks or stays bent, reject it",
          "Weight test: lift the culm — properly dried bamboo feels relatively light for its size. Unexpectedly heavy culms are too wet",
        ],
      },
      {
        type: "warning",
        text: "Never accept a batch of bamboo sight-unseen. Even from a trusted supplier, inspect every culm individually. Structural failure from a single poor-quality culm in a critical position (post, main beam) can compromise the entire building.",
      },
    ],
  },
  {
    id: "b-lesson-6",
    title: "Module Project: Evaluate and Source Bamboo",
    duration: "30 min",
    content: [
      {
        type: "overview",
        items: [
          "Identify and visit local bamboo suppliers within your region",
          "Document available species with photos and measurements",
          "Grade sample culms using the criteria from previous lessons",
          "Create a complete sourcing plan for a small bamboo pavilion",
        ],
      },
      {
        type: "paragraph",
        text: "In this project you will put the knowledge from this module into practice by identifying local bamboo sources, visiting them, evaluating available species and quality, and producing a sourcing plan for a small building project. This is the essential groundwork that every bamboo builder must do before starting construction.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 1: Identify Local Bamboo Sources",
      },
      {
        type: "paragraph",
        text: "Find at least two sources of bamboo within 50 km of your building site. Sources may include commercial bamboo farms, roadside bamboo stands, farmers selling from their property, or construction supply yards. Ask at local hardware stores, municipal agriculture offices, or farmer cooperatives for leads.",
      },
      {
        type: "step",
        text: "Record each source: name, location (barangay and municipality), contact person, phone number, and how you found them.",
      },
      {
        type: "step",
        text: "Visit each source in person. Bring a tape measure, knife, camera, and a notebook.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 2: Document Available Species",
      },
      {
        type: "step",
        text: "At each source, photograph the bamboo clumps and individual culms. Identify the species using the field identification tips from Lesson 3 (color, diameter, thorns, node appearance).",
      },
      {
        type: "step",
        text: "Measure representative culm diameters and wall thickness (ask to cut a short sample or inspect a freshly cut end).",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 3: Grade Five Sample Culms",
      },
      {
        type: "paragraph",
        text: "Select five representative culms from your best source and grade each one using the criteria from Lesson 5. Record your findings in a table.",
      },
      {
        type: "list",
        items: [
          "Age estimate (young / mature / old) and evidence used",
          "Diameter and wall thickness at butt end",
          "Straightness — bow measurement per meter",
          "Visual defects: cracks, bore holes, staining, node damage",
          "Tap test result (clear ring vs. dull thud)",
          "Overall grade: Accept / Conditional / Reject",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 4: Estimate Costs",
      },
      {
        type: "step",
        text: "Ask each supplier for pricing: cost per culm, cost per linear meter, delivery charges, and any minimum order quantity. Note whether prices include treatment or if treatment is your responsibility.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 5: Create a Sourcing Plan",
      },
      {
        type: "paragraph",
        text: "Using a simple 3 m × 3 m bamboo pavilion as your reference project, estimate quantities needed and create a complete sourcing plan.",
      },
      {
        type: "list",
        items: [
          "4 posts: Dendrocalamus asper or Bambusa blumeana, 120+ mm diameter, 3.5 m each",
          "4 beams: Bambusa blumeana, 80–100 mm diameter, 3.5 m each",
          "8–10 purlins: Bambusa blumeana or vulgaris, 60–80 mm diameter, 3.5 m each",
          "4–6 bracing members: any species, 40–60 mm, 4 m each",
          "Total estimated cost in Philippine pesos (including delivery and 15% waste allowance)",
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
          "Supplier contact list with at least 2 sources",
          "Species identification notes with photographs",
          "Grading table for 5 sample culms",
          "Cost comparison between suppliers (price per culm and per linear meter)",
          "Complete sourcing plan for a 3×3 m pavilion with quantities, species, sizes, and total cost estimate",
        ],
      },
      {
        type: "tip",
        text: "This sourcing plan becomes a living document. Update it as you build relationships with suppliers and learn which sources deliver the most consistent quality. Good bamboo sourcing is a long-term investment in your building practice.",
      },
    ],
  },
]

export const buildingModule1Lessons: Lesson[] = [
  ...existingLessons,
  ...placeholderLessons,
]
