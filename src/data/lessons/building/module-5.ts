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
          "Cast a raised plinth or insert a steel pipe sleeve into the wet concrete to connect the bamboo post (see Lesson 2)",
        ],
        items_ceb: [
          "Kasagaran nga gidak-on: 400 × 400 × 200 mm para sa single-storey bamboo buildings sa lig-on nga yuta",
          "Mas dako nga pads (600 × 600 mm) para sa humok o clay nga mga yuta, o para sa mga post nga nagdala og bug-at nga load sa atop",
          "Giladmon: ilalom sa pad labing menos 300 mm ubos sa grade (ubos sa topsoil layer)",
          "Reinforcement: usa ka layer sa 10 mm rebar sa grid pattern (3 ka bars sa matag direksyon) para sa crack control",
          "Mag-cast og raised plinth o magbutang og steel pipe sleeve sa basa nga concrete aron makonektar ang bamboo post (tan-awa ang Leksyon 2)",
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
          "Cast a steel pipe sleeve or rebar pin into the plinth top for the bamboo connection",
          "Apply a damp-proof course (DPC) — a strip of bituminous membrane — on the plinth top before installing the bamboo post",
          "The plinth is the single most effective defense against bamboo decay — never omit it",
        ],
        items_ceb: [
          "Gitas-on: minimum 200 mm ibabaw sa nahuman nga grade — 300 mm o labaw pa sa mga lugar nga prone sa baha",
          "Dayametra o cross-section: 200 × 200 mm o 200 mm dayametra, depende sa gidak-on sa post",
          "Mag-cast og steel pipe sleeve o rebar pin ngadto sa ibabaw sa plinth para sa bamboo connection",
          "Magbutang og damp-proof course (DPC) — usa ka strip sa bituminous membrane — sa ibabaw sa plinth sa dili pa i-install ang bamboo post",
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
    title: "Bamboo-to-Concrete Connections",
    title_ceb: "Mga Bamboo-to-Concrete Connections",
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
        items_ceb: [
          "I-install ang girekomenda nga steel pipe sleeve connection method",
          "Itandi ang upat ka pamaagi sa connection gikan sa pinakamaayo hangtod sa pinakadautan",
          "Sabta ang mga kinahanglanon sa uplift resistance para sa typhoon zones",
          "Pugngan ang pagbalhin sa moisture tali sa concrete ug bamboo",
        ],
      },
      {
        type: "paragraph",
        text: "The connection between your bamboo posts and their concrete foundations is the most critical detail in the entire building. Get it right and the building stands firm for decades. Get it wrong and you face moisture decay, wind uplift failure, or posts that slowly shift out of position. This lesson covers four connection methods — from best practice to worst — so you can choose and execute the right approach for your project.",
        text_ceb:
          "Ang koneksyon tali sa imong bamboo posts ug ilang concrete foundations mao ang pinaka-kritikal nga detalye sa tibuok building. Kung sakto kini, ang building mobarog nga lig-on sulod sa mga dekada. Kung sayop, mag-atubang ka og moisture decay, wind uplift failure, o mga post nga hinay-hinay nga mausab sa posisyon. Kini nga leksyon naglangkob sa upat ka pamaagi sa koneksyon — gikan sa pinakamaayo hangtod sa pinakadautan — aron makapili ka ug mabuhat ang sakto nga pamaagi para sa imong proyekto.",
      },
      {
        type: "heading",
        level: 2,
        text: "Steel Pipe Sleeve (Recommended)",
        text_ceb: "Steel Pipe Sleeve (Girekomenda)",
      },
      {
        type: "paragraph",
        text: "A short section of galvanized steel pipe is cast vertically into the concrete plinth. The bamboo post slides over or into the pipe, and the gap is filled with mortar. This is the best all-around method: it provides positive uplift resistance, allows precise post positioning, and creates an air gap between the bamboo and concrete that prevents moisture transfer.",
        text_ceb:
          "Usa ka mubo nga seksyon sa galvanized steel pipe ang gi-cast nga patindog sa concrete plinth. Ang bamboo post mosulod ibabaw o sa sulod sa pipe, ug ang gintang gipuno og mortar. Kini ang pinakamaayo sa tanang pamaagi: naghatag kini og positibo nga uplift resistance, nagtugot sa tukma nga pagposisyon sa post, ug naghimo og air gap tali sa bamboo ug concrete nga nagpugong sa pagbalhin sa moisture.",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m5/steel-pipe-sleeve-connection.jpg",
        alt: "Four photographs of steel pipe sleeve bamboo connections: (a) steel clamp bands securing bamboo to steel pipes under load testing, (b) steel base plate foundation connection with bamboo posts and diagonal braces, (c) assembled bamboo space frame using steel sleeve connectors, (d) close-up of a steel sleeve clamp joining two bamboo culms",
        alt_ceb:
          "Upat ka litrato sa steel pipe sleeve bamboo connections: (a) steel clamp bands nga nagsiguro sa bamboo ngadto sa steel pipes ubos sa load testing, (b) steel base plate foundation connection nga may bamboo posts ug diagonal braces, (c) na-assemble nga bamboo space frame gamit ang steel sleeve connectors, (d) close-up sa steel sleeve clamp nga nag-apil sa duha ka bamboo culms",
        caption: "Steel pipe sleeve connections — steel pipes and clamp bands create strong, reliable joints between bamboo members and foundations (source: MDPI Buildings)",
        caption_ceb:
          "Steel pipe sleeve connections — ang steel pipes ug clamp bands naghimo og lig-on, kasaligan nga mga joints tali sa bamboo members ug foundations (tinubdan: MDPI Buildings)",
      },
      {
        type: "step",
        text: "Select a galvanized steel pipe with an outside diameter approximately 20–30 mm smaller than the bamboo post's interior diameter. For a 100 mm bamboo post, use a 75 mm pipe. Pipe length: 400 mm (200 mm cast into the concrete, 200 mm protruding above).",
        text_ceb:
          "Pagpili og galvanized steel pipe nga ang outside diameter mga 20–30 mm mas gamay kaysa sa interior diameter sa bamboo post. Para sa 100 mm bamboo post, gamita ang 75 mm pipe. Gitas-on sa pipe: 400 mm (200 mm gi-cast sa concrete, 200 mm motaas ibabaw).",
      },
      {
        type: "step",
        text: "Cast the pipe into the concrete plinth while the concrete is still wet. Ensure the pipe is perfectly vertical (check with a spirit level in two perpendicular directions) and centered on the footing.",
        text_ceb:
          "I-cast ang pipe ngadto sa concrete plinth samtang basa pa ang concrete. Siguroa nga ang pipe perpekto nga patindog (susiha gamit ang spirit level sa duha ka perpendicular nga direksyon) ug nakasentro sa footing.",
      },
      {
        type: "step",
        text: "After concrete cures (7+ days), prepare the bamboo post: drill out or punch through the internal diaphragms (node walls) in the base of the post to a depth of at least 250 mm so the pipe can enter.",
        text_ceb:
          "Pagkahuman og cure sa concrete (7+ ka adlaw), andama ang bamboo post: buhoan o tusoka ang internal diaphragms (node walls) sa base sa post hangtod sa giladmon nga labing menos 250 mm aron makasulod ang pipe.",
      },
      {
        type: "step",
        text: "Apply a DPC membrane (bituminous strip) on the plinth top around the pipe. Slide the bamboo post over the pipe. Check plumb.",
        text_ceb:
          "Magbutang og DPC membrane (bituminous strip) sa ibabaw sa plinth palibot sa pipe. Isuot ang bamboo post ibabaw sa pipe. Susiha ang plumb.",
      },
      {
        type: "step",
        text: "Fill the gap between the pipe and bamboo interior with sand-cement mortar (3:1). This locks the post in place and provides a solid bearing surface. Allow mortar to cure for 3 days before applying lateral loads.",
        text_ceb:
          "Pun-a ang gintang tali sa pipe ug sa sulod sa bamboo og sand-cement mortar (3:1). Kini ang molocking sa post sa lugar ug naghatag og solid bearing surface. Tugoti ang mortar nga mo-cure sulod sa 3 ka adlaw sa dili pa magbutang og lateral loads.",
      },
      {
        type: "tip",
        text: "The pipe sleeve method has three advantages over every other method: the steel pipe resists uplift (critical in typhoon zones), the mortar fill creates a rigid post base, and the raised plinth plus DPC keeps moisture away from the bamboo. Use this method for all primary structural posts.",
        text_ceb:
          "Ang pipe sleeve method adunay tulo ka bentaha kaysa sa bisan unsa nga pamaagi: ang steel pipe makaresist sa uplift (kritikal sa typhoon zones), ang mortar fill naghimo og rigid post base, ug ang raised plinth uban sa DPC nagpadayon sa moisture palayo sa bamboo. Gamita kini nga pamaagi para sa tanan nga primary structural posts.",
      },
      {
        type: "heading",
        level: 2,
        text: "Anchor Bolt System",
        text_ceb: "Anchor Bolt System",
      },
      {
        type: "paragraph",
        text: "A J-bolt (L-shaped threaded rod) is cast into the concrete plinth with the threaded end protruding upward. The bamboo post has its base internode filled with mortar, a hole is drilled through the mortar-filled base, and the post is bolted down onto the plinth.",
        text_ceb:
          "Usa ka J-bolt (L-shaped threaded rod) ang gi-cast sa concrete plinth nga ang threaded end motaas pataas. Ang bamboo post gipuno sa mortar ang base internode, gibuhoan og buho sa mortar-filled base, ug ang post gi-bolt paubos ngadto sa plinth.",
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
        items_ceb: [
          "J-bolt: 12 mm diameter threaded rod, gi-bend sa J-shape nga may 100 mm hook nga gisulod sa concrete",
          "Protrusion: 150–200 mm ibabaw sa plinth top — igo aron moagi sa bamboo base ug makadawat og washer ug nut",
          "Bamboo preparation: pun-a og mortar ang base internode, i-cure 3 ka adlaw, dayon buhoan og 14 mm buho sa mortar fill aron madawat ang bolt",
          "Assembly: DPC sa ibabaw sa plinth, bamboo post ibabaw sa bolt, dako nga washer (50 mm) ug nut nga gihugtan pag-ayo",
          "Bentaha: simple, barato, naghatag og maayo nga uplift resistance",
          "Limitasyon: dili kaayo mapasaylo sa mga sayop sa pagposisyon sa post kaysa sa pipe sleeve — ang posisyon sa bolt kinahanglan tukma",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Raised Plinth with Cap Plate (Best for Engineered Structures)",
        text_ceb: "Raised Plinth nga may Cap Plate (Pinakamaayo para sa Engineered Structures)",
      },
      {
        type: "paragraph",
        text: "For higher-end or engineered bamboo buildings, a steel cap plate is bolted to the plinth top. The cap plate has a raised edge or welded collar that the bamboo post sits into, plus bolt holes for through-bolting the post to the plate. This provides the most precise, adjustable, and strongest connection.",
        text_ceb:
          "Para sa mas taas nga kalidad o engineered bamboo buildings, usa ka steel cap plate ang gi-bolt sa ibabaw sa plinth. Ang cap plate adunay raised edge o welded collar diin ang bamboo post molingkod, dugang pa og mga bolt holes para sa through-bolting sa post ngadto sa plate. Kini naghatag sa pinakatukma, adjustable, ug pinakakusog nga koneksyon.",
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
        items_ceb: [
          "Cap plate: 6 mm steel plate, 200 × 200 mm, nga may central collar (75 mm pipe stub) nga gi-weld",
          "Gi-bolt sa plinth gamit ang 4 × anchor bolts nga gi-cast sa concrete",
          "Ang bamboo post mosulod ibabaw sa collar, gipuno og mortar, ug gi-through-bolt sa plate",
          "Nagtugot sa tukma nga leveling gamit ang shims tali sa plate ug plinth",
          "Pinakamahal nga opsyon — angay para sa komersyal o public buildings",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Direct Embedment — Why NOT to Do This",
        text_ceb: "Direct Embedment — Ngano DILI Kini Buhaton",
      },
      {
        type: "paragraph",
        text: "Direct embedment means setting the bamboo post directly into wet concrete at ground level or in a hole in the ground. This was once common practice but is now considered the worst possible bamboo-to-foundation connection.",
        text_ceb:
          "Ang direct embedment nagpasabot nga ibutang ang bamboo post direkta sa basa nga concrete sa ground level o sa buho sa yuta. Kini kaniadto kasagaran nga buhaton pero karon giisip na nga pinakadautan nga bamboo-to-foundation connection.",
      },
      {
        type: "warning",
        text: "Never embed bamboo directly in concrete or soil. Concrete is porous and wicks moisture into the bamboo by capillary action. The bamboo at the concrete interface remains permanently damp — the perfect environment for rot and termites. A directly embedded post will fail in 2–5 years even if it was chemically treated. Always elevate bamboo above concrete on a plinth with a DPC barrier.",
        text_ceb:
          "Ayaw gyud i-embed ang bamboo direkta sa concrete o yuta. Ang concrete porous ug magwick sa moisture ngadto sa bamboo pinaagi sa capillary action. Ang bamboo sa concrete interface magpabilin nga permanente nga basa — ang perpekto nga environment para sa pagdunot ug mga anay. Ang direkta nga gi-embed nga post mapakyas sulod sa 2–5 ka tuig bisan pa kung gi-chemically treated. Kanunay iisa ang bamboo ibabaw sa concrete sa usa ka plinth nga may DPC barrier.",
      },
      {
        type: "list",
        items: [
          "Moisture wicking: concrete pulls ground moisture upward and transfers it to the bamboo — accelerating decay at the most critical structural point",
          "No inspectability: the bamboo-concrete interface is hidden — you cannot see decay developing until the post fails",
          "No replaceability: if the post base rots, you cannot remove and replace it without demolishing the foundation",
          "No uplift resistance: the bamboo can lift straight out of the socket under wind uplift",
        ],
        items_ceb: [
          "Moisture wicking: ang concrete nagkuha sa ground moisture pataas ug nagbalhin niini ngadto sa bamboo — nagpadali sa pagdunot sa pinaka-kritikal nga structural point",
          "Dili ma-inspeksyon: ang bamboo-concrete interface natago — dili nimo makita ang pagdunot nga nagalambo hangtod mapakyas ang post",
          "Dili mapulihan: kung ang base sa post madunot, dili nimo kini matangtang ug mapulihan kung dili gub-on ang foundation",
          "Walay uplift resistance: ang bamboo mahimong direkta nga maisa gikan sa socket ubos sa wind uplift",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Choosing the Right Method",
        text_ceb: "Pagpili sa Sakto nga Pamaagi",
      },
      {
        type: "list",
        items: [
          "Budget residential projects: anchor bolt system — lowest cost, good performance when executed correctly",
          "Standard residential and pavilion projects: steel pipe sleeve — best balance of cost, strength, and moisture protection",
          "Commercial or public buildings: cap plate system — highest precision and strength, justified by the project scale",
          "Never: direct embedment — regardless of project type or budget",
        ],
        items_ceb: [
          "Budget residential projects: anchor bolt system — pinakababang gasto, maayo nga performance kung sakto ang pagbuhat",
          "Standard residential ug pavilion projects: steel pipe sleeve — pinakamaayo nga balanse sa gasto, kalig-on, ug proteksyon sa moisture",
          "Komersyal o public buildings: cap plate system — pinakataas nga katukma ug kalig-on, angay sa gidak-on sa proyekto",
          "Ayaw gyud: direct embedment — bisag unsa pa nga klase sa proyekto o budget",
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
          "Compare four floor systems: compacted earth, concrete slab, raised bamboo, and hybrid",
          "Match floor type to site conditions and building use",
          "Install moisture barriers and termite protection",
          "Design raised bamboo floors for flood-prone areas",
        ],
        items_ceb: [
          "Itandi ang upat ka sistema sa salog: compacted earth, concrete slab, raised bamboo, ug hybrid",
          "Ipares ang klase sa salog sa kondisyon sa site ug paggamit sa building",
          "Pag-install og moisture barriers ug termite protection",
          "Pagdisenyo og raised bamboo floors para sa mga lugar nga prone sa baha",
        ],
      },
      {
        type: "paragraph",
        text: "The floor is the surface your occupants interact with every day, and in the Philippines it must handle moisture, flooding risk, termites, and tropical heat. This lesson covers the four main floor options for bamboo-ricecrete buildings and helps you choose the right system for your project conditions.",
        text_ceb:
          "Ang salog mao ang gabon nga makig-interact ang imong mga namuyo matag adlaw, ug sa Pilipinas kinahanglan kini makadumala sa moisture, risgo sa baha, anay, ug tropical nga kainit. Kini nga leksyon naglangkob sa upat ka pangunahing opsyon sa salog para sa bamboo-ricecrete buildings ug nagtabang kanimo sa pagpili sa sakto nga sistema para sa kondisyon sa imong proyekto.",
      },
      {
        type: "heading",
        level: 2,
        text: "Compacted Earth with Lime Stabilization",
        text_ceb: "Compacted Earth nga may Lime Stabilization",
      },
      {
        type: "paragraph",
        text: "The simplest and lowest-cost floor option: compact the natural soil within the building footprint and add a lime-stabilized surface layer. This is the traditional Philippine bahay kubo floor approach, updated with modern stabilization for durability.",
        text_ceb:
          "Ang pinakasimple ug pinakababang gasto nga opsyon sa salog: i-compact ang natural nga yuta sulod sa building footprint ug idugang ang lime-stabilized surface layer. Kini ang tradisyonal nga bahay kubo floor approach sa Pilipinas, gi-update gamit ang moderno nga stabilization para sa kadugayan.",
      },
      {
        type: "list",
        items: [
          "Process: excavate topsoil, compact subgrade in 100 mm layers using a hand tamper or plate compactor, then apply a 50–75 mm finish layer of lime-stabilized earth (10% hydrated lime mixed with local soil)",
          "Advantages: lowest cost, uses local materials, breathable floor surface, compatible with the natural building ethos",
          "Disadvantages: susceptible to moisture in wet areas, requires re-compaction if water floods in, not suitable for areas with high water tables",
          "Best for: dry inland areas, outdoor covered spaces (pavilions), utility rooms, and storage areas",
        ],
        items_ceb: [
          "Proseso: kalota ang topsoil, i-compact ang subgrade sa 100 mm layers gamit ang hand tamper o plate compactor, dayon ibutang ang 50–75 mm finish layer sa lime-stabilized earth (10% hydrated lime nga gisagol sa lokal nga yuta)",
          "Mga bentaha: pinakababang gasto, naggamit og lokal nga materyales, breathable floor surface, angay sa natural building ethos",
          "Mga disbentaha: madali mabasa sa mga basa nga lugar, nanginahanglan og pag-compact pag-usab kung mabaha, dili angay sa mga lugar nga taas ang water table",
          "Pinakamaayo para sa: uga nga inland areas, outdoor covered spaces (pavilions), utility rooms, ug storage areas",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Concrete Slab-on-Grade",
        text_ceb: "Concrete Slab-on-Grade",
      },
      {
        type: "paragraph",
        text: "A concrete slab is the standard modern floor for Philippine construction. It provides a hard, durable, moisture-proof surface that handles heavy traffic and is easy to clean. For bamboo-ricecrete buildings, the slab also serves as the foundation base on which the stem wall and wall infill sit.",
        text_ceb:
          "Ang concrete slab mao ang standard moderno nga salog para sa Philippine construction. Naghatag kini og tig-a, dugay, moisture-proof nga gabon nga makaaatubang sa bug-at nga trapiko ug sayon limpyohan. Para sa bamboo-ricecrete buildings, ang slab nagsilbi usab isip foundation base diin ang stem wall ug wall infill molingkod.",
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
        items_ceb: [
          "Build-up: 100 mm compacted gravel, polyethylene moisture barrier (0.2 mm minimum), 100 mm concrete slab nga may welded wire mesh reinforcement",
          "Gipabaga nga mga kilid: i-increase ang gibag-on sa slab ngadto sa 200–300 mm ubos sa mga linya sa bungbong aron ma-act isip combined slab ug strip footing",
          "Finish: steel trowel para sa hamis nga lig-on nga gabon, o biyai og gamay nga rough para sa ulahi nga tile o screed application",
          "Mga bentaha: lig-on, moisture-proof, termite barrier, makadala sa bisan unsa nga paggamit",
          "Mga disbentaha: pinakataas nga gasto, heat-conducting (init nga slab sa tropical sun), zero insulation value",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Raised Bamboo Floor",
        text_ceb: "Raised Bamboo Floor",
      },
      {
        type: "paragraph",
        text: "A raised floor elevates the living surface 600–1200 mm above the ground on bamboo or concrete posts. This is the traditional Philippine solution for flood-prone areas and provides excellent natural ventilation beneath the building. The floor surface is made from split bamboo or bamboo slats.",
        text_ceb:
          "Ang raised floor nag-isa sa living surface 600–1200 mm ibabaw sa yuta gamit ang bamboo o concrete posts. Kini ang tradisyonal nga solusyon sa Pilipinas para sa mga lugar nga prone sa baha ug naghatag og maayo kaayo nga natural ventilation ilalom sa building. Ang gabon sa salog gihimo gikan sa split bamboo o bamboo slats.",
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
        items_ceb: [
          "Substructure: bamboo o concrete floor posts sa 1.2–1.5 m centres, konektado pinaagi sa bamboo floor joists",
          "Gabon sa salog: split bamboo slats (Bambusa blumeana, 80–100 mm lapad) gibutang tabok sa joists nga may 5–10 mm gaps para sa ventilation",
          "Mga bentaha: flood-resilient (ang tubig moagi sa ubos), bugnaw nga underfloor ventilation, gaan, tradisyonal nga itsura",
          "Mga disbentaha: ang mga gaps sa salog dili komportable para sa ubang paggamit, nanginahanglan og periodic replacement sa bamboo slats (5–10 ka tuig nga siklo bisan may treatment), dili angay para sa bug-at nga load o wheeled equipment",
          "Gitas-on ibabaw sa yuta: minimum 600 mm para sa benepisyo sa ventilation; 1200 mm o mas taas sa flood zones (ibase sa lokal nga flood level data)",
        ],
      },
      {
        type: "tip",
        text: "In flood-prone Philippine locations (many lowland municipalities), a raised bamboo floor is the safest choice. Design the floor height to the 50-year flood level for your area, available from your municipal engineering office or PAGASA flood maps.",
        text_ceb:
          "Sa mga lugar sa Pilipinas nga prone sa baha (daghang lowland municipalities), ang raised bamboo floor mao ang pinakaluwas nga pagpili. Idesign ang gitas-on sa salog sa 50-year flood level para sa imong lugar, makuha gikan sa imong municipal engineering office o PAGASA flood maps.",
      },
      {
        type: "heading",
        level: 2,
        text: "Ricecrete Screed over Concrete",
        text_ceb: "Ricecrete Screed ibabaw sa Concrete",
      },
      {
        type: "paragraph",
        text: "A ricecrete screed is a thin layer (30–50 mm) of ricecrete applied over a concrete slab to add insulation, acoustic dampening, and a warmer feel underfoot. It is essentially a ricecrete topping coat, and it dramatically improves the comfort of a concrete floor in hot weather.",
        text_ceb:
          "Ang ricecrete screed usa ka nipis nga layer (30–50 mm) sa ricecrete nga gibutang ibabaw sa concrete slab aron idugang ang insulation, acoustic dampening, ug mas komportable nga gibati sa tiil. Usa kini ka ricecrete topping coat, ug grabe ang pag-improve sa comfort sa concrete floor sa mainit nga panahon.",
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
        items_ceb: [
          "Mix: pareho nga ricecrete mix ratio (8:1:1.5) pero mas pino nga rice husk particles — i-sieve pinaagi sa 10 mm mesh para sa mas hamis nga screed",
          "Application: ibubo ibabaw sa limpyo, gi-roughened concrete surface nga gibasa og tubig. Patagon gamit ang straight edge ug trowel og hamis",
          "Gibag-on: 30–50 mm — mas baga naghatag og mas daghan nga insulation pero nagdugang og load",
          "Curing: pareho sa wall ricecrete — tugoti og 2–4 ka semana nga magmala sa dili pa ibutang ang lime o tile finish",
          "Mga bentaha: nagdugang og insulation (mapansin nga mas bugnaw nga gabon sa salog), acoustic dampening, angay sa lime o tile finishes",
          "Mga disbentaha: dili kaayo tig-a kaysa concrete — likayi sa mga lugar nga may bug-at nga wheeled traffic",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Choosing the Right Floor for Philippine Conditions",
        text_ceb: "Pagpili sa Sakto nga Salog para sa Philippine Conditions",
      },
      {
        type: "list",
        items: [
          "Urban or suburban, no flood risk: concrete slab with optional ricecrete screed — best durability and comfort",
          "Rural, dry inland area: compacted earth with lime stabilization — lowest cost, adequate for residential use",
          "Flood-prone lowland: raised bamboo floor — proven flood-resilient solution used for generations",
          "Mixed use: combine systems — concrete slab in living areas, raised bamboo floor on a rear veranda, compacted earth in a covered outdoor kitchen",
        ],
        items_ceb: [
          "Urban o suburban, walay risgo sa baha: concrete slab nga may opsyonal nga ricecrete screed — pinakamaayo nga kadugayan ug comfort",
          "Rural, uga nga inland area: compacted earth nga may lime stabilization — pinakababang gasto, igo para sa residential nga paggamit",
          "Lowland nga prone sa baha: raised bamboo floor — napamatuod nga flood-resilient solusyon nga gigamit sulod sa mga henerasyon",
          "Mixed use: i-combine ang mga sistema — concrete slab sa living areas, raised bamboo floor sa rear veranda, compacted earth sa covered outdoor kitchen",
        ],
      },
      {
        type: "warning",
        text: "Never build directly on untreated ground without a moisture barrier. Ground moisture damages both bamboo structures (termites, rot) and ricecrete walls (wicking). At minimum, lay a polyethylene sheet under any ground-contact floor, and always maintain the stem wall and DPC at wall bases.",
        text_ceb:
          "Ayaw gyud tukod direkta sa wala gitratado nga yuta kung walay moisture barrier. Ang moisture sa yuta makadaot sa bamboo structures (anay, dunot) ug ricecrete walls (wicking). Sa minimum, ibutang ang polyethylene sheet ubos sa bisan unsa nga ground-contact floor, ug kanunay ipadayon ang stem wall ug DPC sa base sa mga bungbong.",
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
        text: "Design the concrete plinth at each post: specify height (minimum 200 mm above finished grade), cross-section (200 × 200 mm), reinforcement (4 × 10 mm vertical rebar with 6 mm ties at 150 mm spacing), and the bamboo-to-concrete connection method (recommend steel pipe sleeve for primary posts).",
        text_ceb:
          "Idesign ang concrete plinth sa matag post: ispecify ang gitas-on (minimum 200 mm ibabaw sa nahuman nga grade), cross-section (200 × 200 mm), reinforcement (4 × 10 mm vertical rebar nga may 6 mm ties sa 150 mm spacing), ug ang bamboo-to-concrete connection method (girekomenda ang steel pipe sleeve para sa primary posts).",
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
          "Steel pipe sleeves: quantity and diameter (one per post — 8–10 total)",
          "DPC membrane: calculate total length in meters (perimeter of building × number of wall lines)",
          "Polyethylene moisture barrier: building footprint area in m² (for under the floor slab if applicable)",
          "Gravel: sub-base volume for footings and floor",
        ],
        items_ceb: [
          "Concrete: i-calculate ang total volume para sa pad footings, plinths, ug stem walls. I-estimate sa m³ ug gidaghanon sa 40 kg cement bags (sa 1:2:4 mix ratio)",
          "Rebar: 10 mm para sa pads ug plinths, 6 mm para sa ties — i-calculate ang total length sa metros",
          "Steel pipe sleeves: gidaghanon ug dayametra (usa sa matag post — 8–10 ka total)",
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
          "Day 2: Tie rebar, set pipe sleeves, pour concrete (all pads and stem walls in one pour if possible)",
          "Days 3–9: Cure concrete (7 days minimum). During this time, prepare bamboo posts and beams.",
          "Day 10: Install DPC, erect bamboo posts on plinths, begin beam installation",
        ],
        items_ceb: [
          "Adlaw 1: Pagkalot sa footing pits ug foundation trenches",
          "Adlaw 2: Paghigot sa rebar, pagbutang sa pipe sleeves, pagbubo sa concrete (tanang pads ug stem walls sa usa ka bubo kung mahimo)",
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
          "Steel pipe sleeves (8–10 pcs): ₱1,500–₱2,500",
          "DPC membrane: ₱500–₱1,000",
          "Labor (if hiring, 2 workers × 3 days): ₱3,000–₱5,000",
          "Estimated total foundation cost: ₱12,750–₱22,000",
        ],
        items_ceb: [
          "Semento (mga 15–20 ka sako sa ₱250–₱300 matag usa): ₱3,750–₱6,000",
          "Gravel ug balas: ₱2,000–₱4,000",
          "Rebar ug tie wire: ₱2,000–₱3,500",
          "Steel pipe sleeves (8–10 ka pirasong): ₱1,500–₱2,500",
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
          "Plinth detail drawing showing height, steel pipe sleeve, DPC, and bamboo connection",
          "Stem wall detail showing relationship to ricecrete infill above",
          "Complete materials list with quantities and local unit prices",
          "Construction sequence with timeline (days)",
          "Total cost estimate in Philippine pesos",
        ],
        items_ceb: [
          "Foundation plan sketch nga may mga dimensyon ug lokasyon sa post",
          "Plinth detail drawing nga nagpakita sa gitas-on, steel pipe sleeve, DPC, ug bamboo connection",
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
