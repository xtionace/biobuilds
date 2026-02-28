import type { Lesson } from "@/types/course"

// Course A Module 6: Case Studies & Project Planning
// Sources: M6-L2 (Ricecrete Family Home), M6-L3 (Grid-Shell Pavilion) + adapted M6-L5 (What to Do Next)
// Shared lessons inlined with Cebuano translations

export const buildingModule6Lessons: Lesson[] = [
  {
    id: "b-lesson-1",
    title: "Case Study: Ricecrete Family Home",
    title_ceb: "Case Study: Ricecrete nga Balay sa Pamilya",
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
        items_ceb: [
          "Analisaha ang kompleto nga bamboo-ricecrete nga balay sa pamilya gikan sa disenyo hangtod sa pagpuyo",
          "Ribyuha ang datos sa performance sa bungbong: temperatura, pagbatok sa peste, ug kinaiya sa kalayo",
          "Sabta ang realistiko nga timeline sa konstruksyon ug gidaghanon sa trabahante",
          "Pagkat-on gikan sa praktikal nga leksyon bahin sa paspas sa formwork ug schedule sa pag-cure",
        ],
      },
      {
        type: "paragraph",
        text: "This case study covers a two-bedroom family home combining a bamboo structural frame with cast-in-place ricecrete infill walls — the full bamboo + ricecrete system this course teaches you to design. Watch the video below showing a hempcrete home construction (the same system, different aggregate).",
        text_ceb:
          "Kini nga case study naglakip sa duha ka kwarto nga balay sa pamilya nga nagkombinar sa bamboo structural frame ug cast-in-place ricecrete infill walls — ang tibuok bamboo + ricecrete system nga gitudlo niini nga kurso. Tan-awa ang video sa ubos nga nagpakita sa hempcrete home construction (pareho nga sistema, lahi lang ang aggregate).",
      },
      {
        type: "youtube",
        videoId: "9d_wsoZS6j0",
        title: "Hempcrete House Build — Cast-in-Place Natural Wall Construction",
        title_ceb: "Hempcrete House Build — Cast-in-Place Natural Wall Construction",
        caption:
          "Cast-in-place hempcrete home construction — the same system as ricecrete. Watch for formwork assembly, mix preparation, wall casting, and stripping. Search 'hempcrete house build' on YouTube.",
        caption_ceb:
          "Cast-in-place hempcrete home construction — pareho nga sistema sa ricecrete. Bantayi ang formwork assembly, pagpangandam sa mix, wall casting, ug pagtangtang. Pangitaa ang 'hempcrete house build' sa YouTube.",
      },
      {
        type: "heading",
        level: 2,
        text: "Project Overview",
        text_ceb: "Kinatibuk-ang Panglantaw sa Proyekto",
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
        items_ceb: [
          "Total floor area: 48 m² (duha ka kwarto, sala/kainan, kusina, banyo)",
          "Structural frame: bamboo post-and-beam, mga poste matag 2.4 m ang gilay-on",
          "Mga bungbong: 250 mm cast-in-place ricecrete infill (tahop sa humay + apog)",
          "Atop: bamboo frame nga may clay tile nga tabon",
          "Oras sa konstruksyon: 8 ka semana (4 ka semana para sa frame + atop, 4 ka semana para sa ricecrete walls)",
          "Gasto: mas ubos kaysa pareho nga gidak-on sa CHB construction",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Ricecrete Wall Performance",
        text_ceb: "Performance sa Ricecrete nga Bungbong",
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
        items_ceb: [
          "Temperatura sa sulod: kanunay 4–6°C mas bugnaw kaysa tupad nga CHB building",
          "Walay peste nga nakasulod sulod sa 2 ka tuig — ang alkaline lime environment nagpapalayo sa mga insekto",
          "Fire test: ang lime render surface dili mousab sa direkta nga kalayo",
          "Pag-cure: bug-os nga kusog sa bungbong makuha sa 6 ka semana; lime render ibutang sa 8 ka semana",
          "Pagmintinar: bag-oha ang exterior lime render matag 5–7 ka tuig (barato)",
        ],
      },
      {
        type: "tip",
        text: "The most time-consuming part of this project was the formwork — setting, filling, waiting, and moving. Plan 3 lifts per wall section per week. A crew of 3 can cast approximately 15 m² of wall per day.",
        text_ceb:
          "Ang pinakadugay nga bahin niini nga proyekto mao ang formwork — pag-set, pagpuno, paghulat, ug pagbalhin. Planoha ang 3 ka lifts matag wall section matag semana. Ang 3 ka trabahante makacast og mga 15 m² nga bungbong matag adlaw.",
      },
    ],
  },
  {
    id: "b-lesson-2",
    title: "Case Study: Bamboo Grid-Shell Pavilion",
    title_ceb: "Case Study: Bamboo Grid-Shell Pavilion",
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
        items_ceb: [
          "Sabta kung giunsa ang grid-shell structures magkalahi sa post-and-beam systems",
          "Tun-i ang structural principles sa double curvature ug form-finding",
          "Tan-awa kung giunsa ang flexible nga bamboo laths i-bend ngadto sa curved shapes sa site",
          "Susiha ang advanced design resources para sa grid-shell construction",
        ],
      },
      {
        type: "paragraph",
        text: "Grid-shell pavilions are among the most dramatic bamboo structures — curved surfaces made from a woven lattice of bamboo laths. Watch the video below for an example of bamboo grid-shell construction, then read the design analysis.",
        text_ceb:
          "Ang grid-shell pavilions usa sa pinakanindot nga bamboo structures — mga curved surface nga gihimo gikan sa hinabi nga lattice sa bamboo laths. Tan-awa ang video sa ubos para sa ehemplo sa bamboo grid-shell construction, dayon basaha ang design analysis.",
      },
      {
        type: "youtube",
        videoId: "xEUNAif5394",
        title: "Bamboo Grid-Shell Pavilion — Design and Construction",
        title_ceb: "Bamboo Grid-Shell Pavilion — Disenyo ug Konstruksyon",
        caption:
          "Bamboo grid-shell structure construction. Search 'bamboo grid shell construction' or 'bamboo lattice dome' on YouTube.",
        caption_ceb:
          "Bamboo grid-shell structure construction. Pangitaa ang 'bamboo grid shell construction' o 'bamboo lattice dome' sa YouTube.",
      },
      {
        type: "heading",
        level: 2,
        text: "What Makes Grid-Shells Different",
        text_ceb: "Unsa ang Nagpalahi sa Grid-Shells",
      },
      {
        type: "paragraph",
        text: "In a grid-shell, the structural efficiency comes from the double curvature of the surface — loads travel through the lattice as compression forces along the curved form, rather than as bending in beams. This means thinner, lighter elements can span much farther than in a flat post-and-beam system.",
        text_ceb:
          "Sa grid-shell, ang structural efficiency naggikan sa double curvature sa surface — ang mga load moagi sa lattice isip compression forces sa curved form, dili isip bending sa mga beam. Kini nagpasabot nga ang manipis ug gaan nga mga elemento makaspan og mas layo kaysa sa flat post-and-beam system.",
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
        items_ceb: [
          "Gibag-on sa bamboo lath: 20–40 mm (mas manipis kaysa structural posts)",
          "Grid spacing: kasagaran 300–600 mm taliwala sa nagsalikway nga laths",
          "Form-finding: ang porma kinahanglan 'funicular' form — ang mga load modagayday natural nga walay bending",
          "Pagmodel: ang grid-shells gimodel gamit ang form-finding plugins (Kangaroo para sa Rhino/Grasshopper)",
          "Konstruksyon: ang mga lath flexible ra kaayo aron i-bend ngadto sa curved form sa site",
        ],
      },
      {
        type: "tip",
        text: "Grid-shell design is an advanced topic beyond this introductory course. If you want to explore it further, look into the Bamboo U advanced design course and the work of IBUKU architects in Bali — both use digital form-finding tools to design these structures.",
        text_ceb:
          "Ang grid-shell design usa ka advanced topic nga lapas sa kini nga introductory course. Kung gusto nimo susiha pa, tan-awa ang Bamboo U advanced design course ug ang trabaho sa IBUKU architects sa Bali — pareho sila naggamit og digital form-finding tools aron idisenyo kini nga mga istruktura.",
      },
    ],
  },
  {
    id: "b-lesson-3",
    title: "What to Do Next: Building Knowledge",
    title_ceb: "Unsa ang Sunod: Kahibalo sa Pagtukod",
    duration: "10 min",
    content: [
      {
        type: "overview",
        items: [
          "Discover advanced learning resources for bamboo and natural building",
          "Plan your first hands-on building project at any scale",
          "Explore the companion digital design course",
          "Connect with the BioBuilds community and industry",
        ],
        items_ceb: [
          "Diskubre og advanced learning resources para sa bamboo ug natural building",
          "Planoha ang imong unang hands-on building project sa bisan unsang gidak-on",
          "Susiha ang kaabag nga digital design course",
          "Magkonektar sa BioBuilds community ug industriya",
        ],
      },
      {
        type: "paragraph",
        text: "Completing this course gives you a solid foundation in bamboo and ricecrete building materials, structural systems, and construction techniques. Here are the best next steps to deepen your building knowledge and start practicing.",
        text_ceb:
          "Ang pagkompleto niini nga kurso naghatag nimo og lig-on nga pundasyon sa bamboo ug ricecrete building materials, structural systems, ug construction techniques. Ania ang pinakamaayo nga sunod nga mga lakang aron palalomon ang imong kahibalo sa pagtukod ug magsugod sa pagpraktis.",
      },
      {
        type: "youtube",
        videoId: "FlmgpmDXaSI",
        title: "Bamboo U — Learning Bamboo Construction and Design",
        title_ceb: "Bamboo U — Pagkat-on sa Bamboo Construction ug Design",
        caption:
          "Bamboo U offers online and in-person courses on bamboo construction going well beyond what this course covers. Visit bamboou.com or search 'Bamboo U' on YouTube.",
        caption_ceb:
          "Ang Bamboo U nagtanyag og online ug in-person nga mga kurso sa bamboo construction nga mas lalim pa kaysa niini nga kurso. Bisitaha ang bamboou.com o pangitaa ang 'Bamboo U' sa YouTube.",
      },
      {
        type: "heading",
        level: 2,
        text: "Continue Learning",
        text_ceb: "Padayon sa Pagkat-on",
      },
      {
        type: "list",
        items: [
          "Bamboo U (bamboou.com) — Online and in-person bamboo construction courses. The gold standard for serious bamboo builders.",
          "INBAR (inbar.int) — International Bamboo and Rattan Organisation. Free technical manuals and research papers.",
          "ISO 22156 — International standard for bamboo structural design. Essential reference for engineered bamboo.",
          "National Building Code of the Philippines — Check local requirements for bamboo and alternative materials.",
        ],
        items_ceb: [
          "Bamboo U (bamboou.com) — Online ug in-person nga mga kurso sa bamboo construction. Ang gold standard para sa seryoso nga bamboo builders.",
          "INBAR (inbar.int) — International Bamboo and Rattan Organisation. Libre nga technical manuals ug research papers.",
          "ISO 22156 — International standard para sa bamboo structural design. Importante nga reference para sa engineered bamboo.",
          "National Building Code of the Philippines — Susiha ang local requirements para sa bamboo ug alternative materials.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Build Something",
        text_ceb: "Pagtukod og Butang",
      },
      {
        type: "paragraph",
        text: "The best thing you can do after this course is build something — even small. A bamboo bench. A garden shade structure. A simple tool shed. Building at small scale teaches you about materials, connections, and construction sequence in a way no course can. Your first build will be imperfect, but it will be real — and infinitely more educational than another month of online learning.",
        text_ceb:
          "Ang pinakamaayo nga mahimo nimo human niini nga kurso mao ang magtukod og butang — bisan gamay. Usa ka bamboo bench. Usa ka garden shade structure. Usa ka simple nga tool shed. Ang pagtukod sa gamay nga sukod nagtudlo nimo bahin sa mga materyales, connections, ug construction sequence sa paagi nga walay kurso ang makatudlo. Ang imong unang tukod dili perpekto, apan tinuod kini — ug labaw pa nga makaedukar kaysa lain pa ka bulan sa online learning.",
      },
      {
        type: "heading",
        level: 2,
        text: "Learn Digital Design Too",
        text_ceb: "Pagkat-on usab og Digital Design",
      },
      {
        type: "paragraph",
        text: "If you haven't already, check out our companion course — '3D Design for Natural Building'. It teaches you to create 3D models, photorealistic renderings, and technical drawings of the bamboo and ricecrete structures you've learned about in this course. The digital skills complement the building knowledge perfectly.",
        text_ceb:
          "Kung wala pa nimo nasulayi, tan-awa ang among kaabag nga kurso — '3D Design for Natural Building'. Kini nagtudlo nimo sa paghimo og 3D models, photorealistic renderings, ug technical drawings sa bamboo ug ricecrete structures nga imong nakat-onan niini nga kurso. Ang digital skills nagkompleto sa building knowledge sa hingpit.",
      },
      {
        type: "heading",
        level: 2,
        text: "Connect with BioBuilds",
        text_ceb: "Magkonektar sa BioBuilds",
      },
      {
        type: "list",
        items: [
          "Email: sales@biobuildsystems.com — for pricing, availability, and project consultations",
          "Phone: (701) 581-7578",
          "BioBuilds supplies eco blocks and can advise on ricecrete mix ratios for the Philippine climate",
          "Share your project with us — we feature student projects on our website and social media",
        ],
        items_ceb: [
          "Email: sales@biobuildsystems.com — para sa presyo, availability, ug project consultations",
          "Phone: (701) 581-7578",
          "Ang BioBuilds nagsuplay og eco blocks ug makatambag sa ricecrete mix ratios para sa klima sa Pilipinas",
          "Ipaambit ang imong proyekto namo — gipa-feature namo ang mga proyekto sa studyante sa among website ug social media",
        ],
      },
      {
        type: "tip",
        text: "Natural building in the Philippines is still early. You are part of a small but growing community of builders choosing sustainable materials. Every bamboo-ricecrete building you design and build is proof of concept for an entire industry.",
        text_ceb:
          "Ang natural building sa Pilipinas sayo pa. Kabahin ka sa gamay apan nagtubo nga komunidad sa mga builder nga nagpili og sustainable materials. Matag bamboo-ricecrete building nga imong idisenyo ug tukuron usa ka proof of concept para sa tibuok industriya.",
      },
    ],
  },
]
