import type { Lesson } from "@/types/course"

// Course A Module 4: Formwork & Wall Systems
// Sources: M3-L2 (Formwork Design Principles), M3-L4 (Wall Openings) + placeholders

const existingLessons: Lesson[] = [
  {
    id: "b-lesson-1",
    title: "Formwork Design Principles",
    title_ceb: "Mga Prinsipyo sa Disenyo sa Formwork",
    duration: "12 min",
    content: [
      {
        type: "overview",
        items: [
          "Understand formwork function and the lift-based casting process",
          "Design formwork panels for strength, ease of stripping, and reuse",
          "Learn proper panel sizing, bracing, and alignment techniques",
          "Plan the lift sequence for walls with door and window openings",
        ],
        items_ceb: [
          "Sabta ang gamit sa formwork ug ang lift-based casting process",
          "Pagdisenyo og formwork panels para sa kalig-on, sayon nga pagtangtang, ug pagbalik-gamit",
          "Tun-i ang sakto nga sizing sa panel, bracing, ug alignment techniques",
          "Planoha ang lift sequence para sa mga bungbong nga may pultahan ug bintana",
        ],
      },
      {
        type: "youtube",
        videoId: "RVW8jS8whUE",
        title: "Hempcrete Formwork: Assembly, Packing, and Stripping",
        title_ceb: "Hempcrete Formwork: Pag-assemble, Pagpuno, ug Pagtangtang",
        caption: "Hempcrete formwork and wall casting process. The technique is identical for ricecrete walls.",
        caption_ceb:
          "Hempcrete formwork ug wall casting process. Pareho ang teknik para sa ricecrete walls.",
      },
      {
        type: "paragraph",
        text: "Formwork is the temporary mold that holds wet ricecrete in shape while it cures. Good formwork design is the single biggest factor in a successful cast-in-place wall. Watch the video below to see how professional hempcrete builders set up, fill, and strip formwork — the same process applies to ricecrete.",
        text_ceb:
          "Ang formwork mao ang temporaryo nga molde nga naggunitan sa basa nga ricecrete samtang nagacure kini. Ang maayo nga disenyo sa formwork mao ang pinakadako nga hinungdan sa malampuson nga cast-in-place wall. Tan-awa ang video sa ubos aron makita kung giunsa sa propesyonal nga hempcrete builders ang pag-setup, pagpuno, ug pagtangtang sa formwork — pareho nga proseso ang magamit sa ricecrete.",
      },
      {
        type: "heading",
        level: 2,
        text: "Formwork Basics",
        text_ceb: "Mga Batakan sa Formwork",
      },
      {
        type: "paragraph",
        text: "Formwork panels are placed on both sides of the bamboo frame to define the wall cavity. The wet ricecrete mix is packed in by hand in lifts (layers) of 200–300 mm. After each lift sets enough to hold its shape (typically 24 hours), the forms are stripped and moved up to the next lift.",
        text_ceb:
          "Ang formwork panels gibutang sa duha ka kilid sa bamboo frame aron matakda ang wall cavity. Ang basa nga ricecrete mix ginapuno pinaagi sa kamot sa mga lift (layers) nga 200–300 mm. Pagkahuman sa matag lift nga igo na nga mogunit sa porma niini (kasagaran 24 ka oras), ang forms tangtangon ug ibalhin pataas sa sunod nga lift.",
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
        items_ceb: [
          "Materyales sa panel: 12 mm plywood ang standard — gaan, magamit pag-usab 4–6 ka beses",
          "Gilapdon sa panel: kasagaran pareho sa usa ka lift height (200–300 mm) para sayon ibalhin",
          "Gitas-on sa panel: ipares sa gilapdon sa wall bay o gamita ang nag-overlap nga panels para sa mas taas nga mga bungbong",
          "Tie rods: moagi sa wall cavity aron ang mga nawong sa form magpabilin nga parallel ubos sa pressure sa pagpuno",
          "Spacers: nagpapadayon sa tie rods sa sakto nga gibag-on sa bungbong",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Lift Sequence",
        text_ceb: "Sunod-sunod nga Lift",
      },
      {
        type: "step",
        text: "Step 1 — Set the bottom course of formwork at slab level. Ensure it is plumb and the gap between panels equals your target wall thickness.",
        text_ceb:
          "Lakang 1 — Ibutang ang ubos nga linya sa formwork sa slab level. Siguradoha nga plumb kini ug ang gintang sa mga panel pareho sa target nga gibag-on sa bungbong.",
      },
      {
        type: "step",
        text: "Step 2 — Mix ricecrete in small batches. The mix should hold its shape when squeezed in your fist but not feel wet. Crumbly, not soupy.",
        text_ceb:
          "Lakang 2 — Sagola ang ricecrete sa gagmay nga batch. Ang sagol kinahanglan mogunit sa porma niini kung pug-on sa imong kamot pero dili basa. Murag buhangin, dili sabaw.",
      },
      {
        type: "step",
        text: "Step 3 — Pack the mix around the bamboo frame members in 100 mm layers, tamping firmly but not aggressively — you want density without crushing the aggregate.",
        text_ceb:
          "Lakang 3 — Ipuno ang sagol palibot sa mga miyembro sa bamboo frame sa 100 mm nga mga layer, tamping og maayo pero dili hait — gusto nimo og density nga dili mopigsa sa aggregate.",
      },
      {
        type: "step",
        text: "Step 4 — After 24 hours (or when the lift holds shape), strip the forms and set them for the next lift. Work continuously up the wall.",
        text_ceb:
          "Lakang 4 — Pagkahuman og 24 ka oras (o kung ang lift mogunit na sa porma), tangtanga ang forms ug ibutang para sa sunod nga lift. Padayon og trabaho pataas sa bungbong.",
      },
      {
        type: "step",
        text: "Step 5 — Leave the completed wall to cure for 4–6 weeks before applying lime render. Do not paint or seal prematurely — the wall must breathe.",
        text_ceb:
          "Lakang 5 — Pasagdi ang nahuman nga bungbong nga magcure sulod sa 4–6 ka semana sa dili pa ibutang ang lime render. Ayaw pintal o seal og sayo — kinahanglan moginhawa ang bungbong.",
      },
      {
        type: "tip",
        text: "In Philippine tropical humidity, curing is faster than in temperate climates. Check wall hardness at 2 weeks — it may be ready for render sooner.",
        text_ceb:
          "Sa tropikal nga humidity sa Pilipinas, mas paspas ang curing kaysa sa temperate climates. Susiha ang katig-a sa bungbong sa 2 ka semana — mahimong andam na kini para sa render og mas sayo.",
      },
      {
        type: "heading",
        level: 2,
        text: "What to Design in SketchUp",
        text_ceb: "Unsa ang Idisenyo sa SketchUp",
      },
      {
        type: "paragraph",
        text: "In the next lesson, you will model the formwork system in SketchUp. The goal is to produce a 3D model showing: wall panel layout, tie rod positions, lift sequence, and how formwork wraps around door and window openings. This model becomes your construction guide.",
        text_ceb:
          "Sa sunod nga leksyon, mag-model ka sa formwork system sa SketchUp. Ang tumong mao ang paghimo og 3D model nga nagpakita sa: layout sa wall panel, posisyon sa tie rod, lift sequence, ug kung giunsa ang formwork moguyod palibot sa mga pultahan ug bintana. Kini nga modelo mahimong imong giya sa construction.",
      },
    ],
  },
  {
    id: "b-lesson-2",
    title: "Wall Openings: Doors and Windows",
    title_ceb: "Mga Abierta sa Bungbong: Pultahan ug Bintana",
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
        items_ceb: [
          "Sabta kung unsa ang bucks ug ngano kinahanglan kini para sa mga abierta sa bungbong",
          "Pagtukod ug pag-instalar og lig-on nga buck frames para sa pultahan ug bintana",
          "Pagdisenyo og lintels aron madala ang load sa bungbong ibabaw sa mga abierta",
          "Pag-apply og waterproofing details sa mga sills ug jambs",
        ],
      },
      {
        type: "paragraph",
        text: "Creating openings in cast-in-place ricecrete walls requires 'bucks' — rigid frames built before casting that define the opening shape and provide a fixing surface for door and window frames. Planning and building bucks correctly is essential before any ricecrete is mixed.",
        text_ceb:
          "Ang paghimo og mga abierta sa cast-in-place ricecrete walls nagkinahanglan og 'bucks' — lig-on nga mga frame nga gitukod sa wala pa ang casting nga nagtakda sa porma sa abierta ug naghatag og fixing surface para sa door ug window frames. Ang saktong pagplano ug pagtukod sa bucks importante sa dili pa magsagol og ricecrete.",
      },
      {
        type: "heading",
        level: 2,
        text: "What Is a Buck?",
        text_ceb: "Unsa ang Buck?",
      },
      {
        type: "paragraph",
        text: "A buck is a rigid frame — typically bamboo or timber — built to the exact size of the door or window opening. It is installed on the foundation or slab before the ricecrete is cast around it. The buck holds the opening shape during casting and provides a nailing/screwing surface for the final door or window frame.",
        text_ceb:
          "Ang buck usa ka lig-on nga frame — kasagaran bamboo o kahoy — nga gitukod sa eksakto nga gidak-on sa abierta sa pultahan o bintana. Gi-instalar kini sa pundasyon o slab sa dili pa ang ricecrete i-cast palibot niini. Ang buck naggunitan sa porma sa abierta panahon sa casting ug naghatag og lansangan/screwing surface para sa katapusan nga door o window frame.",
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
        items_ceb: [
          "Gilapdon sa buck: gilapdon sa door o window frame + 10–15 mm clearance sa matag kilid",
          "Giladmon sa buck: pareho gyud sa gibag-on sa imong bungbong",
          "Materyales sa buck: bamboo, hardwood, o recycled nga kahoy — kinahanglan lig-on ug kwadrado",
          "Lintel: usa ka horizontal nga miyembro nga nagaspan ibabaw sa abierta kinahanglan modala sa bungbong sa ibabaw; bamboo beam o reinforced concrete lintel",
          "Sill: ang ubos sa mga abierta sa bintana nagkinahanglan og waterproof sill detail",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Building and Installing Bucks",
        text_ceb: "Pagtukod ug Pag-instalar og Bucks",
      },
      {
        type: "step",
        text: "Step 1 — Measure and cut your buck pieces to match the opening dimensions plus clearance. The buck depth must equal your full wall thickness.",
        text_ceb:
          "Lakang 1 — Sukda ug putla ang imong mga piraso sa buck aron mopareho sa gidak-on sa abierta plus clearance. Ang giladmon sa buck kinahanglan pareho sa tibuok gibag-on sa bungbong.",
      },
      {
        type: "step",
        text: "Step 2 — Assemble the buck frame with rigid joints — screwed, bolted, or lashed depending on material. The frame must be perfectly square and strong enough to resist tamping pressure.",
        text_ceb:
          "Lakang 2 — I-assemble ang buck frame gamit ang lig-on nga mga joints — screwed, bolted, o gi-lash depende sa materyales. Ang frame kinahanglan perpekto nga kwadrado ug igo ang kalig-on aron mosukol sa tamping pressure.",
      },
      {
        type: "step",
        text: "Step 3 — Install the buck in position on the stem wall or slab, braced plumb and level. Secure it to the structural frame (bamboo posts) so it cannot shift during casting.",
        text_ceb:
          "Lakang 3 — I-instalar ang buck sa posisyon ibabaw sa stem wall o slab, gi-brace nga plumb ug level. Iseguro kini sa structural frame (bamboo posts) aron dili molihok panahon sa casting.",
      },
      {
        type: "step",
        text: "Step 4 — Build the lintel — a bamboo beam or concrete lintel spanning across the top of the opening, bearing onto the posts on each side. The lintel carries the weight of the wall above the opening.",
        text_ceb:
          "Lakang 4 — Tukora ang lintel — usa ka bamboo beam o concrete lintel nga mospan sa ibabaw sa abierta, nagapatong sa mga poste sa matag kilid. Ang lintel nagdala sa gibug-aton sa bungbong ibabaw sa abierta.",
      },
      {
        type: "tip",
        text: "Wrap the buck faces that contact the ricecrete with plastic sheet or apply a release agent — this makes stripping easier and prevents the lime from bonding to the wood.",
        text_ceb:
          "Putos-a ang mga nawong sa buck nga mae-contact sa ricecrete og plastic sheet o mag-apply og release agent — makapadali kini sa pagtangtang ug makapugong sa lime nga dili mo-bond sa kahoy.",
      },
    ],
  },
]

