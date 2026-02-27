import type { Lesson } from "@/types/course"
import { module1Lessons } from "../module-1"
import { module3Lessons } from "../module-3"

// Course A Module 3: Ricecrete & Ecocrete
// Sources: M1-L4 (Intro to Ricecrete), M3-L1 (Ricecrete as Building System) + placeholders

const existingLessons: Lesson[] = [
  { ...module1Lessons[3], id: "b-lesson-1" }, // Introduction to Ricecrete and Limecrete
  { ...module3Lessons[0], id: "b-lesson-2" }, // Ricecrete as a Building System
]

const placeholderLessons: Lesson[] = [
  {
    id: "b-lesson-3",
    title: "Ricecrete Mix Design and Testing",
    duration: "15 min",
    content: [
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
        type: "paragraph",
        text: "TODO: This project has you plan a complete ricecrete wall build — from material sourcing through mixing, casting, and finishing. Content to include: material quantity calculation, supplier identification, mix schedule, formwork plan, and quality checkpoints.",
      },
      {
        type: "heading",
        level: 2,
        text: "Project Deliverables",
      },
      {
        type: "list",
        items: [
          "Material quantity table: rice husks (bags), lime (bags), water (liters)",
          "Supplier list with contact info and pricing",
          "Mix batch schedule (how many batches per wall section)",
          "Formwork panel inventory and reuse plan",
          "Casting schedule: lifts per day, curing intervals",
          "Quality checkpoint checklist",
        ],
      },
      {
        type: "warning",
        text: "This lesson is a placeholder. Full content is under development.",
      },
    ],
  },
]

export const buildingModule3Lessons: Lesson[] = [
  ...existingLessons,
  ...placeholderLessons,
]
