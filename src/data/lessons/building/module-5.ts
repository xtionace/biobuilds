import type { Lesson } from "@/types/course"

// Course A Module 5: Foundations & Hybrid Systems
// This module is entirely new placeholder content

export const buildingModule5Lessons: Lesson[] = [
  {
    id: "b-lesson-1",
    title: "Foundation Systems for Bamboo Buildings",
    title_ceb: "Mga Sistema sa Foundation para sa Bamboo nga mga Building",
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
        items_ceb: [
          "Itandi ang lima ka klase sa foundation: pad footings, raised plinths, rubble trench, strip, ug post-in-sleeve",
          "Pagpili sa sakto nga foundation para sa imong klase sa yuta ug load sa building",
          "Sabta ang minimum nga mga dimensyon ug mga kinahanglanon sa reinforcement",
          "Pagdisenyo og mga foundation nga magpadayon sa bamboo 200+ mm ibabaw sa ground moisture",
        ],
      },
      {
        type: "youtube",
        videoId: "TlfZ2LOZ8uA",
        title: "Suggested Video: Bamboo Foundations for Bamboo Buildings",
        title_ceb: "Gisugyot nga Video: Mga Pundasyon sa Kawayan para sa mga Bilding sa Kawayan",
        caption: "Homesteadin' Hawai'i demonstrates practical foundation systems designed specifically for bamboo buildings, including concrete pad footings and plinth details.",
        caption_ceb: "Gipakita sa Homesteadin' Hawai'i ang praktikal nga mga sistema sa pundasyon nga gidisenyo piho para sa mga bilding sa kawayan, lakip ang concrete pad footings ug mga detalye sa plinth.",
      },
      {
        type: "paragraph",
        text: "The foundation is where your bamboo building meets the earth, and getting this interface right determines how long the structure lasts. Bamboo's greatest vulnerability is moisture — ground contact causes rapid decay. Every foundation system in bamboo construction must accomplish two things: transfer building loads safely into the soil, and keep the bamboo well above ground moisture. This lesson covers the five foundation types used for bamboo buildings in the Philippines and how to choose between them.",
        text_ceb:
          "Ang foundation mao ang lugar diin ang imong bamboo building mosugat sa yuta, ug ang paghusto niini nga interface maoy magdeterminar kung unsa ka dugay molungtad ang istruktura. Ang pinakadako nga kahuyang sa bamboo mao ang moisture — ang kontak sa yuta magpahinabo og paspas nga pagdunot. Ang matag sistema sa foundation sa bamboo construction kinahanglan makab-ot og duha ka butang: ligtas nga pagbalhin sa mga load sa building ngadto sa yuta, ug pagpadayon sa bamboo nga layo sa moisture sa yuta. Kini nga leksyon naglangkob sa lima ka klase sa foundation nga gigamit para sa bamboo buildings sa Pilipinas ug kung giunsa pagpili tali kanila.",
      },
      {
        type: "heading",
        level: 2,
        text: "Concrete Pad Footings",
        text_ceb: "Concrete Pad Footings",
      },
      {
        type: "paragraph",
        text: "Individual concrete pads placed at each post location are the simplest and most common foundation for bamboo buildings. Each pad spreads the concentrated post load over a larger area of soil, preventing settlement.",
        text_ceb:
          "Ang indibidwal nga concrete pads nga gibutang sa matag lokasyon sa post mao ang pinakasimple ug labing kasagaran nga foundation para sa bamboo buildings. Ang matag pad nagbuklad sa concentrated post load sa mas dako nga lugar sa yuta, nagpugong sa settlement.",
      },
      {
        type: "list",
        items: [
          "Typical size: 400 × 400 × 200 mm for single-storey bamboo buildings on firm soil",
          "Larger pads (600 × 600 mm) for soft or clayey soils, or for posts carrying heavy roof loads",
          "Depth: bottom of pad at least 300 mm below grade (below the topsoil layer)",
          "Reinforcement: a single layer of 10 mm rebar in a grid pattern (3 bars each way) for crack control",
          "Cast a raised plinth with embedded rebar to connect the bamboo post using the rebar-and-stone method (see Lesson 2)",
        ],
        items_ceb: [
          "Kasagaran nga gidak-on: 400 × 400 × 200 mm para sa single-storey bamboo buildings sa lig-on nga yuta",
          "Mas dako nga pads (600 × 600 mm) para sa humok o clay nga mga yuta, o para sa mga post nga nagdala og bug-at nga load sa atop",
          "Giladmon: ilalom sa pad labing menos 300 mm ubos sa grade (ubos sa topsoil layer)",
          "Reinforcement: usa ka layer sa 10 mm rebar sa grid pattern (3 ka bars sa matag direksyon) para sa crack control",
          "Mag-cast og raised plinth nga may embedded rebar aron makonektar ang bamboo post gamit ang rebar-and-stone method (tan-awa ang Leksyon 2)",
        ],
      },
      {
        type: "tip",
        text: "Pad footings are the best starting point for most bamboo projects. They use the least concrete, are fastest to build, and work well on most Philippine soil types. Only upgrade to strip foundations or slabs if your soil is particularly weak or you are planning continuous masonry walls.",
        text_ceb:
          "Ang pad footings mao ang pinakamaayo nga sugod para sa kadaghanan sa bamboo projects. Gamay ra kaayo ang gigamit nga concrete, pinakapaspas tukuron, ug maayo molihok sa kadaghanan sa mga klase sa yuta sa Pilipinas. Pag-upgrade lang ngadto sa strip foundations o slabs kung ang imong yuta partikular nga huyang o nagplano ka og padayon nga masonry walls.",
      },
      {
        type: "heading",
        level: 2,
        text: "Strip Foundations",
        text_ceb: "Strip Foundations",
      },
      {
        type: "paragraph",
        text: "A continuous concrete strip running under a wall line provides support for both the bamboo frame and any wall infill (ricecrete or masonry). Strip foundations are preferred when ricecrete infill walls require a continuous stem wall to prevent ground moisture from wicking upward.",
        text_ceb:
          "Ang padayon nga concrete strip nga nagdagan ubos sa linya sa bungbong naghatag og suporta para sa bamboo frame ug bisan unsa nga wall infill (ricecrete o masonry). Ang strip foundations mas gipalabi kung ang ricecrete infill walls nanginahanglan og padayon nga stem wall aron mapugngan ang ground moisture sa pag-wick pataas.",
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
        items_ceb: [
          "Gilapdon: kasagaran 300–400 mm (mas lapad kaysa sa gibag-on sa bungbong sa ibabaw)",
          "Giladmon: 400–600 mm ubos sa grade, depende sa bearing capacity sa yuta",
          "Lakip ang stem wall nga motaas labing menos 150–200 mm ibabaw sa nahuman nga ground level — ang ricecrete molingkod dinhi, dili gyud sa yuta",
          "Reinforcement: 2 × 10 mm rebar nga padayon sa ilalom, nga may 10 mm stirrups sa 300 mm centres",
          "Mas taas ang gasto sa concrete kaysa pad footings, pero mas gipasimple ang pagtukod sa padayon nga mga bungbong",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Rubble Trench Foundations",
        text_ceb: "Rubble Trench Foundations",
      },
      {
        type: "paragraph",
        text: "A rubble trench is a traditional foundation method that uses compacted stone (gravel, river rock, or crushed stone) in a trench to spread loads and provide drainage. It is an excellent low-cost option for bamboo buildings, particularly in areas with high water tables or clay soils where drainage is critical.",
        text_ceb:
          "Ang rubble trench usa ka tradisyonal nga pamaagi sa foundation nga naggamit og compacted stone (gravel, river rock, o crushed stone) sa trench aron ilat-ang ang mga load ug maghatag og drainage. Maayo kaayo kini nga barato nga opsyon para sa bamboo buildings, labi na sa mga lugar nga taas ang water table o clay nga yuta diin kritikal ang drainage.",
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
        items_ceb: [
          "Gilapdon sa trench: 400–500 mm, giladmon: 600–800 mm",
          "Pun-a og compacted gravel o crushed stone sa 150 mm nga mga layer, ang matag layer gikompak gamit ang hand tamper",
          "Pagbutang og perforated drain pipe sa ilalom sa trench aron magpadagan sa tubig palayo sa foundation",
          "Tibabaw og concrete grade beam (150 × 300 mm minimum) isip stem wall",
          "Mga bentaha: maayo kaayo nga drainage, naggamit og lokal nga bato, gamay ra ang concrete kaysa full strip foundation",
          "Gasto: mga 30–50% mas barato kaysa sa conventional concrete strip foundation",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Slab-on-Grade",
        text_ceb: "Slab-on-Grade",
      },
      {
        type: "paragraph",
        text: "A full concrete slab covers the entire building footprint. It serves as the floor and the foundation simultaneously. Slabs are most appropriate when the building requires a hard, flat floor (e.g., for commercial or institutional use) and when the building will use ricecrete infill walls that need a continuous base.",
        text_ceb:
          "Ang tibuok concrete slab nagtabon sa tibuok building footprint. Nagsilbi kini isip salog ug foundation sa pareho nga oras. Ang mga slab labing angay kung ang building nanginahanglan og tig-a, patag nga salog (pananglitan, para sa komersyal o institutional nga paggamit) ug kung ang building mogamit og ricecrete infill walls nga nanginahanglan og padayon nga base.",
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
        items_ceb: [
          "Gibag-on: 100–150 mm nga may gipabaga nga mga kilid (300 mm) sa mga linya sa bungbong ug lokasyon sa post",
          "Sub-base: 100 mm compacted gravel ibabaw sa polyethylene moisture barrier",
          "Reinforcement: welded wire mesh sa tibuok, nga may rebar sa gipabaga nga mga kilid",
          "I-cast ang post connection sleeves ngadto sa slab sa sakto nga mga posisyon sa dili pa ibubo",
          "Pinakataas nga gasto sa concrete sa tanan nga opsyon sa foundation — gamita lang kung tinuod nga gikinahanglan ang concrete floor",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Post Plinths (Raised Concrete Piers)",
        text_ceb: "Post Plinths (Raised Concrete Piers)",
      },
      {
        type: "paragraph",
        text: "A plinth is a short concrete column rising from a pad footing, designed to elevate the bamboo post well above ground level. Plinths are the most important element in protecting bamboo from moisture and are used in combination with all foundation types above.",
        text_ceb:
          "Ang plinth usa ka mubo nga concrete column nga motaas gikan sa pad footing, gidisenyo aron iisa ang bamboo post sa taas ibabaw sa ground level. Ang mga plinth mao ang pinaka-importante nga elemento sa pagpanalipod sa bamboo gikan sa moisture ug gigamit kini uban sa tanan nga klase sa foundation sa ibabaw.",
      },
      {
        type: "list",
        items: [
          "Height: minimum 200 mm above finished grade — 300 mm or more in flood-prone areas",
          "Diameter or cross-section: 200 × 200 mm or 200 mm diameter, depending on the post size",
          "Set a rebar pin into the plinth top for the bamboo connection, with a stone moisture barrier placed over the rebar (see Lesson 2)",
          "The stone moisture barrier replaces the traditional DPC — it physically separates bamboo from concrete and breaks capillary moisture transfer",
          "The plinth is the single most effective defense against bamboo decay — never omit it",
        ],
        items_ceb: [
          "Gitas-on: minimum 200 mm ibabaw sa nahuman nga grade — 300 mm o labaw pa sa mga lugar nga prone sa baha",
          "Dayametra o cross-section: 200 × 200 mm o 200 mm dayametra, depende sa gidak-on sa post",
          "Magbutang og rebar pin sa ibabaw sa plinth para sa bamboo connection, nga may bato nga moisture barrier gibutang ibabaw sa rebar (tan-awa ang Leksyon 2)",
          "Ang bato nga moisture barrier nagpuli sa tradisyonal nga DPC — kini pisikal nga nagbulag sa kawayan gikan sa concrete ug nagputol sa capillary moisture transfer",
          "Ang plinth mao ang pinaka-epektibo nga depensa batok sa pagdunot sa bamboo — ayaw gyud kini kalimti",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Philippine Soil Conditions",
        text_ceb: "Mga Kondisyon sa Yuta sa Pilipinas",
      },
      {
        type: "paragraph",
        text: "The Philippines has a wide range of soil types that affect foundation design. Understanding your soil helps you choose the right foundation and size it correctly.",
        text_ceb:
          "Ang Pilipinas adunay lain-lain nga klase sa yuta nga makaapekto sa disenyo sa foundation. Ang pagsabot sa imong yuta makatabang kanimo sa pagpili sa sakto nga foundation ug sa sakto nga gidak-on niini.",
      },
      {
        type: "list",
        items: [
          "Firm laterite or volcanic soil (common in highland areas): excellent bearing capacity — pad footings at minimum size are sufficient",
          "Clay soils (common in lowland rice-growing areas): expand when wet, shrink when dry. Use rubble trench or strip foundations with good drainage to prevent differential settlement",
          "Sandy soils (coastal areas): good drainage but may require larger pad footings due to lower bearing capacity. Check for high water table —plinths should be extra tall in coastal flood zones",
          "Filled or reclaimed land: highly variable and often unstable. Consult an engineer before building — may require deep foundations or ground improvement",
        ],
        items_ceb: [
          "Lig-on nga laterite o volcanic soil (kasagaran sa mga bukid): maayo kaayo ang bearing capacity — igo na ang pad footings sa minimum nga gidak-on",
          "Clay nga yuta (kasagaran sa lowland rice-growing areas): moburot kung basa, mokulo kung uga. Gamita ang rubble trench o strip foundations nga may maayo nga drainage aron mapugngan ang differential settlement",
          "Balas nga yuta (baybayon nga mga dapit): maayo ang drainage pero posible nga nanginahanglan og mas dako nga pad footings tungod sa mas ubos nga bearing capacity. Susiha ang taas sa water table — ang mga plinth kinahanglan mas taas sa coastal flood zones",
          "Napunog o reclaimed land: paspas mausab ug kasagaran dili lig-on. Konsultaha ang engineer sa dili pa motukod — posible nga nanginahanglan og deep foundations o ground improvement",
        ],
      },
      {
        type: "warning",
        text: "Always dig a test pit (at least 1 m deep) at your building site before designing foundations. Check the soil type, water table depth, and whether the soil is firm or soft at foundation depth. If you encounter wet or soft soil within 600 mm of the surface, upgrade to rubble trench or strip foundations and ensure proper drainage.",
        text_ceb:
          "Kanunay nga magkalot og test pit (labing menos 1 m ang lalim) sa imong building site sa dili pa magdisenyo og foundations. Susiha ang klase sa yuta, ang giladmon sa water table, ug kung ang yuta lig-on ba o humok sa giladmon sa foundation. Kung makakita ka og basa o humok nga yuta sulod sa 600 mm sa gabon, pag-upgrade ngadto sa rubble trench o strip foundations ug siguroa ang sakto nga drainage.",
      },
    ],
  },
  {
    id: "b-lesson-2",
    title: "Bamboo-to-Foundation Connections",
    title_ceb: "Mga Koneksyon sa Kawayan ngadto sa Pundasyon",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Build the recommended rebar-and-stone foundation connection used at Bamboo U",
          "Understand every layer: concrete base, rebar, stone moisture barrier, bamboo, and cement fill",
          "Learn why a moisture barrier between concrete and bamboo is essential for longevity",
          "Execute each step with the correct materials and curing times",
        ],
        items_ceb: [
          "Tukura ang girekomenda nga rebar-and-stone foundation connection nga gigamit sa Bamboo U",
          "Sabta ang matag layer: concrete base, rebar, stone moisture barrier, kawayan, ug cement fill",
          "Tun-i ngano kritikal ang moisture barrier tali sa concrete ug kawayan para sa kalungtaron",
          "Buhata ang matag lakang gamit ang sakto nga mga materyales ug oras sa pag-cure",
        ],
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m5/foundation-connection-diagram.webp",
        alt: "Diagram showing the bamboo-to-foundation connection system: concrete base with embedded rebar, a flat stone moisture barrier with a hole for the rebar, and a bamboo post seated over the rebar and filled with cement",
        alt_ceb:
          "Dayagram nga nagpakita sa sistema sa koneksyon sa kawayan ngadto sa pundasyon: concrete base nga may embedded rebar, patag nga bato nga moisture barrier nga may lungag para sa rebar, ug poste sa kawayan nga nakalingkod ibabaw sa rebar ug gipuno og semento",
        caption: "Bamboo foundation connection — the complete system from concrete base to bamboo post, showing the stone moisture barrier that protects bamboo from ground moisture",
        caption_ceb:
          "Koneksyon sa pundasyon sa kawayan — ang kompleto nga sistema gikan sa concrete base hangtod sa poste sa kawayan, nagpakita sa stone moisture barrier nga nagpanalipod sa kawayan gikan sa moisture sa yuta",
        size: "sm",
        layout: "float-right",
      },
      {
        type: "paragraph",
        text: "The connection between your bamboo posts and their concrete foundations is the most critical detail in the entire building. Get it right and the building stands firm for decades. Get it wrong and you face moisture decay, wind uplift failure, or posts that slowly shift out of position. This lesson teaches the method used at Bamboo U — a proven, field-tested approach that uses a concrete base with embedded rebar, a natural stone moisture barrier, and a cement-filled bamboo post to create a strong, moisture-resistant, and long-lasting connection.",
        text_ceb:
          "Ang koneksyon tali sa imong mga poste sa kawayan ug ilang concrete foundations mao ang pinaka-kritikal nga detalye sa tibuok building. Kung sakto kini, ang building mobarog nga lig-on sulod sa mga dekada. Kung sayop, mag-atubang ka og moisture decay, wind uplift failure, o mga post nga hinay-hinay nga mausab sa posisyon. Kini nga leksyon nagtudlo sa pamaagi nga gigamit sa Bamboo U — usa ka napamatud-an, field-tested nga pamaagi nga naggamit og concrete base nga may embedded rebar, natural nga bato isip moisture barrier, ug cement-filled bamboo post aron maghimo og lig-on, moisture-resistant, ug malungtaron nga koneksyon.",
      },
      {
        type: "heading",
        level: 2,
        text: "Why This Method Works",
        text_ceb: "Ngano Molihok Kini nga Pamaagi",
      },
      {
        type: "paragraph",
        text: "Bamboo's greatest enemy is moisture at the base. When bamboo sits directly on concrete, water wicks upward through the porous concrete and rots the bamboo from the inside. The Bamboo U method solves this with three key principles: a rebar pin embedded in concrete provides structural anchorage and uplift resistance, a natural flat stone with a drilled hole acts as a moisture barrier between the concrete and the bamboo, and cement fill inside the bamboo bonds everything together into a rigid, permanent connection.",
        text_ceb:
          "Ang pinakadako nga kaaway sa kawayan mao ang moisture sa base. Kung ang kawayan molingkod direkta sa concrete, ang tubig mowick pataas pinaagi sa porous concrete ug modunot sa kawayan gikan sa sulod. Ang pamaagi sa Bamboo U nagsulbad niini gamit ang tulo ka yawe nga prinsipyo: ang rebar pin nga gibaon sa concrete naghatag og structural anchorage ug uplift resistance, ang natural nga patag nga bato nga may buho nagsilbi isip moisture barrier tali sa concrete ug kawayan, ug ang cement fill sa sulod sa kawayan nagsumpay sa tanan ngadto sa rigid, permanente nga koneksyon.",
      },
      {
        type: "list",
        items: [
          "The stone breaks capillary action — moisture cannot wick from the concrete up through the stone into the bamboo",
          "The rebar creates a positive mechanical bond — the post cannot lift off under typhoon wind uplift",
          "The cement fill inside the bamboo transfers loads from the bamboo walls into the rebar and down to the concrete",
          "The entire assembly is inspectable — you can see the stone-to-bamboo interface and check for moisture problems",
          "Posts can be replaced if needed — the bamboo sits on the stone rather than being permanently cast into concrete",
        ],
        items_ceb: [
          "Ang bato nagputol sa capillary action — ang moisture dili makawick gikan sa concrete pataas pinaagi sa bato ngadto sa kawayan",
          "Ang rebar naghimo og positibo nga mechanical bond — ang poste dili maisa ubos sa wind uplift sa bagyo",
          "Ang cement fill sa sulod sa kawayan nagbalhin sa mga load gikan sa mga bungbong sa kawayan ngadto sa rebar ug paubos sa concrete",
          "Ang tibuok assembly ma-inspeksyon — makita nimo ang stone-to-bamboo interface ug masusi ang mga problema sa moisture",
          "Ang mga poste mahimong mapulihan kung kinahanglan — ang kawayan naglingkod sa bato imbes nga permanente nga gi-cast sa concrete",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Materials You Need",
        text_ceb: "Mga Materyales nga Imong Kinahanglan",
      },
      {
        type: "list",
        items: [
          "Concrete pad footing or plinth (already cast per Lesson 1 — with rebar protruding vertically from the centre)",
          "Rebar: 12 mm deformed bar, at least 400 mm long — 200 mm embedded in the concrete, 200 mm protruding above",
          "Flat natural stone: a locally-sourced flat river stone or field stone, approximately 150–200 mm across, with a hole drilled through the centre (14–16 mm diameter to allow the rebar through)",
          "Bamboo post: treated bamboo culm with the base internode cleared (diaphragms punched out to at least 250 mm depth)",
          "Sand-cement mortar (3:1 mix) or flowable concrete for filling the bamboo interior around the rebar",
        ],
        items_ceb: [
          "Concrete pad footing o plinth (gibuhat na sa Leksyon 1 — nga may rebar nga motaas gikan sa sentro)",
          "Rebar: 12 mm deformed bar, labing menos 400 mm ang gitas-on — 200 mm gibaon sa concrete, 200 mm motaas ibabaw",
          "Patag nga natural nga bato: usa ka lokal nga flat river stone o field stone, mga 150–200 mm ang gilapdon, nga may buho sa sentro (14–16 mm ang diametro aron makasulod ang rebar)",
          "Poste sa kawayan: treated bamboo culm nga ang base internode gilimpyohan (mga diaphragm gipanusok hangtod sa 250 mm ang giladmon)",
          "Sand-cement mortar (3:1 mix) o flowable concrete para sa pagpuno sa sulod sa kawayan palibot sa rebar",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step-by-Step Assembly",
        text_ceb: "Lakang-Lakang nga Pag-assemble",
      },
      {
        type: "step",
        text: "Cast the concrete base with embedded rebar. When pouring the pad footing or plinth, set a 12 mm rebar vertically in the centre of the wet concrete. Push it down at least 200 mm into the concrete. The rebar should protrude 200 mm above the top surface of the cured concrete. Make sure the rebar is perfectly vertical — check with a spirit level in two perpendicular directions. Allow the concrete to cure for at least 7 days.",
        text_ceb:
          "I-cast ang concrete base nga may embedded rebar. Kung gibubo ang pad footing o plinth, ibutang ang 12 mm rebar nga patindog sa sentro sa basa nga concrete. Iduso kini paubos labing menos 200 mm sa concrete. Ang rebar kinahanglan motaas og 200 mm ibabaw sa ibabaw nga ibabaw sa nacure nga concrete. Siguroa nga ang rebar perpekto nga patindog — susiha gamit ang spirit level sa duha ka perpendicular nga direksyon. Tugoti ang concrete nga mag-cure sa labing menos 7 ka adlaw.",
      },
      {
        type: "step",
        text: "Prepare the stone moisture barrier. Select a flat, dense natural stone (river stone or field stone) approximately 150–200 mm across and at least 30 mm thick. Drill a hole through the centre of the stone using a masonry drill bit — the hole should be 14–16 mm diameter to allow the rebar to pass through with a small clearance. A rotary hammer drill with a masonry bit makes this straightforward.",
        text_ceb:
          "Andama ang bato nga moisture barrier. Pagpili og patag, dense nga natural nga bato (river stone o field stone) mga 150–200 mm ang gilapdon ug labing menos 30 mm ang gibag-on. Buhoan ang sentro sa bato gamit ang masonry drill bit — ang buho kinahanglan 14–16 mm ang diametro aron ang rebar makasulod nga may gamay nga clearance. Ang rotary hammer drill nga may masonry bit makapasayon niini.",
      },
      {
        type: "step",
        text: "Place the stone on the concrete base. Slide the drilled stone down over the protruding rebar so it rests flat on top of the concrete plinth. The stone should sit level and stable — if it rocks, use a thin bed of mortar on the concrete surface to level it before placing the stone. The stone is your moisture barrier: it physically separates the bamboo from the concrete and breaks capillary moisture transfer.",
        text_ceb:
          "Ibutang ang bato sa concrete base. Islid ang gibuhoan nga bato paubos ibabaw sa motaas nga rebar aron molingkod nga patag ibabaw sa concrete plinth. Ang bato kinahanglan lebel ug estable — kung motuyok kini, gamita ang nipis nga bed sa mortar sa ibabaw sa concrete aron i-level kini sa dili pa ibutang ang bato. Ang bato mao ang imong moisture barrier: kini pisikal nga nagbulag sa kawayan gikan sa concrete ug nagputol sa capillary moisture transfer.",
      },
      {
        type: "step",
        text: "Prepare the bamboo post. Using a long steel rod or rebar offcut, punch through the internal diaphragms (node walls) inside the base of the bamboo post to a depth of at least 250 mm. This creates an open cavity that can receive the protruding rebar and be filled with cement. Clean out any debris from the punched cavity.",
        text_ceb:
          "Andama ang poste sa kawayan. Gamit ang taas nga steel rod o rebar offcut, tusoka ang internal diaphragms (node walls) sa sulod sa base sa poste sa kawayan hangtod sa giladmon nga labing menos 250 mm. Kini naghimo og bukas nga cavity nga makadawat sa motaas nga rebar ug mapuno og semento. Limpyohi ang bisan unsa nga basura gikan sa gipanusok nga cavity.",
      },
      {
        type: "step",
        text: "Seat the bamboo post over the rebar and stone. Lower the bamboo post over the protruding rebar so that the rebar enters the cleared cavity inside the bamboo. The base of the bamboo post rests on the stone moisture barrier — not on the concrete. Check that the post is plumb (vertical) using a spirit level on two perpendicular faces. Temporarily brace the post to hold it in position while filling.",
        text_ceb:
          "Ilingkod ang poste sa kawayan ibabaw sa rebar ug bato. Ipaubos ang poste sa kawayan ibabaw sa motaas nga rebar aron ang rebar mosulod sa gilimpyohan nga cavity sa sulod sa kawayan. Ang base sa poste sa kawayan molingkod sa bato nga moisture barrier — dili sa concrete. Susiha nga ang poste patindog (vertical) gamit ang spirit level sa duha ka perpendicular nga mga nawong. Temporaryo nga i-brace ang poste aron mahimutang samtang gipuno.",
      },
      {
        type: "step",
        text: "Fill the bamboo cavity with cement. Mix a sand-cement mortar (3:1) to a flowable consistency, or use a fine concrete mix. Pour the mortar into the bamboo cavity through the top, working it around the rebar to eliminate air pockets. Fill to a height of at least 200 mm above the stone. The cured cement bonds the bamboo wall to the rebar to the stone to the concrete — creating a continuous load path from post to foundation. Allow 7 days minimum for the mortar to cure before applying structural loads.",
        text_ceb:
          "Pun-a ang cavity sa kawayan og semento. Isagol ang sand-cement mortar (3:1) hangtod sa flowable consistency, o gamita ang pinong concrete mix. Ibubo ang mortar sa cavity sa kawayan pinaagi sa ibabaw, ipalibut kini sa rebar aron mawagtang ang air pockets. Pun-a hangtod sa gitas-on nga labing menos 200 mm ibabaw sa bato. Ang nacure nga semento nagsumpay sa bungbong sa kawayan ngadto sa rebar ngadto sa bato ngadto sa concrete — naghimo og padayon nga load path gikan sa poste ngadto sa pundasyon. Tugoti ang 7 ka adlaw minimum para mag-cure ang mortar sa dili pa magbutang og structural loads.",
      },
      {
        type: "tip",
        text: "This method is taught at Bamboo U and used in professional bamboo buildings across Southeast Asia. The stone moisture barrier is the key innovation — it is simple, costs almost nothing (a flat rock), and it solves the biggest problem in bamboo construction: moisture at the post base. Every other bamboo foundation connection you see without a moisture barrier will eventually fail due to rot.",
        text_ceb:
          "Kini nga pamaagi gitudlo sa Bamboo U ug gigamit sa propesyonal nga mga bilding sa kawayan sa tibuok Southeast Asia. Ang bato nga moisture barrier mao ang yawe nga inobasyon — simple kini, halos walay gasto (usa ka patag nga bato), ug nagsulbad kini sa pinakadako nga problema sa konstruksyon sa kawayan: moisture sa base sa poste. Ang bisan unsa nga laing koneksyon sa pundasyon sa kawayan nga imong makita nga walay moisture barrier sa katapusan mapakyas tungod sa pagdunot.",
      },
      {
        type: "heading",
        level: 2,
        text: "Common Mistakes to Avoid",
        text_ceb: "Mga Kasagaran nga Sayop nga Likayan",
      },
      {
        type: "warning",
        text: "Never skip the stone moisture barrier. Placing bamboo directly on concrete — even with rebar — allows moisture to wick from the concrete into the bamboo and cause rot within 2–5 years. The stone is what breaks capillary action and keeps the bamboo dry.",
        text_ceb:
          "Ayaw gyud kalimti ang bato nga moisture barrier. Ang pagbutang sa kawayan direkta sa concrete — bisan nga may rebar — nagtugot sa moisture nga mowick gikan sa concrete ngadto sa kawayan ug magpahinabo og pagdunot sulod sa 2–5 ka tuig. Ang bato mao ang nagputol sa capillary action ug nagpadayon sa kawayan nga uga.",
      },
      {
        type: "list",
        items: [
          "Skipping the stone: this is the most common and most damaging mistake — bamboo on bare concrete will rot at the base",
          "Rebar too short: if the rebar does not protrude at least 150 mm into the bamboo cavity, the cement fill cannot develop enough bond for uplift resistance",
          "Not clearing diaphragms: if the bamboo's internal node walls are not punched out, cement cannot flow down around the rebar and the connection will be hollow",
          "Under-filling with cement: fill the cavity generously — the cement is what bonds the bamboo to the rebar. A partially filled cavity has much lower strength",
          "Not curing: loading the connection before the cement has cured (minimum 7 days) risks cracking the fill and weakening the bond",
          "Using a porous or crumbly stone: the stone must be dense and weather-resistant. Soft sandstone or crumbly laterite will deteriorate and lose its moisture-barrier function",
        ],
        items_ceb: [
          "Gipalabay ang bato: kini ang pinakakomun ug pinakadaot nga sayop — ang kawayan sa bare concrete madunot sa base",
          "Rebar sobra ka-mubo: kung ang rebar dili motaas labing menos 150 mm sa cavity sa kawayan, ang cement fill dili makahimo og igo nga bond para sa uplift resistance",
          "Wala gilimpyohan ang mga diaphragm: kung ang internal node walls sa kawayan wala gipanusok, ang semento dili moagay paubos palibot sa rebar ug ang koneksyon mahimong hollow",
          "Kulang og puno sa semento: pun-a ang cavity nga daghan — ang semento mao ang nagsumpay sa kawayan ngadto sa rebar. Ang partially filled nga cavity mas huyang",
          "Wala gi-cure: ang pag-load sa koneksyon sa dili pa nacure ang semento (minimum 7 ka adlaw) mahimong makabuak sa fill ug magpahuyang sa bond",
          "Paggamit og porous o crumbly nga bato: ang bato kinahanglan dense ug weather-resistant. Ang humok nga sandstone o crumbly nga laterite madaot ug mawala ang function isip moisture-barrier",
        ],
      },
    ],
  },
  {
    id: "b-lesson-3",
    title: "Hybrid Bamboo-Ricecrete Wall Systems",
    title_ceb: "Hybrid Bamboo-Ricecrete Wall Systems",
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
        items_ceb: [
          "Sabta kung giunsa ang bamboo frame ug ricecrete infill mag-interact sa istruktura",
          "Detalyeha ang frame-infill junction para sa malungtaron nga performance",
          "Ilhon ang tanan nga layer sa bungbong gikan sa plinth hangtod sa eave sa hybrid system",
          "Pagdisenyo sa moisture management: stem wall, DPC, ug render continuity",
        ],
      },
      {
        type: "paragraph",
        text: "A hybrid bamboo-ricecrete wall combines a structural bamboo frame with ricecrete infill — the bamboo carries the loads while the ricecrete provides insulation, fire resistance, acoustic dampening, and a finished wall surface. This combination is the core building system of this course. In this lesson you will learn how the two materials interact, where the design challenges are, and how to detail the junction between frame and infill for long-lasting performance.",
        text_ceb:
          "Ang hybrid bamboo-ricecrete wall nagkombina sa structural bamboo frame nga may ricecrete infill — ang bamboo nagdala sa mga load samtang ang ricecrete naghatag og insulation, fire resistance, acoustic dampening, ug nahuman nga nawong sa bungbong. Kini nga kombinasyon mao ang core building system niini nga kurso. Sa kini nga leksyon makat-on ka kung giunsa ang duha ka materyales mag-interact, asa ang mga hagit sa disenyo, ug giunsa pagdetalye ang junction tali sa frame ug infill para sa malungtaron nga performance.",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m5/hybrid-bamboo-wall.jpg",
        alt: "Technical diagram showing two views: left — bamboo-to-timber connection design with threaded rods, nuts, washers, and mortar-filled internodes; right — complete cement-bamboo frame wall section with top rail, bamboo studs, flat bar bracing, metal mesh riblath, mortar plaster cladding, foundation, and bottom rail anchorage bolt",
        alt_ceb:
          "Technical diagram nga nagpakita og duha ka view: wala — bamboo-to-timber connection design nga may threaded rods, nuts, washers, ug mortar-filled internodes; tuo — kompleto nga cement-bamboo frame wall section nga may top rail, bamboo studs, flat bar bracing, metal mesh riblath, mortar plaster cladding, foundation, ug bottom rail anchorage bolt",
        caption: "Cement-bamboo frame wall system — connection detail (left) and complete wall section (right) showing bamboo studs, bracing, mesh, and mortar plaster cladding from foundation to top rail (source: MDPI Sustainability)",
        caption_ceb:
          "Cement-bamboo frame wall system — detalye sa koneksyon (wala) ug kompleto nga wall section (tuo) nga nagpakita sa bamboo studs, bracing, mesh, ug mortar plaster cladding gikan sa foundation hangtod sa top rail (tinubdan: MDPI Sustainability)",
      },
      {
        type: "heading",
        level: 2,
        text: "How the System Works",
        text_ceb: "Kung Giunsa Molihok ang Sistema",
      },
      {
        type: "paragraph",
        text: "Think of the bamboo frame as the skeleton and the ricecrete infill as the skin. The bamboo posts and beams carry all gravity loads (roof, floor) and lateral loads (wind, earthquake). The ricecrete fills the spaces between the frame members, completing the building envelope. However, the ricecrete is not merely passive filler — it also contributes to the structural behavior of the building by stiffening the frame against lateral forces.",
        text_ceb:
          "Hunahunaa ang bamboo frame isip ang bukog ug ang ricecrete infill isip ang panit. Ang bamboo posts ug beams nagdala sa tanan nga gravity loads (atop, salog) ug lateral loads (hangin, linog). Ang ricecrete nagpuno sa mga espasyo tali sa mga frame members, nagkompleto sa building envelope. Apan, ang ricecrete dili lang passive filler — nakatampo usab kini sa structural behavior sa building pinaagi sa pagpatig-a sa frame batok sa lateral forces.",
      },
      {
        type: "heading",
        level: 2,
        text: "Frame-Infill Interaction",
        text_ceb: "Interaksyon sa Frame-Infill",
      },
      {
        type: "paragraph",
        text: "When ricecrete is packed around the bamboo frame and cures, it bonds to the frame members and acts as a shear panel — resisting the sideways forces that would otherwise rack (lean) the frame. A wall bay filled with ricecrete is significantly stiffer than the same frame bay with only diagonal bracing. This is a major structural benefit of the hybrid system.",
        text_ceb:
          "Kung ang ricecrete gipakete palibot sa bamboo frame ug nagcure, nagsumpay kini sa mga frame members ug naglihok isip shear panel — nagresist sa mga sideways forces nga kung dili motikyas (motakilid) ang frame. Ang wall bay nga puno sa ricecrete mas lig-on kaysa sa pareho nga frame bay nga may diagonal bracing lang. Kini usa ka dako nga structural benefit sa hybrid system.",
      },
      {
        type: "list",
        items: [
          "A solid ricecrete infill panel in a standard wall bay can replace diagonal bracing for lateral resistance",
          "The ricecrete must be positively connected to the frame (bamboo lath ties or wire wraps) — loose contact is not sufficient for shear transfer",
          "Wall bays with large openings (doors, windows) provide less shear resistance — compensate with additional bracing in adjacent solid bays",
          "Never rely on ricecrete alone for lateral resistance on all four building sides — maintain bracing as a backup system in at least two wall lines",
        ],
        items_ceb: [
          "Ang solid ricecrete infill panel sa standard wall bay makapuli sa diagonal bracing para sa lateral resistance",
          "Ang ricecrete kinahanglan positibo nga konektado sa frame (bamboo lath ties o wire wraps) — ang loose contact dili igo para sa shear transfer",
          "Ang mga wall bay nga may dako nga mga opening (pultahan, bintana) naghatag og gamay nga shear resistance — kompensaha gamit ang dugang nga bracing sa kasikbit nga solid bays",
          "Ayaw gyud pagsalig sa ricecrete lang para sa lateral resistance sa tanang upat ka kilid sa building — ipadayon ang bracing isip backup system sa labing menos duha ka wall lines",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Expansion Gaps",
        text_ceb: "Expansion Gaps",
      },
      {
        type: "paragraph",
        text: "Bamboo and ricecrete are different materials that respond differently to temperature and moisture changes. Bamboo shrinks as it dries further after construction and expands slightly in humid conditions. Ricecrete is relatively stable once cured. Without accommodation for this differential movement, cracks will develop at the frame-infill boundary.",
        text_ceb:
          "Ang bamboo ug ricecrete lain-lain nga materyales nga lain ang reaksyon sa temperature ug pagbag-o sa moisture. Ang bamboo mokulo samtang magpadayon paguga pagkahuman sa konstruksyon ug moburot og gamay sa basa nga kondisyon. Ang ricecrete medyo estable na kung nacure. Kung walay allowance para niini nga differential movement, mga crack ang magtungha sa boundary sa frame-infill.",
      },
      {
        type: "list",
        items: [
          "Allow a 3–5 mm expansion gap between the ricecrete infill and the bamboo posts at the top and sides of each infill panel",
          "Do NOT pack ricecrete tightly against the underside of beams — leave a 5 mm gap at the top of the wall, filled later with a flexible lime-based filler",
          "Frame connection ties (bamboo laths or wire) cross this gap and maintain the structural connection while allowing slight movement",
          "The lime render coat applied over the finished wall bridges these small gaps and hides them visually",
        ],
        items_ceb: [
          "Tugoti ang 3–5 mm expansion gap tali sa ricecrete infill ug sa bamboo posts sa ibabaw ug mga kilid sa matag infill panel",
          "AYAW i-pack ang ricecrete og hugot batok sa ilalom sa mga beam — biyai ang 5 mm gap sa ibabaw sa bungbong, pun-on og flexible lime-based filler sa ulahi",
          "Ang frame connection ties (bamboo laths o wire) motabok niini nga gap ug magpadayon sa structural connection samtang nagtugot og gamay nga paglihok",
          "Ang lime render coat nga gibutang ibabaw sa nahuman nga bungbong magsumpay niini nga mga gamay nga gaps ug magtago kanila sa mata",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Connection Detailing",
        text_ceb: "Pagdetalye sa Koneksyon",
      },
      {
        type: "paragraph",
        text: "The physical connection between the bamboo frame and the ricecrete infill must be strong enough to transfer shear forces but flexible enough to tolerate movement. The bamboo lath tie method is the most effective approach.",
        text_ceb:
          "Ang pisikal nga koneksyon tali sa bamboo frame ug sa ricecrete infill kinahanglan igo nga kusog aron magbalhin sa shear forces pero flexible nga igo aron makatugot sa paglihok. Ang bamboo lath tie method mao ang pinaka-epektibo nga pamaagi.",
      },
      {
        type: "step",
        text: "Before casting, nail or screw short bamboo lath pieces (200 × 30 mm) horizontally into each bamboo post at 400 mm vertical spacing. These laths protrude 100 mm into the wall cavity on each side of the post.",
        text_ceb:
          "Sa dili pa mag-cast, i-nail o i-screw ang mubo nga bamboo lath pieces (200 × 30 mm) nga pahalayo sa matag bamboo post sa 400 mm vertical spacing. Kini nga mga lath mogawas og 100 mm sa wall cavity sa matag kilid sa post.",
      },
      {
        type: "step",
        text: "As you pack ricecrete during casting, embed these lath ties fully in the ricecrete. The cured ricecrete grips the laths and creates a positive mechanical connection to the frame.",
        text_ceb:
          "Samtang nagpack ka og ricecrete atol sa casting, ibaon kini nga mga lath ties sa ricecrete. Ang nacure nga ricecrete mogunit sa mga lath ug maghimo og positibo nga mechanical connection ngadto sa frame.",
      },
      {
        type: "step",
        text: "At the beam (top of the wall), wrap galvanized wire around the beam with loops extending 100 mm downward into the last ricecrete lift. This prevents the top of the wall from pulling away from the beam.",
        text_ceb:
          "Sa beam (ibabaw sa bungbong), pugsi og galvanized wire palibot sa beam nga may mga loop nga mogawas og 100 mm paubos ngadto sa kataposang ricecrete lift. Kini nagpugong sa ibabaw sa bungbong sa pagbulag gikan sa beam.",
      },
      {
        type: "heading",
        level: 2,
        text: "Thermal Bridging",
        text_ceb: "Thermal Bridging",
      },
      {
        type: "paragraph",
        text: "A thermal bridge occurs wherever a more conductive material penetrates an insulating layer. Bamboo posts passing through the ricecrete wall create thermal bridges — heat transfers through the bamboo faster than through the ricecrete, reducing overall wall insulation performance.",
        text_ceb:
          "Ang thermal bridge mahitabo bisan asa ang mas conductive nga materyales mo-penetrate sa insulating layer. Ang bamboo posts nga moagi sa ricecrete wall naghimo og mga thermal bridge — ang init mobalhin pinaagi sa bamboo nga mas paspas kaysa pinaagi sa ricecrete, nagpamenos sa overall wall insulation performance.",
      },
      {
        type: "list",
        items: [
          "Impact: bamboo has a thermal conductivity of approximately 0.3–0.5 W/m·K versus ricecrete's 0.10–0.15 W/m·K — bamboo conducts heat 2–4× faster",
          "Effect: in hot Philippine conditions, bamboo posts can transfer exterior heat into the interior, creating warm spots on the wall",
          "Mitigation: keep the exterior face of bamboo posts flush with or slightly inset from the exterior ricecrete surface, and cover with lime render to reduce direct sun exposure",
          "In practice: the thermal bridging effect is modest because bamboo posts are small in cross-section relative to the total wall area. A 100 mm post in a 3 m wall bay represents only ~3% of the wall area",
        ],
        items_ceb: [
          "Epekto: ang bamboo adunay thermal conductivity nga mga 0.3–0.5 W/m·K batok sa ricecrete nga 0.10–0.15 W/m·K — ang bamboo mag-conduct og init nga 2–4× mas paspas",
          "Resulta: sa init nga Philippine conditions, ang bamboo posts makabalhin sa gawas nga init sa sulod, naghimo og mainit nga mga spot sa bungbong",
          "Pagpamenos: ipadayon ang gawas nga nawong sa bamboo posts nga flush o gamay nga naka-inset gikan sa gawas nga ricecrete surface, ug tabonan og lime render aron maminusan ang direkta nga exposure sa adlaw",
          "Sa praktis: ang thermal bridging effect gamay ra tungod ang bamboo posts gamay sa cross-section kumpara sa total wall area. Ang 100 mm post sa 3 m wall bay nagrepresenta lang og ~3% sa wall area",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Weatherproofing the Frame-Infill Junction",
        text_ceb: "Pagweatherproof sa Frame-Infill Junction",
      },
      {
        type: "paragraph",
        text: "The junction between the bamboo frame and the ricecrete is the most vulnerable point for water infiltration. Rainwater running down the bamboo post can enter the crack between post and infill, wetting the interior of the wall.",
        text_ceb:
          "Ang junction tali sa bamboo frame ug sa ricecrete mao ang pinakahuyang nga punto para sa pagsulod sa tubig. Ang tubig-ulan nga modagayday sa bamboo post makasulod sa crack tali sa post ug infill, magbabasa sa sulod sa bungbong.",
      },
      {
        type: "list",
        items: [
          "The lime render coat is the primary weather barrier — apply it continuously over both the ricecrete surface and the exposed post faces",
          "At posts, wrap galvanized mesh around the post (one layer) before rendering to provide a key for the lime render to grip",
          "Ensure the roof overhang is generous (900+ mm) to minimize direct rain on the wall surface",
          "At the base of the wall, the stem wall and DPC prevent rising damp from reaching the frame-infill junction",
        ],
        items_ceb: [
          "Ang lime render coat mao ang primary weather barrier — ibutang kini nga padayon ibabaw sa ricecrete surface ug sa mga exposed post faces",
          "Sa mga post, pugsi og galvanized mesh palibot sa post (usa ka layer) sa dili pa mag-render aron maghatag og sumpayan para sa lime render",
          "Siguroa nga ang roof overhang dako (900+ mm) aron maminusan ang direkta nga ulan sa nawong sa bungbong",
          "Sa base sa bungbong, ang stem wall ug DPC nagpugong sa rising damp sa pag-abot sa frame-infill junction",
        ],
      },
      {
        type: "tip",
        text: "The beauty of the hybrid system is that each material compensates for the other's weakness. Bamboo provides strength and ductility that ricecrete lacks. Ricecrete provides fire protection, insulation, and moisture buffering that bamboo alone cannot achieve. Together they create a wall system that outperforms either material individually.",
        text_ceb:
          "Ang katahom sa hybrid system mao nga ang matag materyales nagkompensa sa kahuyang sa usa. Ang bamboo naghatag og kalig-on ug ductility nga kulang sa ricecrete. Ang ricecrete naghatag og fire protection, insulation, ug moisture buffering nga dili makab-ot sa bamboo lang. Magkauban naghimo sila og wall system nga mas labaw kaysa sa bisan unsa nga materyales nga usa ra.",
      },
    ],
  },
  {
    id: "b-lesson-4",
    title: "Floor Systems and Slabs",
    title_ceb: "Mga Sistema sa Salog ug Slabs",
    duration: "12 min",
    content: [
      {
        type: "overview",
        items: [
          "Build a concrete slab-on-grade — the only floor system we recommend for bamboo-ricecrete buildings",
          "Install a continuous moisture barrier so concrete never touches bamboo or ricecrete",
          "Design proper footings with rebar tie-ins to the slab",
          "Understand why moisture isolation is the single most critical detail in the floor system",
        ],
        items_ceb: [
          "Pagtukod og concrete slab-on-grade — ang bugtong sistema sa salog nga among girekomenda para sa bamboo-ricecrete buildings",
          "Pag-install og padayon nga moisture barrier aron ang concrete dili gyud modapit sa kawayan o ricecrete",
          "Pagdisenyo og husto nga footings nga may rebar tie-ins ngadto sa slab",
          "Pagsabot kung ngano ang moisture isolation mao ang pinaka-kritikal nga detalye sa sistema sa salog",
        ],
      },
      {
        type: "paragraph",
        text: "For bamboo-ricecrete buildings, we recommend one floor system: a concrete slab-on-grade with proper footings and a continuous moisture barrier. Other options — compacted earth, raised bamboo platforms — have their place in traditional construction, but for a permanent, durable building that protects both your bamboo structure and ricecrete walls, a well-built concrete slab is the right foundation.",
        text_ceb:
          "Para sa bamboo-ricecrete buildings, usa ra ka sistema sa salog ang among girekomenda: concrete slab-on-grade nga may husto nga footings ug padayon nga moisture barrier. Ang ubang mga opsyon — compacted earth, raised bamboo platforms — adunay kaugalingon nga lugar sa tradisyonal nga konstruksyon, pero para sa permanente, lig-on nga building nga nagprotektar sa imong bamboo structure ug ricecrete walls, ang maayong pagkatukod nga concrete slab mao ang sakto nga pundasyon.",
      },
      {
        type: "warning",
        text: "Concrete must NEVER directly touch bamboo or ricecrete. Concrete wicks moisture continuously, and that moisture will rot bamboo and degrade ricecrete over time. Every point where concrete meets an organic material must have a moisture barrier — no exceptions.",
        text_ceb:
          "Ang concrete DILI GYUD direkta modapit sa kawayan o ricecrete. Ang concrete padayon nga nagwicks og moisture, ug ang maong moisture magdunot sa kawayan ug maguba sa ricecrete sa paglabay sa panahon. Ang matag punto diin ang concrete nagkita sa organic material kinahanglan adunay moisture barrier — walay exception.",
      },
      {
        type: "heading",
        level: 2,
        text: "Why Concrete Slab-on-Grade",
        text_ceb: "Ngano Concrete Slab-on-Grade",
      },
      {
        type: "paragraph",
        text: "A concrete slab-on-grade gives you a hard, durable, moisture-proof surface that handles heavy traffic and is easy to clean. For bamboo-ricecrete buildings, the slab also serves as the foundation base on which the stem wall sits. It provides a consistent, level surface for your entire structure and acts as a termite barrier when properly detailed.",
        text_ceb:
          "Ang concrete slab-on-grade naghatag kanimo og tig-a, lig-on, moisture-proof nga gabon nga makaaatubang sa bug-at nga trapiko ug sayon limpyohan. Para sa bamboo-ricecrete buildings, ang slab nagsilbi usab isip foundation base diin ang stem wall molingkod. Naghatag kini og konsistente, lebel nga gabon para sa tibuok nimong istruktura ug nagsilbi isip termite barrier kung husto ang detalye.",
      },
      {
        type: "list",
        items: [
          "Durable: handles any residential use — living rooms, kitchens, bathrooms, work areas",
          "Moisture-proof: prevents ground moisture from reaching your bamboo and ricecrete",
          "Termite barrier: termites cannot penetrate an intact concrete slab",
          "Level base: provides the flat, consistent surface your stem wall and bamboo posts need",
          "Low maintenance: no periodic re-treatment or replacement like bamboo floor slats",
        ],
        items_ceb: [
          "Lig-on: makaaatubang sa bisan unsa nga residential nga paggamit — sala, kusina, banyo, trabahoan",
          "Moisture-proof: nagpugong sa moisture sa yuta nga moabot sa imong kawayan ug ricecrete",
          "Termite barrier: ang mga anay dili makalusot sa intact nga concrete slab",
          "Lebel nga base: naghatag sa patag, konsistente nga gabon nga gikinahanglan sa imong stem wall ug bamboo posts",
          "Gamay nga maintenance: walay periodic re-treatment o pag-ilis sama sa bamboo floor slats",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "The Moisture Barrier — The Most Critical Detail",
        text_ceb: "Ang Moisture Barrier — Ang Pinaka-Kritikal nga Detalye",
      },
      {
        type: "paragraph",
        text: "This is the detail that makes or breaks your building. Concrete wicks moisture from the ground continuously — even a slab that looks dry on top is pulling water up through capillary action. If that moisture reaches your bamboo posts or ricecrete walls, it will cause rot and degradation within a few years. The solution is a continuous polyethylene moisture barrier under the slab and a damp-proof course (DPC) at every point where concrete meets bamboo or ricecrete.",
        text_ceb:
          "Kini ang detalye nga nagbuhat o nagguba sa imong building. Ang concrete padayon nga nagwicks og moisture gikan sa yuta — bisan ang slab nga morag uga sa ibabaw padayon nga nagbira og tubig pinaagi sa capillary action. Kung ang maong moisture moabot sa imong bamboo posts o ricecrete walls, magcause kini og dunot ug degradation sulod sa pipila ka tuig. Ang solusyon mao ang padayon nga polyethylene moisture barrier ubos sa slab ug damp-proof course (DPC) sa matag punto diin ang concrete nagkita sa kawayan o ricecrete.",
      },
      {
        type: "list",
        items: [
          "Under-slab barrier: lay 0.2 mm (200 micron) polyethylene sheeting over the compacted gravel base before pouring concrete. Overlap all seams by 200 mm minimum and tape them. Turn the barrier up at the edges to meet the stem wall DPC",
          "Stem wall DPC: lay a strip of polyethylene or bituminous DPC on top of the stem wall before any ricecrete or bamboo touches it. This prevents the stem wall from wicking moisture into the wall above",
          "Post bases: every bamboo post must sit on a moisture barrier — never directly on concrete. Use a flat stone, a bituminous pad, or a polyethylene separator between the concrete footing and the bamboo",
          "Continuity: the under-slab barrier, the edge turn-up, and the stem wall DPC must form one continuous moisture break. Any gap in this system becomes the weak point where moisture enters",
        ],
        items_ceb: [
          "Under-slab barrier: ibutang ang 0.2 mm (200 micron) polyethylene sheeting ibabaw sa compacted gravel base sa dili pa mag-bubo og concrete. I-overlap ang tanan nga seams og 200 mm minimum ug i-tape. Ibali ang barrier pataas sa mga kilid aron makameet sa stem wall DPC",
          "Stem wall DPC: ibutang ang strip sa polyethylene o bituminous DPC ibabaw sa stem wall sa dili pa ang bisan unsa nga ricecrete o kawayan modapit niini. Nagpugong kini sa stem wall nga magwicks og moisture ngadto sa bungbong sa ibabaw",
          "Post bases: matag bamboo post kinahanglan molingkod sa moisture barrier — dili gyud direkta sa concrete. Gamita ang patag nga bato, bituminous pad, o polyethylene separator tali sa concrete footing ug kawayan",
          "Pagkapadayon: ang under-slab barrier, ang edge turn-up, ug ang stem wall DPC kinahanglan magporma og usa ka padayon nga moisture break. Bisan unsa nga gap niini nga sistema mahimong weak point diin mosulod ang moisture",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Proper Footings with Rebar Tie-Ins",
        text_ceb: "Husto nga Footings nga may Rebar Tie-Ins",
      },
      {
        type: "paragraph",
        text: "The slab is not just a flat sheet of concrete — it needs thickened footings under every wall line and post location. These footings carry the building loads down to the soil and are tied into the slab with rebar so the entire system works as one monolithic structure.",
        text_ceb:
          "Ang slab dili lang patag nga sheet sa concrete — nanginahanglan kini og gipabaga nga footings ubos sa matag linya sa bungbong ug lokasyon sa poste. Kini nga mga footings nagdala sa mga load sa building paubos sa yuta ug gi-tie-in ngadto sa slab gamit ang rebar aron ang tibuok sistema magtrabaho isip usa ka monolithic structure.",
      },
      {
        type: "step",
        text: "Excavate footings along all wall lines and at post locations. Footings should be a minimum of 300 mm wide and 300 mm deep below the bottom of the slab. In weak or sandy soil, increase to 400 mm wide and 400 mm deep.",
        text_ceb:
          "Kalota ang mga footings sa tanan nga linya sa bungbong ug sa mga lokasyon sa poste. Ang mga footings kinahanglan minimum 300 mm lapad ug 300 mm giladmon ubos sa ilalom sa slab. Sa maluya o buhanginon nga yuta, i-increase ngadto sa 400 mm lapad ug 400 mm giladmon.",
      },
      {
        type: "step",
        text: "Place rebar in every footing. Use 10 mm or 12 mm deformed rebar. Lay two continuous bars along the bottom of the footing, supported on 50 mm concrete spacers (biscuits) to maintain proper cover. Add stirrups or ties at 300 mm spacing.",
        text_ceb:
          "Ibutang ang rebar sa matag footing. Gamita ang 10 mm o 12 mm deformed rebar. Ibutang ang duha ka padayon nga bars sa ilalom sa footing, gisuportahan sa 50 mm concrete spacers (biscuits) aron mapadayon ang husto nga cover. Idugang ang mga stirrups o ties sa 300 mm spacing.",
      },
      {
        type: "step",
        text: "Tie the footing rebar into the slab mesh. The slab should have welded wire mesh (6 mm wire, 200 x 200 mm grid) or rebar grid (10 mm at 300 mm centres each way). Use tie wire to connect the slab reinforcement to the footing rebar so the slab and footings act together as one unit.",
        text_ceb:
          "I-tie ang footing rebar ngadto sa slab mesh. Ang slab kinahanglan adunay welded wire mesh (6 mm wire, 200 x 200 mm grid) o rebar grid (10 mm sa 300 mm centres matag direksyon). Gamita ang tie wire aron ikonektar ang slab reinforcement ngadto sa footing rebar aron ang slab ug footings magtrabaho isip usa ka unit.",
      },
      {
        type: "step",
        text: "At post locations, cast vertical rebar stubs (dowels) into the footing — these will connect to the bamboo post base connection (as covered in Lesson 2). The dowels should extend at least 300 mm above the finished slab level.",
        text_ceb:
          "Sa mga lokasyon sa poste, i-cast ang vertical rebar stubs (dowels) ngadto sa footing — kini magkonektar sa bamboo post base connection (sama sa gihisgutan sa Lesson 2). Ang mga dowels kinahanglan mogawas og labing menos 300 mm ibabaw sa nahuman nga slab level.",
      },
      {
        type: "heading",
        level: 2,
        text: "Slab Build-Up — Layer by Layer",
        text_ceb: "Slab Build-Up — Layer by Layer",
      },
      {
        type: "paragraph",
        text: "Build the slab from the bottom up in the correct sequence. Every layer serves a purpose — skipping one compromises the whole system.",
        text_ceb:
          "Tukura ang slab gikan sa ubos pataas sa husto nga pagkasunod. Matag layer adunay katuyoan — ang pagskip sa usa makompromiso ang tibuok sistema.",
      },
      {
        type: "list",
        items: [
          "1. Compacted subgrade: compact the natural soil in 100 mm layers using a hand tamper or plate compactor until firm and level",
          "2. Gravel base: spread 100 mm of compacted gravel (Class A or equivalent) — this provides drainage and a stable base for the moisture barrier",
          "3. Moisture barrier: lay 0.2 mm polyethylene sheeting over the gravel. Overlap seams 200 mm, tape all joints, and turn up at the edges",
          "4. Rebar and mesh: set the footing rebar and slab mesh on 50 mm spacers. Tie all connections with wire. Check that vertical post dowels are plumb",
          "5. Concrete pour: pour 100 mm of concrete (3000 PSI / 20 MPa minimum) over the entire area. Vibrate or tamp to remove air pockets. Use a screed bar to level",
          "6. Finish: steel trowel for a smooth hard surface. Slightly rough finish if you plan to tile or add a ricecrete screed topping later",
          "7. Cure: keep the slab moist for 7 days minimum — cover with polyethylene or wet burlap. Do not allow it to dry out in the first week",
        ],
        items_ceb: [
          "1. Compacted subgrade: i-compact ang natural nga yuta sa 100 mm layers gamit ang hand tamper o plate compactor hangtod lig-on ug lebel",
          "2. Gravel base: ibuklad ang 100 mm sa compacted gravel (Class A o katumbas) — naghatag kini og drainage ug stable base para sa moisture barrier",
          "3. Moisture barrier: ibutang ang 0.2 mm polyethylene sheeting ibabaw sa gravel. I-overlap ang seams 200 mm, i-tape ang tanan nga joints, ug ibali pataas sa mga kilid",
          "4. Rebar ug mesh: ibutang ang footing rebar ug slab mesh sa 50 mm spacers. I-tie ang tanan nga koneksyon gamit ang wire. Susiha nga ang vertical post dowels patindog",
          "5. Pag-bubo sa concrete: ibubo ang 100 mm sa concrete (3000 PSI / 20 MPa minimum) sa tibuok lugar. I-vibrate o i-tamp aron matangtang ang air pockets. Gamita ang screed bar aron malebel",
          "6. Finish: steel trowel para sa hamis nga lig-on nga gabon. Gamay nga rough finish kung magplano ka og tile o magdugang og ricecrete screed topping sa ulahi",
          "7. Pag-cure: ipadayon ang slab nga basa sulod sa 7 ka adlaw minimum — taboni og polyethylene o basa nga burlap. Ayaw tugoti nga mamala sa unang semana",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Common Mistakes to Avoid",
        text_ceb: "Kasagaran nga mga Sayop nga Likayan",
      },
      {
        type: "list",
        items: [
          "Skipping the moisture barrier: this is the number one failure in natural building floors. Without it, ground moisture wicks up through the concrete and rots every organic material it touches. Non-negotiable — always install the barrier",
          "Letting bamboo posts sit directly on concrete: even with a moisture barrier under the slab, the top surface of the slab or footing still wicks moisture. Every bamboo post needs its own moisture separator — a flat stone, bituminous pad, or polyethylene layer",
          "Casting ricecrete directly against concrete: ricecrete will wick moisture from the concrete and degrade. Always place a DPC between any concrete surface and any ricecrete",
          "No rebar tie-ins: a slab without tied footings can crack along the wall lines where loads are concentrated. The rebar connections make the slab and footings work as one structure",
          "Pouring concrete on soft ground: if the subgrade is not compacted, the slab will settle unevenly and crack. Take the time to compact properly in layers",
          "Forgetting post dowels: if you do not cast the vertical rebar dowels into the footing while the concrete is wet, you will have to drill and epoxy them later — which is more expensive and weaker. Plan post locations before the pour",
        ],
        items_ceb: [
          "Pagskip sa moisture barrier: kini ang number one failure sa natural building floors. Kung wala kini, ang moisture sa yuta modagayday pinaagi sa concrete ug magdunot sa matag organic material nga madapit niini. Dili nego-negotiable — kanunay i-install ang barrier",
          "Pagpatindog og bamboo posts direkta sa concrete: bisan may moisture barrier ubos sa slab, ang ibabaw nga gabon sa slab o footing padayon nga nagwicks og moisture. Matag bamboo post nanginahanglan og kaugalingon nga moisture separator — patag nga bato, bituminous pad, o polyethylene layer",
          "Pag-cast og ricecrete direkta batok sa concrete: ang ricecrete magwicks og moisture gikan sa concrete ug mabungkag. Kanunay ibutang ang DPC tali sa bisan unsa nga concrete surface ug bisan unsa nga ricecrete",
          "Walay rebar tie-ins: ang slab nga walay gi-tie nga footings mahimo mabuak sa mga linya sa bungbong diin nakonsentrar ang mga load. Ang rebar connections naghimo sa slab ug footings nga magtrabaho isip usa ka structure",
          "Pag-bubo og concrete sa maluya nga yuta: kung ang subgrade dili compacted, ang slab malubog nga dili pareho ug mabuak. Hugoti ang oras sa pag-compact sa husto pinaagi sa layers",
          "Pagkalimot sa post dowels: kung dili ka mag-cast sa vertical rebar dowels ngadto sa footing samtang basa pa ang concrete, kinahanglan ka mag-drill ug mag-epoxy sa ulahi — nga mas mahal ug mas maluya. Planoa ang mga lokasyon sa poste sa dili pa ang pag-bubo",
        ],
      },
      {
        type: "tip",
        text: "Think of the moisture barrier system like a bathtub sitting under your building. The polyethylene under the slab is the bottom of the tub. The edge turn-ups are the sides. The DPC on the stem wall is the rim. If there is any gap, water gets in. Make it continuous and overlap generously.",
        text_ceb:
          "Hunahunaa ang moisture barrier system sama sa bathtub nga naglingkod ubos sa imong building. Ang polyethylene ubos sa slab mao ang ilalom sa tub. Ang edge turn-ups mao ang mga kilid. Ang DPC sa stem wall mao ang rim. Kung adunay bisan unsa nga gap, mosulod ang tubig. Buhata kini nga padayon ug i-overlap og daghan.",
      },
    ],
  },
  {
    id: "b-lesson-5",
    title: "Utilities and Services Integration",
    title_ceb: "Integrasyon sa mga Utility ug Serbisyo",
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
        items_ceb: [
          "Planoha ang tanan nga utility routes sa dili pa mag-cast og ricecrete walls",
          "I-embed ang electrical conduit ug junction boxes atol sa wall casting",
          "I-ruta ang plumbing aron malikayan ang pagpenetrate sa ricecrete kung mahimo",
          "Pagdisenyo og natural ventilation strategies para sa tropical comfort",
        ],
      },
      {
        type: "youtube",
        videoId: "WTfd2_MoNxI",
        title: "Suggested Video: Electrical and Plumbing in a Natural Building",
        title_ceb: "Gisugyot nga Video: Elektrikal ug Plumbing sa Natural Building",
        caption: "This Cob House shows how to integrate electrical conduit, junction boxes, and plumbing into natural building walls — the same planning principles apply to ricecrete construction.",
        caption_ceb: "Gipakita sa This Cob House kung giunsa pag-integrate ang electrical conduit, junction boxes, ug plumbing sa mga bungbong sa natural building — pareho nga mga prinsipyo sa pagplano ang magamit sa ricecrete construction.",
      },
      {
        type: "paragraph",
        text: "A building is not habitable until it has electrical, plumbing, and ventilation systems. In bamboo-ricecrete construction, these services must be planned and partially installed before you start casting walls — because once the ricecrete is in place, you cannot chase channels or cut holes without damaging the wall. This lesson covers the critical planning-before-casting approach for each utility type.",
        text_ceb:
          "Ang building dili kapuy-an hangtod wala kini og electrical, plumbing, ug ventilation systems. Sa bamboo-ricecrete construction, kini nga mga serbisyo kinahanglan planohon ug partially i-install sa dili pa mag-sugod sa pag-cast sa mga bungbong — tungod kung naa na ang ricecrete, dili na ka makahimo og channels o makabuho kung dili madaot ang bungbong. Kini nga leksyon naglangkob sa kritikal nga planning-before-casting approach para sa matag klase sa utility.",
      },
      {
        type: "warning",
        text: "Plan ALL utility routes and positions BEFORE you start casting ricecrete. You cannot cut channels into cured ricecrete like you can with concrete block. Retrofit work after casting is extremely difficult and compromises wall integrity. Get it right on paper first.",
        text_ceb:
          "Planoha ang TANAN nga utility routes ug mga posisyon SA DILI PA mag-sugod sa pag-cast og ricecrete. Dili ka makahimo og channels sa nacure nga ricecrete sama sa mahimo nimo sa concrete block. Ang retrofit work pagkahuman sa casting lisod kaayo ug makompromiso ang kalig-on sa bungbong. Planoa sa papel una.",
      },
      {
        type: "heading",
        level: 2,
        text: "Electrical Conduit",
        text_ceb: "Electrical Conduit",
      },
      {
        type: "paragraph",
        text: "PVC electrical conduit is embedded directly in the ricecrete wall during casting. The conduit protects the wiring and allows future cable replacement without disturbing the wall.",
        text_ceb:
          "Ang PVC electrical conduit direkta nga gi-embed sa ricecrete wall atol sa casting. Ang conduit nagprotektar sa wiring ug nagtugot sa pag-ilis sa cable sa umaabot nga walay pagdisturbo sa bungbong.",
      },
      {
        type: "step",
        text: "Before casting begins, create an electrical layout plan showing the position of every switch, outlet, light point, and distribution panel. Mark these positions on the bamboo frame with a marker.",
        text_ceb:
          "Sa dili pa magsugod ang casting, paghimo og electrical layout plan nga nagpakita sa posisyon sa matag switch, outlet, light point, ug distribution panel. Markahi kini nga mga posisyon sa bamboo frame gamit ang marker.",
      },
      {
        type: "step",
        text: "Install PVC conduit (20 mm orange electrical conduit is standard in the Philippines) by attaching it to the bamboo frame with cable ties or wire before formwork goes up. Run conduit vertically from outlets/switches up to the beam level, then horizontally along the beam to the distribution panel.",
        text_ceb:
          "I-install ang PVC conduit (20 mm orange electrical conduit ang standard sa Pilipinas) pinaagi sa pag-attach niini sa bamboo frame gamit ang cable ties o wire sa dili pa ang formwork isaka. I-ruta ang conduit nga patindog gikan sa outlets/switches pataas sa beam level, dayon pahalayo sa beam ngadto sa distribution panel.",
      },
      {
        type: "step",
        text: "At outlet and switch positions, install standard PVC electrical boxes (utility boxes) fastened to the bamboo frame. These will be flush with the finished wall surface — set them at the correct depth (accounting for wall thickness and render).",
        text_ceb:
          "Sa mga posisyon sa outlet ug switch, i-install ang standard PVC electrical boxes (utility boxes) nga gikabit sa bamboo frame. Kini magkaflush sa nahuman nga nawong sa bungbong — ibutang sila sa sakto nga giladmon (gikonsiderar ang gibag-on sa bungbong ug render).",
      },
      {
        type: "step",
        text: "When packing ricecrete, carefully pack around the conduit and boxes. Tamp gently near conduit to avoid displacing it. After the wall cures, pull wires through the conduit and make connections.",
        text_ceb:
          "Kung nagpack og ricecrete, pag-amping sa pagpack palibot sa conduit ug boxes. Ipit og hinay duol sa conduit aron dili mausab ang posisyon. Pagkahuman og cure sa bungbong, ibira ang mga wire pinaagi sa conduit ug buhata ang mga koneksyon.",
      },
      {
        type: "list",
        items: [
          "Standard outlet height: 300 mm above finished floor level",
          "Standard switch height: 1200 mm above finished floor level",
          "Distribution panel: 1500 mm above finished floor, accessible from inside, near the service entrance",
          "All electrical work must comply with the Philippine Electrical Code (PEC) — hire a licensed electrician for final connections and inspection",
        ],
        items_ceb: [
          "Standard outlet height: 300 mm ibabaw sa nahuman nga floor level",
          "Standard switch height: 1200 mm ibabaw sa nahuman nga floor level",
          "Distribution panel: 1500 mm ibabaw sa nahuman nga salog, accessible gikan sa sulod, duol sa service entrance",
          "Ang tanan nga electrical work kinahanglan mosunod sa Philippine Electrical Code (PEC) — pagkuha og licensed electrician para sa final connections ug inspection",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Plumbing Routes",
        text_ceb: "Mga Ruta sa Plumbing",
      },
      {
        type: "paragraph",
        text: "Plumbing in ricecrete buildings is best kept external or in accessible service cavities rather than embedded in the wall. Unlike electrical conduit (which is maintenance-free once installed), plumbing connections can leak and need periodic repair — burying them in a solid wall makes maintenance nearly impossible.",
        text_ceb:
          "Ang plumbing sa ricecrete buildings pinakamaayo kung externo o sa accessible service cavities kaysa i-embed sa bungbong. Dili sama sa electrical conduit (nga walay maintenance kung naka-install na), ang mga koneksyon sa plumbing mahimong motulo ug nanginahanglan og periodic repair — ang pagtago kanila sa solid wall naghimo sa maintenance nga hapit imposible.",
      },
      {
        type: "list",
        items: [
          "Supply pipes: run externally along the wall surface, clipped to bamboo posts, or through the roof space. Cover with a timber or bamboo boxing for a neat appearance",
          "Drain pipes: always external or below the floor slab — never embed drain pipes in ricecrete walls",
          "If embedding is unavoidable (e.g., a shower mixer valve): install the pipe inside a larger sleeve pipe allowing removal and replacement",
          "Access panels: install removable plywood panels at critical valve and connection points for inspection and repair",
        ],
        items_ceb: [
          "Supply pipes: i-ruta sa gawas sa nawong sa bungbong, gikabit sa bamboo posts, o pinaagi sa roof space. Tabonan og timber o bamboo boxing para sa limpyo nga itsura",
          "Drain pipes: kanunay externo o ubos sa floor slab — ayaw gyud i-embed ang drain pipes sa ricecrete walls",
          "Kung dili malikayan ang pag-embed (pananglitan, shower mixer valve): i-install ang pipe sulod sa mas dako nga sleeve pipe nga nagtugot sa pagtangtang ug pagpuli",
          "Access panels: i-install ang removable plywood panels sa kritikal nga valve ug connection points para sa inspection ug repair",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Outlets and Switches: Planning Before Casting",
        text_ceb: "Mga Outlet ug Switch: Pagplano sa Dili Pa Mag-cast",
      },
      {
        type: "paragraph",
        text: "The most common utility mistake in ricecrete construction is forgetting to position outlet boxes before casting. Moving an outlet after the wall is built requires cutting a large hole in cured ricecrete, routing new conduit, patching, and re-rendering — at 10× the effort and cost of doing it right the first time.",
        text_ceb:
          "Ang pinakakommon nga sayop sa utility sa ricecrete construction mao ang pagkalimot sa pagposisyon sa outlet boxes sa dili pa mag-cast. Ang pagbalhin og outlet pagkahuman matukod ang bungbong nanginahanglan og pagputol og dako nga buho sa nacure nga ricecrete, pag-ruta og bag-o nga conduit, pag-patch, ug pag-render pag-usab — sa 10× nga paningkamot ug gasto sa pagbuhat niini og sakto sa unang higayon.",
      },
      {
        type: "tip",
        text: "Walk through the building plan room by room and visualize daily life: where will the refrigerator go? The TV? The phone charger? The bedside lamp? Mark every outlet position on the frame before casting begins. It is far cheaper to install an extra outlet now than to add one after the wall is finished.",
        text_ceb:
          "Lakawa ang building plan kwarto-kwarto ug hunahunaa ang inadlaw nga kinabuhi: asa ibutang ang refrigerator? Ang TV? Ang phone charger? Ang bedside lamp? Markahi ang matag posisyon sa outlet sa frame sa dili pa magsugod ang casting. Mas barato ang pag-install og extra outlet karon kaysa pagdugang og usa pagkahuman mahuman ang bungbong.",
      },
      {
        type: "heading",
        level: 2,
        text: "Rainwater Harvesting",
        text_ceb: "Pagkolekta sa Tubig-Ulan",
      },
      {
        type: "paragraph",
        text: "Bamboo buildings are naturally suited to rainwater collection. The roof area and generous eave overhang provide a large catchment surface, and bamboo can be used to fabricate custom gutters.",
        text_ceb:
          "Ang bamboo buildings natural nga angay para sa pagkolekta sa tubig-ulan. Ang roof area ug dako nga eave overhang naghatag og dako nga catchment surface, ug ang bamboo magamit sa pag-fabricate og custom gutters.",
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
        items_ceb: [
          "Bamboo gutters: tunga ang dako nga dayametra nga bamboo culm (120+ mm) sa gitas-on, tangtanga ang internal diaphragms, ug ikabit sa eave aron kolektahon ang runoff. I-seal ang mga joints gamit ang silicone o lime putty",
          "Downpipes: tibuok bamboo poles nga gitusok ang mga diaphragm, o PVC pipe — ikonektar sa storage tank",
          "Storage: raised polyethylene water tank (1,000–5,000 liters) ang standard Philippine rural setup. Iisa ang tank sa bamboo o concrete platform para sa gravity-fed water pressure",
          "First-flush diverter: i-install ang simple first-flush device (usa ka patindog nga PVC pipe nga mapuno ug mag-divert sa unang hugaw nga runoff sa dili pa moabot ang limpyo nga tubig sa tank)",
          "Angay nga roof material: CGI roofing mao ang pinakamaayo nga catchment surface — hamis, non-toxic, ug sayon limpyohan",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Ventilation Design",
        text_ceb: "Disenyo sa Ventilation",
      },
      {
        type: "paragraph",
        text: "Ricecrete walls are vapor-permeable — they breathe naturally, which helps moderate indoor humidity. However, the building still needs active ventilation (air movement) for occupant comfort and indoor air quality, especially in the Philippine tropical climate.",
        text_ceb:
          "Ang ricecrete walls vapor-permeable — natural kini nga nagginhawa, nga nagtabang sa pagmoderate sa indoor humidity. Apan, ang building nanginahanglan gihapon og aktibo nga ventilation (paglihok sa hangin) para sa comfort sa nagpuyo ug indoor air quality, labi na sa Philippine tropical climate.",
      },
      {
        type: "list",
        items: [
          "Cross-ventilation: design window openings on opposite walls to allow prevailing wind to pass through the building. In most Philippine locations, the prevailing wind comes from the east or northeast",
          "High-low ventilation: place openings near the floor (cool air inlet) and near the ceiling (hot air exhaust). Hot air rises and exits through the high openings, pulling cool air in through the low openings",
          "Ventilation gaps above ricecrete walls: leave a 50–100 mm gap between the top of the ricecrete infill and the beam, covered with mesh to keep insects out. This allows hot air to move between rooms and escape at roof level",
          "Ceiling fans: plan electrical conduit and outlet boxes for ceiling fan mounting at the roof beam level",
        ],
        items_ceb: [
          "Cross-ventilation: pagdisenyo og mga window openings sa pinatas-an nga mga bungbong aron makapaagi ang prevailing wind sa building. Sa kadaghanan nga Philippine locations, ang prevailing wind gikan sa sidlakan o northeast",
          "High-low ventilation: ibutang ang mga opening duol sa salog (bugnaw nga hangin inlet) ug duol sa ceiling (init nga hangin exhaust). Ang init nga hangin motaas ug mogawas pinaagi sa taas nga mga opening, nagkahig og bugnaw nga hangin sulod pinaagi sa ubos nga mga opening",
          "Ventilation gaps ibabaw sa ricecrete walls: biyai ang 50–100 mm gap tali sa ibabaw sa ricecrete infill ug sa beam, gitabonan og mesh aron mapugngan ang mga insekto. Kini nagtugot sa init nga hangin sa paglihok tali sa mga kwarto ug mogawas sa roof level",
          "Ceiling fans: planoha ang electrical conduit ug outlet boxes para sa ceiling fan mounting sa roof beam level",
        ],
      },
      {
        type: "paragraph",
        text: "The key lesson for all utility integration is this: plan on paper first, install conduit and boxes before casting, and keep plumbing accessible. The small investment of planning time saves enormous cost and frustration later.",
        text_ceb:
          "Ang pangunahing leksyon para sa tanan nga utility integration mao kini: planoha sa papel una, i-install ang conduit ug boxes sa dili pa mag-cast, ug ipadayon ang plumbing nga accessible. Ang gamay nga investment sa pagplano nakatipig og dako nga gasto ug kasamok sa ulahi.",
      },
    ],
  },
  {
    id: "b-lesson-6",
    title: "Module Project: Design a Hybrid Foundation",
    title_ceb: "Proyekto sa Module: Pagdisenyo og Hybrid Foundation",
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
        items_ceb: [
          "Pagdisenyo og kompleto nga foundation layout para sa 4×5 m bamboo-ricecrete room",
          "Ispecify ang mga detalye sa connection, floor system, ug utility routes",
          "I-calculate ang gidaghanon sa concrete ug paghimo og cost estimate",
          "Paghimo og foundation design package nga andam na para sa konstruksyon",
        ],
      },
      {
        type: "paragraph",
        text: "In this project, you will design a complete foundation system for a small bamboo-ricecrete building — a single-room structure approximately 4 × 5 m. This exercise brings together everything from this module: foundation types, bamboo-to-concrete connections, hybrid wall detailing, floor systems, and utility planning. Your deliverable is a foundation design package ready for construction.",
        text_ceb:
          "Sa kini nga proyekto, magdisenyo ka og kompleto nga foundation system para sa gamay nga bamboo-ricecrete building — usa ka single-room structure nga mga 4 × 5 m. Kini nga ehersisyo nagtipon sa tanan gikan niini nga module: mga klase sa foundation, bamboo-to-concrete connections, hybrid wall detailing, floor systems, ug utility planning. Ang imong deliverable mao ang foundation design package nga andam na para sa konstruksyon.",
      },
      {
        type: "heading",
        level: 2,
        text: "Project Brief",
        text_ceb: "Deskripsyon sa Proyekto",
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
        items_ceb: [
          "Building: usa ka kwarto, 4 × 5 m internal dimensions, 2.7 m floor-to-beam height",
          "Istruktura: bamboo post-and-beam frame nga may ricecrete infill walls",
          "Atop: hip roof sa 30° pitch, CGI covering",
          "Site: tuoha nga lig-on nga laterite soil nga ang water table mas lalim sa 2 m (i-adjust kung lain ang tinuod nga kondisyon sa imong site)",
          "Pultahan: usa ka 900 × 2100 mm door opening",
          "Bintana: duha ka 1000 × 1000 mm window openings",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 1: Foundation Plan",
        text_ceb: "Lakang 1: Foundation Plan",
      },
      {
        type: "step",
        text: "Sketch a foundation plan showing the building footprint, all post locations (probably 8–10 posts for this size), and the foundation type at each location. For this project, use concrete pad footings with raised plinths at each post, connected by a strip foundation or stem wall under the wall lines.",
        text_ceb:
          "Idrowing ang foundation plan nga nagpakita sa building footprint, tanang lokasyon sa post (tingali 8–10 ka posts para niini nga gidak-on), ug ang klase sa foundation sa matag lokasyon. Para niini nga proyekto, gamita ang concrete pad footings nga may raised plinths sa matag post, konektado pinaagi sa strip foundation o stem wall ubos sa mga linya sa bungbong.",
      },
      {
        type: "step",
        text: "Dimension the pad footings: assume each post carries approximately 5–8 kN (roof + wall weight). On firm laterite soil (bearing capacity ~100 kPa), a 300 × 300 mm pad is sufficient. Include these calculations in your plan.",
        text_ceb:
          "I-dimension ang pad footings: tuo-a nga ang matag post nagdala og mga 5–8 kN (gibug-aton sa atop + bungbong). Sa lig-on nga laterite soil (bearing capacity ~100 kPa), igo na ang 300 × 300 mm pad. Ilakip kini nga mga kalkulasyon sa imong plano.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 2: Plinth Design",
        text_ceb: "Lakang 2: Disenyo sa Plinth",
      },
      {
        type: "step",
        text: "Design the concrete plinth at each post: specify height (minimum 200 mm above finished grade), cross-section (200 × 200 mm), reinforcement (4 × 10 mm vertical rebar with 6 mm ties at 150 mm spacing), and the bamboo-to-concrete connection method (recommend rebar-and-stone method with stone moisture barrier for all posts).",
        text_ceb:
          "Idesign ang concrete plinth sa matag post: ispecify ang gitas-on (minimum 200 mm ibabaw sa nahuman nga grade), cross-section (200 × 200 mm), reinforcement (4 × 10 mm vertical rebar nga may 6 mm ties sa 150 mm spacing), ug ang bamboo-to-concrete connection method (girekomenda ang rebar-and-stone method nga may stone moisture barrier para sa tanan nga posts).",
      },
      {
        type: "step",
        text: "Detail the stem wall between plinths: 150 mm wide × 200 mm above grade, with a DPC membrane on top. Show how the ricecrete infill sits on the stem wall.",
        text_ceb:
          "Idetalye ang stem wall tali sa mga plinth: 150 mm lapad × 200 mm ibabaw sa grade, nga may DPC membrane sa ibabaw. Ipakita kung giunsa ang ricecrete infill molingkod sa stem wall.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 3: Materials List",
        text_ceb: "Lakang 3: Lista sa mga Materyales",
      },
      {
        type: "list",
        items: [
          "Concrete: calculate total volume for pad footings, plinths, and stem walls. Estimate in m³ and number of 40 kg cement bags (at 1:2:4 mix ratio)",
          "Rebar: 10 mm for pads and plinths, 6 mm for ties — calculate total length in meters",
          "Flat stones for moisture barriers: one per post (8–10 total), drilled with 14–16 mm centre hole",
          "DPC membrane: calculate total length in meters (perimeter of building × number of wall lines)",
          "Polyethylene moisture barrier: building footprint area in m² (for under the floor slab if applicable)",
          "Gravel: sub-base volume for footings and floor",
        ],
        items_ceb: [
          "Concrete: i-calculate ang total volume para sa pad footings, plinths, ug stem walls. I-estimate sa m³ ug gidaghanon sa 40 kg cement bags (sa 1:2:4 mix ratio)",
          "Rebar: 10 mm para sa pads ug plinths, 6 mm para sa ties — i-calculate ang total length sa metros",
          "Patag nga mga bato para sa moisture barriers: usa sa matag post (8–10 ka total), gibuhoan og 14–16 mm centre hole",
          "DPC membrane: i-calculate ang total length sa metros (perimeter sa building × gidaghanon sa wall lines)",
          "Polyethylene moisture barrier: building footprint area sa m² (para sa ubos sa floor slab kung angay)",
          "Gravel: sub-base volume para sa footings ug floor",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 4: Construction Sequence",
        text_ceb: "Lakang 4: Sunod-sunod sa Konstruksyon",
      },
      {
        type: "list",
        items: [
          "Day 1: Excavate footing pits and foundation trenches",
          "Day 2: Tie rebar, set vertical rebar pins at each post location, pour concrete (all pads and stem walls in one pour if possible)",
          "Days 3–9: Cure concrete (7 days minimum). During this time, prepare bamboo posts and beams.",
          "Day 10: Install DPC, erect bamboo posts on plinths, begin beam installation",
        ],
        items_ceb: [
          "Adlaw 1: Pagkalot sa footing pits ug foundation trenches",
          "Adlaw 2: Paghigot sa rebar, pagbutang sa vertical rebar pins sa matag lokasyon sa post, pagbubo sa concrete (tanang pads ug stem walls sa usa ka bubo kung mahimo)",
          "Adlaw 3–9: Pagcure sa concrete (7 ka adlaw minimum). Niining panahona, andama ang bamboo posts ug beams.",
          "Adlaw 10: I-install ang DPC, itindog ang bamboo posts sa plinths, sugdi ang pag-install sa beam",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 5: Cost Estimate",
        text_ceb: "Lakang 5: Estimate sa Gasto",
      },
      {
        type: "paragraph",
        text: "Estimate the total foundation cost in Philippine pesos. Use local material prices from hardware stores in your area. Typical budget ranges for a 4 × 5 m building foundation:",
        text_ceb:
          "I-estimate ang total foundation cost sa Philippine pesos. Gamita ang lokal nga presyo sa materyales gikan sa mga hardware stores sa imong lugar. Kasagaran nga budget range para sa 4 × 5 m building foundation:",
      },
      {
        type: "list",
        items: [
          "Cement (approximately 15–20 bags at ₱250–₱300 each): ₱3,750–₱6,000",
          "Gravel and sand: ₱2,000–₱4,000",
          "Rebar and tie wire: ₱2,000–₱3,500",
          "Flat stones for moisture barriers (8–10 pcs, locally sourced): ₱0–₱500",
          "DPC membrane: ₱500–₱1,000",
          "Labor (if hiring, 2 workers × 3 days): ₱3,000–₱5,000",
          "Estimated total foundation cost: ₱12,750–₱22,000",
        ],
        items_ceb: [
          "Semento (mga 15–20 ka sako sa ₱250–₱300 matag usa): ₱3,750–₱6,000",
          "Gravel ug balas: ₱2,000–₱4,000",
          "Rebar ug tie wire: ₱2,000–₱3,500",
          "Patag nga mga bato para sa moisture barriers (8–10 ka piraso, lokal nga gikuha): ₱0–₱500",
          "DPC membrane: ₱500–₱1,000",
          "Labor (kung magpasweldo, 2 ka trabahante × 3 ka adlaw): ₱3,000–₱5,000",
          "Estimated total foundation cost: ₱12,750–₱22,000",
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
          "Foundation plan sketch with dimensions and post locations",
          "Plinth detail drawing showing height, rebar pin, stone moisture barrier, and bamboo connection",
          "Stem wall detail showing relationship to ricecrete infill above",
          "Complete materials list with quantities and local unit prices",
          "Construction sequence with timeline (days)",
          "Total cost estimate in Philippine pesos",
        ],
        items_ceb: [
          "Foundation plan sketch nga may mga dimensyon ug lokasyon sa post",
          "Plinth detail drawing nga nagpakita sa gitas-on, rebar pin, bato nga moisture barrier, ug bamboo connection",
          "Stem wall detail nga nagpakita sa relasyon ngadto sa ricecrete infill sa ibabaw",
          "Kompleto nga lista sa materyales nga may gidaghanon ug lokal nga unit prices",
          "Sunod-sunod sa konstruksyon nga may timeline (mga adlaw)",
          "Total cost estimate sa Philippine pesos",
        ],
      },
      {
        type: "tip",
        text: "This foundation design becomes the first page of your building plans. A clear, detailed foundation plan gives confidence to your construction crew and demonstrates professionalism to clients. Keep it as a template — adjust dimensions for different building sizes.",
        text_ceb:
          "Kini nga foundation design mahimong unang pahina sa imong building plans. Ang klaro, detalyado nga foundation plan naghatag og kompyansa sa imong construction crew ug nagpakita og propesyonalismo sa mga kliyente. Tipigi kini isip template — i-adjust ang mga dimensyon para sa lain-lain nga gidak-on sa building.",
      },
    ],
  },
]