const placeholderLessons: Lesson[] = [
  {
    id: "b-lesson-3",
    title: "Building Formwork Panels",
    title_ceb: "Pagtukod og Formwork Panels",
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
        items_ceb: [
          "Pagpili sa sakto nga plywood grade ug gibag-on para sa magamit pag-usab nga panels",
          "I-size ang panels aron mopareho sa imong lift height ug gilapdon sa wall bay",
          "Pagtukod og stiffened panels gamit ang battens ug tie rod system",
          "Pag-apply og release agents ug pagmintinar sa panels para sa 20+ ka pagbalik-gamit",
        ],
      },
      {
        type: "youtube",
        videoId: "w9tgILK8TH0",
        title: "Suggested Video: DIY Hempcrete Wall System Tutorial",
        title_ceb: "Gisugyot nga Video: DIY Hempcrete Wall System Tutorial",
        caption: "The Off Grid Guru walks through building a complete hempcrete formwork system from scratch — panel construction, bracing, and setup. The same formwork approach works for ricecrete.",
        caption_ceb: "Gipakita sa The Off Grid Guru ang pagtukod og kompleto nga hempcrete formwork system gikan sa wala — panel construction, bracing, ug setup. Pareho nga formwork approach ang magamit sa ricecrete.",
      },
      {
        type: "paragraph",
        text: "Good formwork is the difference between a smooth, plumb ricecrete wall and a wavy, uneven mess that needs extensive patching. In this lesson you will learn to build reusable formwork panels that are stiff, easy to handle, and designed for repeated assembly and stripping across many lifts and many wall bays.",
        text_ceb:
          "Ang maayo nga formwork mao ang kalahian tali sa usa ka hamis, plumb nga ricecrete wall ug usa ka balud-balud, dili patas nga resulta nga nagkinahanglan og daghang patching. Niini nga leksyon matun-an nimo ang pagtukod og reusable formwork panels nga lig-on, sayon gunitan, ug gidisenyo para sa balik-balik nga pag-assemble ug pagtangtang sa daghang lifts ug wall bays.",
      },
      {
        type: "heading",
        level: 2,
        text: "Plywood Selection",
        text_ceb: "Pagpili og Plywood",
      },
      {
        type: "paragraph",
        text: "Marine-grade plywood (12 mm thickness) is the standard panel face material. It resists moisture from the wet ricecrete mix, maintains flatness through repeated use, and can be cut to any panel size. Ordinary interior plywood will delaminate after 2–3 uses. The extra cost of marine-grade pays for itself within the first wall — you will reuse these panels dozens of times.",
        text_ceb:
          "Marine-grade plywood (12 mm gibag-on) mao ang standard nga materyales sa panel face. Makasukol kini sa basa gikan sa wet ricecrete mix, nagmintinar og katapan pinaagi sa balik-balik nga paggamit, ug mahimong maputol sa bisan unsa nga gidak-on sa panel. Ang ordinaryo nga interior plywood mag-delaminate human sa 2–3 ka paggamit. Ang dugang gastos sa marine-grade mobayad sa iyang kaugalingon sulod sa unang bungbong — mogamit ka niini og kapila-pila.",
      },
      {
        type: "list",
        items: [
          "Thickness: 12 mm minimum — 15 mm for panels wider than 1.2 m",
          "Grade: marine-grade or exterior-grade (BWP — boiling water proof) plywood",
          "Standard sheet size in the Philippines: 4 × 8 feet (1220 × 2440 mm) — cut to your panel dimensions",
          "Avoid: ordinary interior ply, MDF, or particle board — these fail rapidly when exposed to moisture",
        ],
        items_ceb: [
          "Gibag-on: 12 mm minimum — 15 mm para sa panels nga mas lapad sa 1.2 m",
          "Grade: marine-grade o exterior-grade (BWP — boiling water proof) plywood",
          "Standard sheet size sa Pilipinas: 4 × 8 feet (1220 × 2440 mm) — putla sa imong panel dimensions",
          "Likayi: ordinaryo nga interior ply, MDF, o particle board — dali ra kini mapakyas kung naigo sa basa",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Panel Dimensions",
        text_ceb: "Mga Dimensyon sa Panel",
      },
      {
        type: "paragraph",
        text: "Panel size is driven by two factors: lift height and wall bay width. A standard lift height of 250–300 mm keeps packing effort manageable and allows easy stripping. Panel width should match your typical wall bay (usually 1.0–1.5 m between bamboo posts). Overlapping panels can cover longer bays.",
        text_ceb:
          "Ang gidak-on sa panel ginadribo sa duha ka factor: lift height ug gilapdon sa wall bay. Ang standard lift height nga 250–300 mm nagmintinar nga madumala ang paningkamot sa pagpuno ug nagpapadali sa pagtangtang. Ang gilapdon sa panel kinahanglan mopareho sa imong kasagaran nga wall bay (kasagaran 1.0–1.5 m tali sa bamboo posts). Ang nag-overlap nga panels makatabon sa mas tag-as nga mga bays.",
      },
      {
        type: "list",
        items: [
          "Recommended panel height: 300 mm (matches one standard lift)",
          "Recommended panel width: 1200–1500 mm (one standard bay width)",
          "For longer bays: use overlapping panels with 100 mm overlap, clamped together",
          "Make all panels identical dimensions for interchangeability across the build",
        ],
        items_ceb: [
          "Girekomenda nga gitas-on sa panel: 300 mm (kapareho sa usa ka standard lift)",
          "Girekomenda nga gilapdon sa panel: 1200–1500 mm (usa ka standard bay width)",
          "Para sa mas taas nga bays: gamita ang nag-overlap nga panels gamit og 100 mm overlap, gi-clamp nga magkauban",
          "Himoa ang tanang panels pareho og gidak-on para sa interchangeability sa tibuok build",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Stiffener Framing",
        text_ceb: "Stiffener Framing",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m4/formwork-panel.jpg",
        alt: "Hempcrete being hand-placed into formwork around a central softwood timber frame, showing the bio-aggregate packed between plywood form panels with the structural posts visible",
        alt_ceb:
          "Hempcrete nga gi-hand-place sa formwork palibot sa sentro nga softwood timber frame, nagpakita sa bio-aggregate nga gi-pack tali sa plywood form panels nga makita ang structural posts",
        caption: "Hand-placed hempcrete cast around a structural frame — ricecrete uses the same technique: pack the mix into formwork in layers around the bamboo frame, then tamp firm (image: The Last Straw)",
        caption_ceb:
          "Hand-placed hempcrete gi-cast palibot sa structural frame — ang ricecrete naggamit sa pareho nga teknik: ipuno ang sagol sa formwork sa mga layer palibot sa bamboo frame, dayon tamping og maayo (hulagway: The Last Straw)",
        size: "md",
        layout: "float-right",
      },
      {
        type: "paragraph",
        text: "The plywood face alone will flex under tamping pressure. Stiffen each panel by screwing 50 × 50 mm timber battens across the back face. These stiffeners keep the panel flat and prevent the plywood from bowing inward during packing.",
        text_ceb:
          "Ang plywood face ra ang molukot ubos sa tamping pressure. Palig-ona ang matag panel pinaagi sa pag-screw og 50 × 50 mm timber battens sa luyo. Kini nga mga stiffeners nagmintinar sa panel nga patag ug nagpugong sa plywood nga dili mo-bow paingon sa sulod panahon sa pagpuno.",
      },
      {
        type: "list",
        items: [
          "Batten size: 50 × 50 mm (2 × 2 inch) softwood timber",
          "Spacing: 300 mm centres across the panel width (horizontal orientation)",
          "Attachment: countersunk wood screws from the plywood face into the battens — do not use nails (they loosen with repeated use)",
          "Prime exposed timber with a coat of linseed oil to protect against moisture",
        ],
        items_ceb: [
          "Gidak-on sa batten: 50 × 50 mm (2 × 2 inch) softwood timber",
          "Espasyo: 300 mm centres sa gilapdon sa panel (horizontal orientation)",
          "Pagkabit: countersunk wood screws gikan sa plywood face ngadto sa battens — ayaw gamita ang mga lansang (nagluag kini sa balik-balik nga paggamit)",
          "I-prime ang exposed timber gamit og coat sa linseed oil aron mapanalipdan batok sa basa",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Tie Rod System",
        text_ceb: "Tie Rod System",
      },
      {
        type: "paragraph",
        text: "Tie rods pass through the wall cavity to hold the two opposing panels at the correct spacing (your wall thickness — typically 250 mm). Without tie rods, packing pressure will push the panels apart and your wall will be too thick or uneven.",
        text_ceb:
          "Ang tie rods moagi sa wall cavity aron gunitan ang duha ka nag-atubang nga panels sa sakto nga espasyo (gibag-on sa imong bungbong — kasagaran 250 mm). Kung walay tie rods, ang packing pressure motulod sa mga panel palayo ug ang imong bungbong mahimong sobra ka baga o dili patas.",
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
        items_ceb: [
          "Materyales sa rod: 6 mm threaded steel rod giputol sa gibag-on sa bungbong + 100 mm (para sa nuts ug washers sa duha ka kilid)",
          "Espasyo: 600 mm centres sa horizontal ug sa ibabaw ug ubos sa matag panel",
          "Washers: gamita ang dagko nga flat washers (50 mm diameter) aron ipakaylap ang load sa plywood face",
          "Spacer tubes: isuot ang PVC pipe sleeve (interior diameter gamay ra nga mas dako sa 6 mm) ibabaw sa matag rod sulod sa cavity aron matakda ang eksakto nga gibag-on sa bungbong ug makapadali sa pagtangtang sa rod pagkahuman sa casting",
          "Pagkahuman sa pagtangtang: kuhaa ang mga rod gikan sa ubos, ihulbot ang spacer tubes. Ang gagmay nga mga lungag sa bungbong magaayo ra sa ilang kaugalingon panahon sa pag-render",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Release Agent",
        text_ceb: "Release Agent",
      },
      {
        type: "paragraph",
        text: "Apply a release agent to the panel face before every pour. This prevents the ricecrete from bonding to the plywood and allows clean stripping without damaging the wall surface or the panel.",
        text_ceb:
          "Mag-apply og release agent sa panel face sa dili pa ang matag pagbubo. Makapugong kini sa ricecrete nga dili mo-bond sa plywood ug nagpapadali sa limpyo nga pagtangtang nga dili makadaot sa nawong sa bungbong o sa panel.",
      },
      {
        type: "list",
        items: [
          "Best option: commercial form release oil (available at construction supply stores)",
          "Budget option: cooking oil (coconut oil works well) applied with a brush or rag",
          "Apply a thin, even coat — too much oil will stain the wall surface",
          "Reapply before every single lift — never skip this step",
        ],
        items_ceb: [
          "Pinakamaayo nga opsyon: commercial form release oil (mapalit sa construction supply stores)",
          "Budget opsyon: cooking oil (coconut oil maayo kaayo) iapply gamit og brush o trapo",
          "I-apply ang nipis, patas nga coat — ang sobra nga oil magamantsa sa nawong sa bungbong",
          "I-apply pag-usab sa dili pa ang matag lift — ayaw gyud skipa kini nga lakang",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Assembly Sequence",
        text_ceb: "Sunod-sunod sa Pag-assemble",
      },
      {
        type: "step",
        text: "Cut plywood sheets to your standard panel dimensions (e.g., 1200 × 300 mm).",
        text_ceb: "Putla ang plywood sheets sa imong standard panel dimensions (pananglitan, 1200 × 300 mm).",
      },
      {
        type: "step",
        text: "Screw stiffener battens across the back face at 300 mm centres using countersunk screws.",
        text_ceb:
          "I-screw ang stiffener battens sa luyo sa panel sa 300 mm centres gamit ang countersunk screws.",
      },
      {
        type: "step",
        text: "Drill tie rod holes through the plywood (and battens if aligned) at 600 mm horizontal spacing, 50 mm from top and bottom edges.",
        text_ceb:
          "Mag-drill og tie rod holes sa plywood (ug battens kung nag-align) sa 600 mm horizontal spacing, 50 mm gikan sa ibabaw ug ubos nga mga daplin.",
      },
      {
        type: "step",
        text: "Sand any rough edges and apply linseed oil to all timber surfaces. Apply form release oil to the plywood face.",
        text_ceb:
          "I-sand ang bisan unsa nga rough edges ug i-apply ang linseed oil sa tanang timber surfaces. I-apply ang form release oil sa plywood face.",
      },
      {
        type: "step",
        text: "Test-assemble a pair of panels with tie rods and spacer tubes. Verify the cavity width equals your target wall thickness (250 mm). Adjust spacer tube length if needed.",
        text_ceb:
          "Test-assemble ang usa ka pares sa panels gamit ang tie rods ug spacer tubes. Siguradoha nga ang gilapdon sa cavity pareho sa target wall thickness (250 mm). Adjustaha ang gitas-on sa spacer tube kung kinahanglan.",
      },
      {
        type: "heading",
        level: 2,
        text: "Panel Storage and Maintenance",
        text_ceb: "Pagtipig ug Pagmintinar sa Panel",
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
        items_ceb: [
          "Tipigi ang panels nga patag, gi-stack nga nag-atubang ang mga nawong gamit ang spacers taliwala aron mapugngan ang pag-warp",
          "Ibutang sa silong ug wala sa yuta — ang basa maka-warp sa plywood ug makadunot sa timber stiffeners",
          "Pagkahuman sa matag paggamit: kiskisa ang bisan unsa nga napilit nga ricecrete, i-apply pag-usab ang release agent sa dili pa tipigan",
          "I-inspeksyon sa dili pa ang matag paggamit: ilisan ang bisan unsa nga panels nga nag-delaminate ang plywood o naluag ang stiffeners",
          "Maayo nga namintinar nga marine plywood panels molungtad og 20–30 ka paggamit sa dili pa kinahanglan ilisan",
        ],
      },
      {
        type: "tip",
        text: "Build a few extra panels beyond what one wall bay needs. Having spare panels means you can start the next lift while the previous one is still firming up — this speeds up your casting significantly.",
        text_ceb:
          "Pagtukod og pipila ka extra panels lapas sa gikinahanglan sa usa ka wall bay. Ang pagkadunay spare panels nagpasabot nga makasugod ka sa sunod nga lift samtang ang nag-una nagalig-on pa — makapadali kini sa imong casting og dako.",
      },
    ],
  },
  {
    id: "b-lesson-4",
    title: "Reinforcement in Ricecrete Walls",
    title_ceb: "Reinforcement sa Ricecrete Walls",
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
        items_ceb: [
          "Ilhi kung asa kinahanglan ang reinforcement: mga eskina, mga abierta, ug tag-as nga bungbong",
          "Pag-andam ug pagbutang og bamboo strip reinforcement sa horizontal courses",
          "Pag-instalar og wire mesh palibot sa mga abierta sa pultahan ug bintana",
          "Paghimo og maayo nga koneksyon tali sa ricecrete infill ug bamboo frame",
        ],
      },
      {
        type: "youtube",
        videoId: "NicHGf1jByc",
        title: "Suggested Video: No Bricks, No Problem — Building Strong Walls with Hemp and Lime",
        title_ceb: "Gisugyot nga Video: Walay Brick, Walay Problema — Pagtukod og Lig-on nga Bungbong gamit ang Hemp ug Lime",
        caption: "The Low Carbon Project shows how hemp-lime walls are reinforced and constructed in a timber frame — demonstrating the same reinforcement principles used in ricecrete walls.",
        caption_ceb: "Gipakita sa The Low Carbon Project kung giunsa ang hemp-lime walls gi-reinforce ug gitukod sulod sa timber frame — nagpakita sa parehong reinforcement principles nga gigamit sa ricecrete walls.",
      },
      {
        type: "paragraph",
        text: "Ricecrete is an infill material — it insulates and encloses, but on its own it has very low tensile strength. In most of your wall, the bamboo frame handles all structural loads and the ricecrete simply fills the space between posts. However, certain locations in the wall need additional reinforcement to prevent cracking, improve connection to the frame, and handle localized stresses. This lesson covers when, where, and how to add reinforcement to your ricecrete walls.",
        text_ceb:
          "Ang ricecrete usa ka infill material — nag-insulate ug nagsira, pero sa iyang kaugalingon gamay ra kaayo ang tensile strength niini. Sa kadaghanan sa imong bungbong, ang bamboo frame nagdumala sa tanang structural loads ug ang ricecrete nagpuno lang sa espasyo tali sa mga poste. Apan, adunay piho nga mga lokasyon sa bungbong nga nagkinahanglan og dugang reinforcement aron mapugngan ang pag-crack, mapauswag ang koneksyon sa frame, ug madumala ang localized stresses. Kini nga leksyon nagtabon kung kanus-a, asa, ug giunsa pagdugang og reinforcement sa imong ricecrete walls.",
      },
      {
        type: "heading",
        level: 2,
        text: "When Reinforcement Is Needed",
        text_ceb: "Kanus-a Kinahanglan ang Reinforcement",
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
        items_ceb: [
          "Mga eskina: kung asa nagtagbo ang duha ka bungbong sa 90° — ang junction usa ka stress concentration point",
          "Palibot sa mga abierta: ang door ug window frames nagmugna og stress risers sa ilang mga eskina",
          "Tag-as nga bungbong: ang wall bays nga molapas sa 2.4 m ang gitas-on makabenepisyo sa horizontal reinforcement sa tunga-tunga",
          "Exposed nga bungbong: ang exterior walls nga naigo sa wind pressure mahimong nagkinahanglan og mesh para sa surface integrity",
          "Connection zones: kung asa nagtagbo ang ricecrete infill sa bamboo frame members",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Bamboo Strip Reinforcement",
        text_ceb: "Bamboo Strip Reinforcement",
      },
      {
        type: "paragraph",
        text: "Split bamboo laths (strips) are the most accessible and sustainable reinforcement option. They are strong in tension, flexible enough to bend around corners, and bond well with the lime matrix. Use them for horizontal courses, corner reinforcement, and around openings.",
        text_ceb:
          "Ang mga sinibak nga bamboo laths (strips) mao ang pinakasayon makuha ug pinakamapadayon nga reinforcement option. Kusog kini sa tension, flexible nga igo aron mo-bend palibot sa mga eskina, ug maayo og bond sa lime matrix. Gamita kini para sa horizontal courses, corner reinforcement, ug palibot sa mga abierta.",
      },
      {
        type: "step",
        text: "Split mature bamboo culms into strips approximately 20–30 mm wide and 5–8 mm thick. Use a sharp machete or splitting tool. Remove the hard outer skin with a drawknife for better lime adhesion.",
        text_ceb:
          "Sibaka ang hamtong nga bamboo culms ngadto sa mga strip nga mga 20–30 mm ang gilapdon ug 5–8 mm ang gibag-on. Gamita ang hait nga sundang o splitting tool. Tangtanga ang gahi nga panggawas nga panit gamit og drawknife para sa mas maayo nga lime adhesion.",
      },
      {
        type: "step",
        text: "Soak strips in borax-boric acid solution for 48 hours to prevent insect attack within the wall.",
        text_ceb:
          "Ituslob ang mga strip sa borax-boric acid solution sulod sa 48 ka oras aron mapugngan ang atake sa mga insekto sulod sa bungbong.",
      },
      {
        type: "step",
        text: "Place strips horizontally in the wall during casting — lay them into the ricecrete at every third or fourth lift (approximately every 900–1200 mm of wall height). Overlap strip ends by at least 300 mm.",
        text_ceb:
          "Ibutang ang mga strip nga horizontal sa bungbong panahon sa casting — ipatong kini sa ricecrete sa matag ikatulo o ikaupat nga lift (mga 900–1200 mm sa gitas-on sa bungbong). Mag-overlap og labing menos 300 mm sa dulo sa mga strip.",
      },
      {
        type: "step",
        text: "At corners, bend strips around the corner and extend at least 400 mm into each wall. Use two strips in opposite directions for a cross pattern.",
        text_ceb:
          "Sa mga eskina, bali-a ang mga strip palibot sa eskina ug i-extend og labing menos 400 mm paingon sa matag bungbong. Gamita ang duha ka strip sa magkasukwahi nga direksyon para sa cross pattern.",
      },
      {
        type: "heading",
        level: 2,
        text: "Wire Mesh Reinforcement",
        text_ceb: "Wire Mesh Reinforcement",
      },
      {
        type: "paragraph",
        text: "Galvanized welded wire mesh provides uniform two-directional reinforcement across larger wall areas. It is particularly useful around door and window openings where cracking stresses concentrate. Use lightweight mesh — heavy reinforcement is unnecessary for ricecrete infill.",
        text_ceb:
          "Ang galvanized welded wire mesh naghatag og uniform two-directional reinforcement sa mas dagko nga mga erya sa bungbong. Labi kini nga mapuslanon palibot sa mga abierta sa pultahan ug bintana kung asa nagkonsentrar ang cracking stresses. Gamita ang lightweight mesh — ang bug-at nga reinforcement dili kinahanglan para sa ricecrete infill.",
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
        items_ceb: [
          "Klase sa mesh: galvanized welded wire mesh, 50 × 50 mm grid, 2–3 mm wire diameter",
          "Pagbutang: i-embed ang mesh sa sentro sa gibag-on sa bungbong — gamita ang gagmay nga spacers aron magpabilin kini sa sentro",
          "Palibot sa mga abierta: i-extend ang mesh og labing menos 300 mm lapas sa tanang eskina sa abierta",
          "Overlap: minimum 100 mm overlap kung asa nagtagbo ang mesh sheets, giseguro og tie wire",
          "Putla ang mesh gamit og tin snips ug pagsul-ob og gwantes — hait ang putol nga mga dulo sa wire",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Connection to the Bamboo Frame",
        text_ceb: "Koneksyon sa Bamboo Frame",
      },
      {
        type: "paragraph",
        text: "The ricecrete infill must grip the bamboo frame to prevent separation and cracking along the frame-infill boundary. Without positive connection, the wall can pull away from posts during temperature changes or building settlement.",
        text_ceb:
          "Ang ricecrete infill kinahanglan mogunit sa bamboo frame aron mapugngan ang pagbulag ug pag-crack sa dapit sa frame-infill boundary. Kung walay maayo nga koneksyon, ang bungbong mahimong mobulag gikan sa mga poste panahon sa pag-usab sa temperatura o settlement sa bilding.",
      },
      {
        type: "list",
        items: [
          "Bamboo lath ties: nail or screw short bamboo lath pieces (200 mm long) horizontally into bamboo posts at 400 mm vertical spacing. These laths protrude into the wall cavity and become embedded in the ricecrete",
          "Wire ties: wrap galvanized wire around the bamboo post in a spiral, with protruding loops every 300 mm that anchor into the ricecrete",
          "Score the bamboo post surface with a rasp or coarse sandpaper at the wall zone to improve mechanical bond",
        ],
        items_ceb: [
          "Bamboo lath ties: ilansang o i-screw ang mga mubo nga piraso sa bamboo lath (200 mm ang gitas-on) nga horizontal sa bamboo posts sa 400 mm vertical spacing. Kini nga mga lath molusot paingon sa wall cavity ug ma-embed sa ricecrete",
          "Wire ties: putos-a ang galvanized wire palibot sa bamboo post sa spiral, gamit ang protruding loops matag 300 mm nga nag-angkla sa ricecrete",
          "Iskora ang nawong sa bamboo post gamit og rasp o coarse sandpaper sa wall zone aron mapauswag ang mechanical bond",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Lintel Reinforcement",
        text_ceb: "Lintel Reinforcement",
      },
      {
        type: "paragraph",
        text: "Above every door and window opening, you need a lintel — a horizontal member that carries the weight of the wall above the opening. In a bamboo-ricecrete system, the bamboo beam usually serves as the lintel. However, if the ricecrete wall extends above the beam, add additional reinforcement.",
        text_ceb:
          "Ibabaw sa matag abierta sa pultahan ug bintana, nagkinahanglan ka og lintel — usa ka horizontal nga miyembro nga nagdala sa gibug-aton sa bungbong ibabaw sa abierta. Sa bamboo-ricecrete system, ang bamboo beam kasagaran nagserbisyo isip lintel. Apan, kung ang ricecrete wall mo-extend ibabaw sa beam, pagdugang og dugang reinforcement.",
      },
      {
        type: "list",
        items: [
          "Minimum lintel extension: 200 mm past each side of the opening",
          "Bamboo strip lintel: two parallel bamboo strips across the opening, tied to the frame with wire",
          "Mesh lintel: a strip of wire mesh extending 300 mm past the opening on each side, at the top of the opening",
          "Never cast ricecrete above an opening without a lintel — it will crack and sag under its own weight",
        ],
        items_ceb: [
          "Minimum lintel extension: 200 mm lapas sa matag kilid sa abierta",
          "Bamboo strip lintel: duha ka parallel bamboo strips tabok sa abierta, gihigot sa frame gamit og wire",
          "Mesh lintel: usa ka strip sa wire mesh nga mo-extend og 300 mm lapas sa abierta sa matag kilid, sa ibabaw sa abierta",
          "Ayaw gyud og cast og ricecrete ibabaw sa abierta kung walay lintel — mabuak ug mag-sag kini ubos sa kaugalingon niyang gibug-aton",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Reinforcement Placement During Casting",
        text_ceb: "Pagbutang sa Reinforcement Panahon sa Casting",
      },
      {
        type: "paragraph",
        text: "Plan your reinforcement placement before you start casting. All reinforcement must be positioned as the wall goes up — you cannot add it after the fact. Prepare and cut all strips, mesh, and ties before mix day.",
        text_ceb:
          "Planoha ang pagbutang sa imong reinforcement sa dili pa ka magsugod og casting. Tanang reinforcement kinahanglan ibutang samtang nagataas ang bungbong — dili na nimo kini madugang pagkahuman. Pag-andam ug putol sa tanang strips, mesh, ug ties sa dili pa ang adlaw sa pagsagol.",
      },
      {
        type: "tip",
        text: "Create a simple reinforcement schedule drawing that shows the location of every strip, mesh panel, and frame tie for each wall bay. Tape it to the formwork as a reference during casting so nothing gets missed in the pressure of pouring day.",
        text_ceb:
          "Paghimo og simple nga reinforcement schedule drawing nga nagpakita sa lokasyon sa matag strip, mesh panel, ug frame tie para sa matag wall bay. I-tape kini sa formwork isip reference panahon sa casting aron walay makalimtan sa pressure sa adlaw sa pagbubo.",
      },
      {
        type: "warning",
        text: "Do not over-reinforce ricecrete walls. Excessive mesh or steel disrupts the lime matrix, creates moisture traps, and can cause localized cracking rather than preventing it. Ricecrete is a flexible, breathable system — minimal, well-placed reinforcement is better than heavy steel.",
        text_ceb:
          "Ayaw og sobra-sobra og reinforcement sa ricecrete walls. Ang sobra nga mesh o steel nagaguba sa lime matrix, nagmugna og moisture traps, ug mahimong makapahinungdan sa localized cracking imbes nga mapugngan kini. Ang ricecrete usa ka flexible, breathable system — ang minimal, maayo og pagkabutang nga reinforcement mas maayo kaysa bug-at nga bakal.",
      },
    ],
  },
  {
    id: "b-lesson-5",
    title: "Cast-in-Place Construction Sequence",
    title_ceb: "Cast-in-Place Construction Sequence",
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
        items_ceb: [
          "Kumpletoha ang pre-casting checklist sa dili pa ang adlaw sa pagsagol",
          "Sunda ang adlaw-adlaw nga strip–inspeksyon–reposisyon casting cycle",
          "Ibutang ang reinforcement sa sakto nga lift intervals",
          "Dumala ang curing conditions sulod sa 4–6 ka semana hangtod full strength",
          "Likayi ang unom ka pinakakomun nga sayop sa casting",
        ],
      },
      {
        type: "youtube",
        videoId: "cm23l_VLyp4",
        title: "Suggested Video: Hemp Concrete Walls (R30 + Fireproof) — Matt Risinger",
        title_ceb: "Gisugyot nga Video: Hemp Concrete Walls (R30 + Fireproof) — Matt Risinger",
        caption: "Builder Matt Risinger documents a full cast-in-place hempcrete wall construction from formwork setup through mixing, packing, stripping, and finishing — the complete construction sequence.",
        caption_ceb: "Gidokumento sa builder nga si Matt Risinger ang tibuok cast-in-place hempcrete wall construction gikan sa formwork setup hangtod sa pagsagol, pag-pack, pagtangtang, ug pag-finish — ang kompleto nga construction sequence.",
      },
      {
        type: "paragraph",
        text: "This lesson walks you through the complete day-by-day process of casting a ricecrete wall from bottom to top. It ties together everything you have learned about mix design, formwork, and reinforcement into a practical construction sequence. Follow this sequence and you will produce a solid, well-finished wall on your first attempt.",
        text_ceb:
          "Kini nga leksyon mag-guide nimo sa kompletong adlaw-adlaw nga proseso sa pag-cast og ricecrete wall gikan sa ubos hangtod sa ibabaw. Gihiusa niini ang tanan nga natunan nimo bahin sa mix design, formwork, ug reinforcement ngadto sa praktikal nga construction sequence. Sunda kini nga sequence ug makahimo ka og lig-on, maayo og pagkahuman nga bungbong sa imong unang pagsulay.",
      },
      {
        type: "heading",
        level: 2,
        text: "Before You Start: Pre-Casting Checklist",
        text_ceb: "Sa Dili Pa Ka Magsugod: Pre-Casting Checklist",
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
        items_ceb: [
          "Bamboo structural frame bug-os na nga natukod, na-brace, ug na-inspeksyon",
          "Stem wall ug DPC (damp-proof course) anaa na sa lugar — ang ricecrete dili gyud moduol sa yuta",
          "Tanang door ug window bucks na-instalar, level, ug na-brace",
          "Frame connection ties (bamboo laths o wire wraps) na-instalar sa tanang poste",
          "Reinforcement strips ug mesh naputol na, natambalan, ug andam na",
          "Formwork panels na-assemble, na-test, ug na-apply-an og release agent",
          "Tahop sa humay, lime, ug tubig anaa sa site sa igo nga kantidad (plus 10% sobra)",
          "PPE andam: gwantes, proteksyon sa mata, dust masks para sa mixing crew",
          "Weather forecast nasusi — ayaw pagsugod og casting kung gipaabut ang kusog nga ulan sulod sa 24 ka oras",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Day 0 (Setup and First Lift)",
        text_ceb: "Adlaw 0 (Setup ug Unang Lift)",
      },
      {
        type: "step",
        text: "Morning: Install formwork panels for Lift 1. Set panels on both sides of the wall bay, resting on the stem wall. Insert tie rods with spacer tubes. Check plumb with a spirit level and adjust by shimming under the panel base. Apply release agent.",
        text_ceb:
          "Buntag: I-instalar ang formwork panels para sa Lift 1. Ibutang ang panels sa duha ka kilid sa wall bay, nagtungtong sa stem wall. Isulod ang tie rods gamit ang spacer tubes. Susiha ang plumb gamit og spirit level ug adjustaha pinaagi sa shimming sa ilawom sa base sa panel. I-apply ang release agent.",
      },
      {
        type: "step",
        text: "Mid-morning: Mix ricecrete in small batches (one wheelbarrow load at a time). Use the standard ratio: 8 parts rice husks : 1 part hydrated lime : ~1.5 parts water (by volume). Perform the squeeze test on every batch — the mix holds its shape in your fist but your hand is not wet.",
        text_ceb:
          "Katunga sa buntag: Sagola ang ricecrete sa gagmay nga batch (usa ka wheelbarrow load matag higayon). Gamita ang standard ratio: 8 ka bahin tahop sa humay : 1 ka bahin hydrated lime : ~1.5 ka bahin tubig (by volume). Buhata ang squeeze test sa matag batch — ang sagol mogunit sa porma niini sa imong kamot pero dili basa ang imong kamot.",
      },
      {
        type: "step",
        text: "Pack ricecrete into the formwork cavity in 100 mm layers. After each 100 mm layer, tamp firmly with a flat wooden tamper. Press evenly — do not pound aggressively. Work around bamboo posts carefully, packing fully on all sides. If reinforcement strips are required at this height, place them now.",
        text_ceb:
          "Ipuno ang ricecrete sa formwork cavity sa 100 mm nga mga layer. Pagkahuman sa matag 100 mm layer, tamping og maayo gamit og patag nga kahoy nga tamper. Pindota og patas — ayaw og hait nga pagdukdok. Pagtrabaho palibot sa bamboo posts og maampingon, pagpuno og bug-os sa tanang kilid. Kung nagkinahanglan og reinforcement strips sa kini nga gitas-on, ibutang kini karon.",
      },
      {
        type: "step",
        text: "Fill the formwork to the top (300 mm lift height). Level the top surface with a straight edge. Leave the formwork in place.",
        text_ceb:
          "Pun-a ang formwork hangtod sa ibabaw (300 mm lift height). Pataga ang ibabaw gamit og straight edge. Pasagdi ang formwork nga naa sa lugar.",
      },
      {
        type: "heading",
        level: 2,
        text: "Day 1 (Strip and Second Lift)",
        text_ceb: "Adlaw 1 (Pagtangtang ug Ikaduhang Lift)",
      },
      {
        type: "step",
        text: "Morning: Check Lift 1 firmness. Press the top surface with your thumb — it should resist without collapsing. If the surface is still soft, wait another few hours. Once firm, carefully strip the formwork: remove tie rod nuts and washers, pull tie rods from below, and gently remove panels. Do not lever against the wall.",
        text_ceb:
          "Buntag: Susiha ang katig-a sa Lift 1. Pindota ang ibabaw gamit ang imong kumagko — kinahanglan mosukol kini nga dili malumpag. Kung humok pa ang nawong, paghulat og pipila ka oras. Kung lig-on na, maampingon nga tangtanga ang formwork: kuhaa ang tie rod nuts ug washers, ibta ang tie rods gikan sa ubos, ug hinay-hinay nga tangtanga ang panels. Ayaw og lever batok sa bungbong.",
      },
      {
        type: "step",
        text: "Inspect the stripped lift: look for voids, soft corners, or surface defects. Minor voids can be filled with a damp ricecrete patch pressed in by hand. Major defects (large voids, wall not plumb) must be addressed before proceeding — it is easier to fix now than after the wall is complete.",
        text_ceb:
          "I-inspeksyon ang natangtang nga lift: pangitag mga lungag, humok nga mga eskina, o mga depekto sa nawong. Ang gagmay nga mga lungag mahimong pun-on og basa nga ricecrete patch nga gipindot pinaagi sa kamot. Ang dagko nga mga depekto (dagko nga lungag, bungbong dili plumb) kinahanglan ayohon sa dili pa mopadayon — mas sayon ayohon karon kaysa pagkahuman sa tibuok bungbong.",
      },
      {
        type: "step",
        text: "Reposition formwork for Lift 2: place panels on top of the cured Lift 1 surface. Insert tie rods, check plumb, apply release agent. Mix, pack, and tamp Lift 2 following the same procedure.",
        text_ceb:
          "I-reposisyon ang formwork para sa Lift 2: ibutang ang panels ibabaw sa na-cure nga Lift 1 surface. Isulod ang tie rods, susiha ang plumb, i-apply ang release agent. Sagola, pun-a, ug tamping ang Lift 2 sunda ang pareho nga proseso.",
      },
      {
        type: "heading",
        level: 2,
        text: "Days 2–5 (Continue to Full Height)",
        text_ceb: "Adlaw 2–5 (Padayon Hangtod sa Kinatibuk-ang Gitas-on)",
      },
      {
        type: "paragraph",
        text: "Repeat the strip-inspect-reposition cycle at a pace of 1–2 lifts per day, depending on curing speed and your crew size. A 2.7 m wall at 300 mm lifts requires 9 lifts — achievable in 5 working days with a small crew.",
        text_ceb:
          "Balika ang strip-inspeksyon-reposisyon cycle sa tulin nga 1–2 ka lift matag adlaw, depende sa tulin sa curing ug kadaghanon sa imong crew. Ang 2.7 m nga bungbong sa 300 mm lifts nagkinahanglan og 9 ka lifts — mahimo sa 5 ka adlaw sa trabaho gamit ang gamay nga crew.",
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
        items_ceb: [
          "Pagdugang og horizontal bamboo strip reinforcement sa matag ika-3 nga lift (mga 900 mm intervals)",
          "Pagbutang og mesh reinforcement palibot sa mga abierta sa pultahan ug bintana kung makaabot ka sa kana nga gitas-on",
          "Susiha ang plumb pagkahuman sa matag ika-2 nga lift gamit og spirit level — tul-ira ang bisan unsa nga pagbalhin pinaagi sa shimming sa base sa formwork",
          "Panalipdi ang nahuman nga lifts gikan sa ulan gamit og temporaryo nga plastic sheeting — pero ayaw putos-a og hugot (tugoti ang paglihok sa hangin)",
          "Paghimo og adlaw-adlaw nga log: isulat ang petsa, numero sa lift, ihap sa batch, resulta sa squeeze test, panahon, ug bisan unsa nga isyu",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "After the Last Lift: Curing",
        text_ceb: "Pagkahuman sa Katapusang Lift: Curing",
      },
      {
        type: "step",
        text: "Strip the final lift formwork after 24 hours. Remove all tie rods and spacer tubes from the full wall.",
        text_ceb:
          "Tangtanga ang formwork sa katapusang lift pagkahuman og 24 ka oras. Kuhaa ang tanang tie rods ug spacer tubes gikan sa tibuok bungbong.",
      },
      {
        type: "step",
        text: "Install temporary rain protection: tarps or roof sheeting above the wall with a 300 mm air gap for ventilation. The wall must stay dry from rain but must not be wrapped airtight.",
        text_ceb:
          "I-instalar ang temporaryo nga proteksyon sa ulan: tarps o roof sheeting ibabaw sa bungbong gamit og 300 mm air gap para sa ventilation. Ang bungbong kinahanglan magpabilin nga uga gikan sa ulan pero dili gyud putos-on og hugot.",
      },
      {
        type: "step",
        text: "Allow 4–6 weeks of curing. During this time, lime carbonation hardens the wall. Ensure good cross-ventilation through the building (open window and door bucks). Check weekly for even drying — cool or damp spots indicate trapped moisture.",
        text_ceb:
          "Tugoti og 4–6 ka semana sa curing. Niini nga panahon, ang lime carbonation nagpatig-a sa bungbong. Siguradoha ang maayo nga cross-ventilation sa tibuok bilding (ablihi ang window ug door bucks). Susiha matag semana para sa patas nga pagpauga — ang bugnaw o basa nga mga spot nagpaila og trapped moisture.",
      },
      {
        type: "step",
        text: "At 6 weeks, perform the palm test: press your hand flat against the wall for 10 seconds. If your hand comes away cool or damp, the wall needs more time. When the surface feels dry and room-temperature, the wall is ready for lime render.",
        text_ceb:
          "Sa 6 ka semana, buhata ang palm test: pindota ang imong kamot nga patag batok sa bungbong sulod sa 10 ka segundo. Kung ang imong kamot mobalik nga bugnaw o basa, nagkinahanglan pa og dugang panahon ang bungbong. Kung ang nawong mabati nga uga ug room-temperature, andam na ang bungbong para sa lime render.",
      },
      {
        type: "heading",
        level: 2,
        text: "Common Mistakes and How to Avoid Them",
        text_ceb: "Kasagaran nga mga Sayop ug Giunsa Paglikay Niini",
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
        items_ceb: [
          "Sobra ka daghang tubig sa sagol — malumpag ang bungbong kung tangtangon ang formwork. Ayoha: gamay-a ang tubig ug kanunay buhata ang squeeze-test",
          "Kulang og tamping — nagbilin og mga lungag nga nagpahuyang sa bungbong ug makita isip mga buho pagkahuman sa pagtangtang. Ayoha: tamping og lig-on ang matag 100 mm layer",
          "Sobra og tamping — nagdugmok sa tahop sa humay ug naglaglag sa insulation value. Ayoha: gamita ang lig-on, patas nga pressure, dili pagdukdok",
          "Pag-cast panahon sa ulan — ang tubig nag-dilute sa sagol ug naghugas sa lime gikan sa nawong. Ayoha: susiha ang panahon ug pag-andam og tarps",
          "Pag-render og sayo — nag-trap sa basa, nagpugong sa carbonation, nagpahinungdan og amag. Ayoha: paghulat sa tibuok 4–6 ka semana ug buhata ang palm-test",
          "Paggamit og cement render — nagsira sa bungbong ug nag-trap sa basa. Ayoha: kanunay gamita ang lime render lamang",
        ],
      },
      {
        type: "warning",
        text: "Do not rush the curing period. Rendering or painting a wall that is not fully dry is the single most common cause of ricecrete wall failure. Patience during curing is repaid with decades of durability.",
        text_ceb:
          "Ayaw pagdali sa curing period. Ang pag-render o pagpintal sa bungbong nga wala pa bug-os mauga mao ang pinaka-komun nga hinungdan sa pagkapakyas sa ricecrete wall. Ang pailob panahon sa curing mabayran og dekada sa kalig-on.",
      },
    ],
  },
  {
    id: "b-lesson-6",
    title: "Module Project: Build a Sample Wall Panel",
    title_ceb: "Module Project: Pagtukod og Sample Wall Panel",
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
        items_ceb: [
          "Pagtukod og 600×600×250 mm test formwork box",
          "Sagola, pun-a, ug i-cure ang sample ricecrete panel",
          "I-evaluate ang surface finish, density, ug structural integrity",
          "I-dokumento ang mga resulta isip quality reference para sa full-scale wall work",
        ],
      },
      {
        type: "paragraph",
        text: "Before committing to a full-size wall, build a small test panel to practice your mix design, formwork setup, and tamping technique. This project produces a 600 × 600 × 250 mm ricecrete sample — large enough to evaluate mix quality, surface finish, and structural integrity, but small enough to complete in an afternoon.",
        text_ceb:
          "Sa dili pa mo-commit sa full-size wall, pagtukod og gamay nga test panel aron magpraktis sa imong mix design, formwork setup, ug tamping technique. Kini nga proyekto magprodyus og 600 × 600 × 250 mm ricecrete sample — igo ka dako aron ma-evaluate ang kalidad sa sagol, surface finish, ug structural integrity, pero igo ka gamay aron mahuman sa usa ka hapon.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 1: Build Test Formwork",
        text_ceb: "Lakang 1: Pagtukod og Test Formwork",
      },
      {
        type: "step",
        text: "Cut four pieces of 12 mm plywood to form an open-top box: two side panels (600 × 250 mm) and two end panels (600 × 274 mm — accounting for plywood thickness overlap). Screw together with 40 mm wood screws at the corners.",
        text_ceb:
          "Putla og upat ka piraso sa 12 mm plywood aron makaporma og bukas-ibabaw nga kahon: duha ka side panels (600 × 250 mm) ug duha ka end panels (600 × 274 mm — gi-account ang overlap sa gibag-on sa plywood). I-screw gamit ang 40 mm wood screws sa mga eskina.",
      },
      {
        type: "step",
        text: "Cut a base panel (624 × 274 mm) and screw the box onto it. Line the inside of the box with plastic sheeting or apply release agent (cooking oil) to all surfaces.",
        text_ceb:
          "Putla og base panel (624 × 274 mm) ug i-screw ang kahon ibabaw niini. Linya-i ang sulod sa kahon og plastic sheeting o mag-apply og release agent (cooking oil) sa tanang mga nawong.",
      },
      {
        type: "step",
        text: "Optionally, insert a short bamboo offcut vertically in the center of the mold to simulate casting around a bamboo post — this tests your ability to pack fully around frame members.",
        text_ceb:
          "Opsyonal, isulod ang mubo nga bamboo offcut nga bertikal sa sentro sa molde aron mag-simulate og casting palibot sa bamboo post — kini mag-test sa imong abilidad sa pagpuno og bug-os palibot sa mga miyembro sa frame.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 2: Calculate Mix Quantities",
        text_ceb: "Lakang 2: Kalkulaha ang Kantidad sa Sagol",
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
        items_ceb: [
          "Volume sa panel: 0.6 × 0.6 × 0.25 = 0.09 m³ (90 litro)",
          "Tahop sa humay: mga 2 ka dagko nga balde (~80 litro, gi-allow ang compaction)",
          "Hydrated lime: mga 10 litro (~5 kg)",
          "Tubig: mga 15 litro (adjustaha gamit ang squeeze test)",
          "Pagdugang og 20% extra husks ug lime para sa imong unang pagsulay — mas taas ang wastage samtang nagakat-on",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 3: Mix and Cast",
        text_ceb: "Lakang 3: Sagola ug I-cast",
      },
      {
        type: "step",
        text: "Mix one batch of ricecrete at the standard 8:1:1.5 ratio (husks:lime:water by volume). Perform the squeeze test — adjust water until the mix holds shape in your fist without wetting your hand.",
        text_ceb:
          "Sagola ang usa ka batch sa ricecrete sa standard 8:1:1.5 ratio (husks:lime:tubig by volume). Buhata ang squeeze test — adjustaha ang tubig hangtod ang sagol mogunit sa porma sa imong kamot nga dili mabasa ang imong kamot.",
      },
      {
        type: "step",
        text: "Pack the mix into your test formwork in three layers, each approximately 80 mm thick. After each layer, tamp firmly with a flat piece of timber. Pack tightly around the bamboo offcut if included.",
        text_ceb:
          "Ipuno ang sagol sa imong test formwork sa tulo ka layer, ang matag-usa mga 80 mm ang gibag-on. Pagkahuman sa matag layer, tamping og maayo gamit og patag nga piraso sa kahoy. Pun-a og hugot palibot sa bamboo offcut kung naapil.",
      },
      {
        type: "step",
        text: "Level the top surface. Cover loosely with plastic to protect from rain but leave the ends open for airflow. Place in shade.",
        text_ceb:
          "Pataga ang ibabaw. Taboni og luag gamit og plastik aron mapanalipdan gikan sa ulan pero pasagdi ang mga dulo nga bukas para sa airflow. Ibutang sa landong.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 4: Assess After 7 Days",
        text_ceb: "Lakang 4: I-assess Pagkahuman sa 7 ka Adlaw",
      },
      {
        type: "paragraph",
        text: "After 7 days, carefully strip the formwork (unscrew the sides and peel away). Evaluate the panel using these criteria:",
        text_ceb:
          "Pagkahuman sa 7 ka adlaw, maampingon nga tangtanga ang formwork (i-unscrew ang mga kilid ug ibta). I-evaluate ang panel gamit kini nga mga criteria:",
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
        items_ceb: [
          "Kalidad sa nawong: hamis ug patas, o rough nga may mga lungag? Normal ang gagmay nga imperpeksyon sa nawong; ang dagko nga lungag nagpaila og kulang sa tamping",
          "Katig-a: pindota ang imong kuko sa nawong — kinahanglan mosukol kini nga dili mabungkag. Iskora ang nawong gamit og yabi — gagmay lang nga garas ang mahimo",
          "Kalidad sa daplin: limpyo, hait nga mga daplin o nangabungkag nga mga eskina? Ang pagkabungkag nagsugyot og kulang nga tubig o dili igo nga tamping",
          "Palibot sa bamboo: bug-os ba ang ricecrete nga napuno batok sa bamboo offcut nga walay mga gintang? Ang mga gintang nagpahinungdan og thermal bridging ug dalan sa basa",
          "Kolor: normal ang uniform nga grey-white. Ang itom nga mga spot nagpaila og dili patas nga basa — mas hinay kini nga mga erya sa pag-cure ug mahimong nagkinahanglan og mas maayo nga ventilation",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Your Deliverables",
        text_ceb: "Imong mga Deliverables",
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
        items_ceb: [
          "Mga litrato sa imong test formwork, proseso sa pagsagol, ug nahuman nga panel",
          "Mix ratio nga gigamit ug bisan unsa nga adjustments nga nahimo panahon sa casting",
          "Assessment sa na-cure nga panel: nawong, katig-a, mga daplin, kalidad palibot sa bamboo",
          "Mga leksyon nga natunan: unsa ang naayo, unsa ang imong usbon para sa tibuok bungbong",
          "Usa ka go/no-go nga desisyon sa imong mix design para sa tinuod nga pagtukod sa bungbong",
        ],
      },
      {
        type: "tip",
        text: "This test panel is your proof of concept. If the panel passes all checks, you have a validated mix design and verified technique for your full-scale wall. If it fails, adjust and retest — better to learn on a small panel than discover problems after casting an entire wall.",
        text_ceb:
          "Kini nga test panel mao ang imong proof of concept. Kung ang panel nakapasar sa tanang tsek, aduna kay validated mix design ug na-verify nga teknik para sa imong full-scale wall. Kung mapakyas, adjustaha ug i-test pag-usab — mas maayo nga magkat-on sa gamay nga panel kaysa makadiskobre og problema pagkahuman og cast sa tibuok bungbong.",
      },
    ],
  },
]

export const buildingModule4Lessons: Lesson[] = [
  ...existingLessons,
  ...placeholderLessons,
]
