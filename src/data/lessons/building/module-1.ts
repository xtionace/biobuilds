import type { Lesson } from "@/types/course"

// Course A Module 1: Bamboo as a Building Material
// 6 lessons with Cebuano (Bisaya) translations

export const buildingModule1Lessons: Lesson[] = [
  // ── Lesson 1 ──────────────────────────────────────────────────────────────
  // Inlined from shared module-1 lesson2 with Cebuano translations
  {
    id: "b-lesson-1",
    title: "Understanding Bamboo as a Building Material",
    title_ceb: "Pagsabot sa Kawayan isip Materyales sa Pagtukod",
    duration: "8 min",
    content: [
      {
        type: "overview",
        items: [
          "Understand bamboo's unique structural properties compared to timber and steel",
          "Learn the anatomy of a bamboo culm — nodes, internodes, and wall structure",
          "Identify the critical role of species and age in structural performance",
          "Recognize why untreated bamboo fails and how to prevent it",
          "Apply five key principles for bamboo durability in buildings",
        ],
        items_ceb: [
          "Sabta ang talagsaong structural nga kinaiya sa kawayan kompara sa kahoy ug puthaw",
          "Tun-i ang anatomiya sa kulmo sa kawayan — mga nudo, internodes, ug istruktura sa bungbong",
          "Ilhi ang kritikal nga papel sa species ug edad sa structural performance",
          "Sabta ngano mapakyas ang wala matambal nga kawayan ug unsaon pagpugong niini",
          "Gamita ang lima ka yawe nga prinsipyo para sa kadugayan sa kawayan sa mga bilding",
        ],
      },
      {
        type: "youtube",
        videoId: "mPVc25wQc30",
        title: "Suggested Video: Building Relationship with Bamboo",
        title_ceb: "Gisugyot nga Video: Pagtukod og Relasyon sa Kawayan",
        caption: "Alhibe Farm explores the deep connection between bamboo and traditional building practices, showing how understanding the material leads to better construction.",
        caption_ceb: "Gisusi sa Alhibe Farm ang lawom nga koneksyon tali sa kawayan ug tradisyonal nga pamaagi sa pagtukod, nagpakita kung giunsa ang pagsabot sa materyales modala sa mas maayong konstruksyon.",
      },
      {
        type: "paragraph",
        text: "Before you design with bamboo, you need to understand what makes it special — and what makes it challenging. Bamboo is not just 'tropical wood.' It's a grass with structural properties that rival steel in tension and hardwood in compression, but it behaves very differently in a building.",
        text_ceb:
          "Sa dili pa ka mag-design gamit ang kawayan, kinahanglan nimo masabtan kung unsa ang naghimo niini nga espesyal — ug kung unsa ang naghimo niini nga hagit. Ang kawayan dili lang 'tropical nga kahoy.' Kini usa ka sagbot nga ang structural properties niini makatupong sa puthaw sa tension ug hardwood sa compression, pero lahi kaayo ang kinaiya niini sa usa ka bilding.",
      },
      {
        type: "heading",
        level: 2,
        text: "What Bamboo Actually Is",
        text_ceb: "Unsa Gyud ang Kawayan",
      },
      {
        type: "paragraph",
        text: "Bamboo is a giant woody grass. The hollow cylindrical stem — called a culm — grows to full height within a single rainy season and reaches structural maturity at 3–5 years. The culm wall is thicker at the base and tapers toward the top. Inside, it's hollow with solid nodes (the rings you see on the outside) spaced along its length.",
        text_ceb:
          "Ang kawayan usa ka dako nga woody nga sagbot. Ang hollow nga cylindrical nga tangkag — gitawag og kulmo — motubo sa tibuok gitas-on sulod sa usa ka ting-ulan ug makaabot sa structural maturity sa 3–5 ka tuig. Ang bungbong sa kulmo mas baga sa ubos ug nipis paingon sa tumoy. Sa sulod, hollow kini nga may solid nga mga nudo (ang mga singsing nga makita sa gawas) nga regular nakabutang sa tibuok gitas-on.",
      },
      {
        type: "paragraph",
        text: "The nodes are critical to how bamboo behaves structurally. They stiffen the culm and prevent buckling, but they're also the weakest points in tension. When designing connections, you always want to avoid cutting through a node — keep connections at the internodal sections.",
        text_ceb:
          "Ang mga nudo kritikal sa paagi sa pagdala sa kawayan og load. Nagpatig-a kini sa kulmo ug nagpugong sa buckling, pero kini usab ang pinakahuyang nga punto sa tension. Kung mag-design ka og mga connections, layo-a gyud ang pagputol sa nudo — ibutang ang mga connections sa internodal nga seksyon.",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m1/bamboo-culm-anatomy.png",
        alt: "Bamboo culm anatomy photograph showing three views: a whole green culm with labeled nodes and internodes, a transverse cut section revealing lacuna and septa, and a cross-section showing the ring of vascular bundles with a magnified microscopy inset",
        alt_ceb:
          "Litrato sa anatomiya sa kulmo sa kawayan nga nagpakita og tulo ka panglantaw: tibuok green nga kulmo nga may label sa mga nudo ug internodes, transverse cut section nga nagpakita sa lacuna ug septa, ug cross-section nga may singsing sa vascular bundles nga may magnified microscopy inset",
        caption:
          "Bamboo culm anatomy — whole culm with nodes and internodes, transverse section showing lacuna and septa, and cross-section with magnified vascular bundle detail",
        caption_ceb:
          "Anatomiya sa kulmo sa kawayan — tibuok kulmo nga may mga nudo ug internodes, transverse section nga nagpakita sa lacuna ug septa, ug cross-section nga may detalye sa vascular bundle",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m1/bamboo-wall-thickness.webp",
        alt: "Close-up of a bamboo culm cross-section showing wall thickness and hollow interior",
        alt_ceb: "Close-up sa cross-section sa kulmo sa kawayan nga nagpakita sa gibag-on sa bungbong ug hollow interior",
        caption: "Bamboo wall thickness — the ratio of wall thickness to culm diameter affects structural capacity",
        caption_ceb: "Gibag-on sa bungbong sa kawayan — ang ratio sa gibag-on sa bungbong ngadto sa diametro sa kulmo makaapekto sa structural capacity",
        size: "sm",
        layout: "float-right",
      },
      {
        type: "heading",
        level: 2,
        text: "Structural Properties You Need to Know",
        text_ceb: "Mga Structural Properties nga Kinahanglan Nimong Mahibal-an",
      },
      {
        type: "list",
        items: [
          "Tensile strength: ~160 N/mm² — roughly 3× higher than most structural timber",
          "Compressive strength: 40–80 N/mm² along the grain — comparable to good hardwood",
          "Dry density: 500–800 kg/m³ — much lighter than concrete (2,400 kg/m³) or steel (7,800 kg/m³)",
          "Flexibility: bamboo bends significantly before breaking — this is an advantage in earthquakes",
          "High strength-to-weight ratio — more load-bearing capacity per kilogram than almost any structural material",
        ],
        items_ceb: [
          "Tensile strength: ~160 N/mm² — mga 3× mas taas kaysa kadaghanan nga structural timber",
          "Compressive strength: 40–80 N/mm² sunod sa grain — katupong sa maayo nga hardwood",
          "Dry density: 500–800 kg/m³ — mas gaan kaysa concrete (2,400 kg/m³) o puthaw (7,800 kg/m³)",
          "Flexibility: ang kawayan mobawog og dako sa dili pa mabali — bentaha kini sa mga linog",
          "Taas nga strength-to-weight ratio — mas daghang load-bearing capacity matag kilo kaysa halos bisan unsang structural material",
        ],
      },
      {
        type: "tip",
        text: "In structural engineering terms, bamboo performs like a hollow steel tube — strong in the direction of its grain, weaker against splitting, and requiring careful connection design.",
        text_ceb:
          "Sa structural engineering terms, ang kawayan sama og hollow steel tube — kusgan sa direksyon sa iyang grain, huyang batok sa pagkabiyak, ug nagkinahanglan og maampingong connection design.",
      },
      {
        type: "heading",
        level: 2,
        text: "The Critical Variable: Species and Age",
        text_ceb: "Ang Kritikal nga Variable: Species ug Edad",
      },
      {
        type: "paragraph",
        text: "The numbers above vary dramatically by species, age, and moisture content. Guadua angustifolia (native to South America) and Dendrocalamus asper (common in Southeast Asia including the Philippines) are the two species most used for structural building. Both reach peak strength at 3–5 years. Bamboo harvested too young is soft and weak; too old and it becomes brittle and susceptible to insects.",
        text_ceb:
          "Ang mga numero sa ibabaw nagkalahi kaayo depende sa species, edad, ug moisture content. Ang Guadua angustifolia (taga South America) ug Dendrocalamus asper (komun sa Southeast Asia lakip ang Pilipinas) mao ang duha ka species nga labing gigamit para sa structural building. Parehong makaabot sa peak strength sa 3–5 ka tuig. Ang kawayan nga ani-on og sayo humok ug huyang; kon dugay na kaayo mahimong brittle ug daling atakehon sa mga insekto.",
      },
      {
        type: "warning",
        text: "Never use unspecified bamboo. From your earliest design drawings to final construction, always specify the species and minimum age (3–5 years, properly dried) in every design document you create.",
        text_ceb:
          "Ayaw gyud gamita ang wala matino nga kawayan. Gikan sa imong unang design drawings hangtod sa final construction, kanunay i-specify ang species ug minimum edad (3–5 ka tuig, husto nga nauga) sa matag design document nga imong himoon.",
      },
      {
        type: "heading",
        level: 2,
        text: "Why Bamboo Fails — and How to Prevent It",
        text_ceb: "Ngano Mapakyas ang Kawayan — ug Unsaon Pagpugong Niini",
      },
      {
        type: "paragraph",
        text: "Untreated bamboo exposed to moisture will rot from fungal attack within 1–3 years. Bamboo exposed to insects (particularly the powder-post beetle) can be destroyed within months. Most structural failures in bamboo buildings come not from the material being weak, but from poor detailing that lets moisture in.",
        text_ceb:
          "Ang wala matambal nga kawayan nga maekspos sa kahumid madunot gikan sa fungal attack sulod sa 1–3 ka tuig. Ang kawayan nga maekspos sa mga insekto (labi na ang powder-post beetle) mabungkag sulod sa mga bulan. Kadaghanan sa structural failures sa mga bilding sa kawayan dili tungod kay huyang ang materyales, kondili tungod sa dili maayo nga detailing nga nagpasulod sa kahumid.",
      },
      {
        type: "list",
        items: [
          "Keep bamboo off the ground — use concrete footings, raise connections above rain splash",
          "Cover bamboo from rain — wide overhanging roofs protect the structure",
          "Treat bamboo with borax solution or smoke treatment before use",
          "Design all connections to drain — no water-trapping pockets",
          "Internal bamboo (covered by roof, ventilated) lasts 25+ years when kept dry",
        ],
        items_ceb: [
          "Palayo ang kawayan sa yuta — gamita ang concrete footings, i-raise ang connections ibabaw sa rain splash",
          "Taboni ang kawayan gikan sa ulan — lapad nga overhanging roofs ang nagprotekta sa istruktura",
          "Tambali ang kawayan og borax solution o smoke treatment sa dili pa gamiton",
          "I-design ang tanang connections para modrain — walay mga water-trapping pockets",
          "Ang internal bamboo (natabilan sa atop, nahanginan) molungtad og 25+ ka tuig kon mahimutang nga uga",
        ],
      },
    ],
  },

  // ── Lesson 2 ──────────────────────────────────────────────────────────────
  // Inlined from shared module-1 lesson3 with Cebuano translations
  {
    id: "b-lesson-2",
    title: "Key Design Principles for Bamboo Structures",
    title_ceb:
      "Mga Yawe nga Prinsipyo sa Disenyo para sa mga Istruktura sa Kawayan",
    duration: "10 min",
    content: [
      {
        type: "overview",
        items: [
          "Compare post-and-beam and grid-shell structural systems",
          "Understand how load paths flow through a bamboo frame",
          "Apply the five key design principles for bamboo construction",
          "Design connections for strength while managing bamboo's splitting weakness",
          "Plan moisture protection strategies from foundation to roof",
        ],
        items_ceb: [
          "Ikompara ang post-and-beam ug grid-shell structural systems",
          "Sabta unsaon pagdagan sa load paths sa usa ka bamboo frame",
          "Gamita ang lima ka yawe nga prinsipyo sa disenyo para sa konstruksyon sa kawayan",
          "I-design ang connections para sa kusog samtang gidumala ang kahuyang sa kawayan sa pagkabiyak",
          "Planoha ang moisture protection strategies gikan sa pundasyon hangtod sa atop",
        ],
      },
      {
        type: "youtube",
        videoId: "5qMxpb3mU3U",
        title: "Suggested Video: Bali's Bamboo Revolution is Shaping the Future of Architecture",
        title_ceb: "Gisugyot nga Video: Ang Bamboo Revolution sa Bali Nag-umol sa Umaabot nga Arkitektura",
        caption: "VICE Asia visits Ibuku and Green School in Bali to see how bamboo design principles create world-class structures using traditional and modern techniques.",
        caption_ceb: "Gibisitahan sa VICE Asia ang Ibuku ug Green School sa Bali aron makita kung giunsa ang mga prinsipyo sa disenyo sa kawayan naghimo og world-class nga mga istruktura gamit ang tradisyonal ug modernong mga teknik.",
      },
      {
        type: "paragraph",
        text: "Knowing bamboo's material properties is step one. Step two is understanding how to arrange bamboo poles into a structure that actually holds up. Bamboo construction follows a small set of structural systems — once you recognize them, you'll see them in every bamboo building you encounter.",
        text_ceb:
          "Ang pagkahibalo sa material properties sa kawayan mao ang unang lakang. Ang ikaduhang lakang mao ang pagsabot unsaon pag-arrange sa mga poste sa kawayan ngadto sa usa ka istruktura nga mobarog gyud. Ang konstruksyon sa kawayan nagsunod sa gamay nga set sa structural systems — kon mailhan na nimo kini, makita na nimo kini sa matag bilding sa kawayan nga imong makita.",
      },
      {
        type: "heading",
        level: 2,
        text: "The Two Main Structural Systems",
        text_ceb: "Ang Duha ka Nag-unang Structural Systems",
      },
      {
        type: "heading",
        level: 3,
        text: "Post-and-Beam",
        text_ceb: "Post-and-Beam",
      },
      {
        type: "paragraph",
        text: "Post-and-beam is the simplest bamboo structural system and the best one to start with. Vertical poles (posts) carry load down to the ground. Horizontal poles (beams) span between posts to support the roof or floor above. Diagonal bracing prevents the frame from racking (leaning sideways).",
        text_ceb:
          "Ang post-and-beam mao ang pinakasimple nga structural system sa kawayan ug ang pinakamaayo nga sugdan. Ang vertical nga mga poste (posts) nagdala sa load paubos sa yuta. Ang horizontal nga mga poste (beams) nagspan taliwala sa mga poste para suportahan ang atop o salog sa ibabaw. Ang diagonal bracing nagpugong sa frame gikan sa pag-rack (pagduko sa kilid).",
      },
      {
        type: "paragraph",
        text: "Post-and-beam works well for rectangular buildings: houses, open pavilions, storage structures. The grid of posts defines the floor plan. In the Philippines, most traditional bamboo construction uses this system.",
        text_ceb:
          "Ang post-and-beam epektibo para sa rectangular nga mga bilding: mga balay, open pavilions, storage structures. Ang grid sa mga poste nagdefine sa floor plan. Sa Pilipinas, kadaghanan sa tradisyonal nga konstruksyon sa kawayan naggamit niini nga sistema.",
      },
      {
        type: "heading",
        level: 3,
        text: "Grid-Shell (Curved Lattice)",
        text_ceb: "Grid-Shell (Curved Lattice)",
      },
      {
        type: "paragraph",
        text: "A grid-shell is a curved surface made from a regular grid of bamboo poles that cross at angles. When the grid is doubly-curved (like a dome or saddle shape), it becomes structurally very efficient — loads distribute across the entire surface. Grid-shells are the system used for dramatic curved bamboo buildings like those by IBUKU in Bali.",
        text_ceb:
          "Ang grid-shell usa ka curved surface nga gama gikan sa regular grid sa mga poste sa kawayan nga nagkrus sa mga anggulo. Kung ang grid doubly-curved (sama sa dome o saddle shape), mahimo kining structurally efficient kaayo — ang mga load magdistribute sa tibuok surface. Ang grid-shells mao ang sistema nga gigamit sa mga dramatic curved bamboo buildings sama sa gihimo sa IBUKU sa Bali.",
      },
      {
        type: "tip",
        text: "Start with post-and-beam for your first designs. Grid-shells require understanding of form-finding and are harder to model and build. Module 2 focuses on post-and-beam; grid-shells are introduced in Module 2's advanced lessons.",
        text_ceb:
          "Sugdi sa post-and-beam para sa imong unang mga disenyo. Ang grid-shells nagkinahanglan og pagsabot sa form-finding ug mas lisod i-model ug tukuron. Ang Module 2 nakapokus sa post-and-beam; ang grid-shells ipaila sa advanced lessons sa Module 2.",
      },
      {
        type: "heading",
        level: 2,
        text: "Connections: The Most Critical Part of Any Bamboo Design",
        text_ceb:
          "Mga Connections: Ang Pinakaimportante nga Bahin sa Bisan Unsang Disenyo sa Kawayan",
      },
      {
        type: "paragraph",
        text: "Most bamboo structures fail at their connections, not in their poles. Because bamboo is hollow and splits easily along its grain, connections need to transfer loads without splitting the culm.",
        text_ceb:
          "Kadaghanan sa mga istruktura sa kawayan mapakyas sa ilang connections, dili sa ilang mga poste. Tungod kay ang kawayan hollow ug daling mabiyak sunod sa iyang grain, ang mga connections kinahanglan modala og loads nga dili mabiyak ang kulmo.",
      },
      {
        type: "list",
        items: [
          "Traditional lashing (rattan or rope): simple, strong in shear, weak in tension — good for lightweight structures",
          "Bolted connections through the culm: always fill the bamboo cavity with concrete or mortar at bolt locations to prevent crushing",
          "Steel ring connectors (bolted rings around the culm exterior): strongest option, used in engineered bamboo buildings",
          "Mortar-filled base connections: sink bamboo poles into concrete footings with mortar — do not let raw bamboo touch concrete directly (moisture wicks up)",
        ],
        items_ceb: [
          "Tradisyonal nga lashing (rattan o pisi): simple, kusgan sa shear, huyang sa tension — maayo para sa gaan nga mga istruktura",
          "Bolted connections pinaagi sa kulmo: kanunay pun-a ang cavity sa kawayan og concrete o mortar sa mga bolt locations para dili madugmok",
          "Steel ring connectors (bolted rings palibot sa gawas sa kulmo): pinakakusgan nga opsyon, gigamit sa engineered bamboo buildings",
          "Mortar-filled base connections: ilusong ang mga poste sa kawayan sa concrete footings nga may mortar — ayaw padaiti ang hilaw nga kawayan sa concrete direkta (mosuyop ang kahumid pataas)",
        ],
      },
      {
        type: "warning",
        text: "Never drill through a node. Nodes are the strongest part of the culm — cutting through one creates a weak point. Place all bolt holes in the internodal sections between rings.",
        text_ceb:
          "Ayaw gyud pagbuslot sa nudo. Ang mga nudo mao ang pinakakusgan nga bahin sa kulmo — ang pagputol niini maghimo og huyang nga punto. Ibutang ang tanang bolt holes sa internodal sections taliwala sa mga singsing.",
      },
      {
        type: "heading",
        level: 2,
        text: "The Durability by Design Principle",
        text_ceb: "Ang Prinsipyo sa Durability by Design",
      },
      {
        type: "paragraph",
        text: "When designing a bamboo building, ask yourself three questions about every element: Does rain hit it? Does moisture collect on it? Does it touch the ground? If the answer to any question is yes, you need to redesign that detail.",
        text_ceb:
          "Kung mag-design og bilding sa kawayan, pangutan-a ang imong kaugalingon og tulo ka pangutana bahin sa matag elemento: Mahulogan ba kini sa ulan? Matigom ba ang kahumid dinhi? Magtandog ba kini sa yuta? Kung oo ang tubag sa bisan asa, kinahanglan nimo i-redesign ang maong detalye.",
      },
      {
        type: "step",
        text: "Roof: extend the eaves far enough to keep rain off the walls and columns. A 600–900 mm overhang is typical; 1.2 m is better in Philippine rainfall conditions.",
        text_ceb:
          "Atop: i-extend ang eaves nga igong layo para ipahilayo ang ulan gikan sa mga bungbong ug haligi. Ang 600–900 mm nga overhang mao ang naandang gidak-on; 1.2 m mas maayo para sa kondisyon sa ulan sa Pilipinas.",
      },
      {
        type: "step",
        text: "Column bases: raise bamboo posts at least 150 mm off the ground on concrete plinths. Water splashes up to 150 mm during heavy rain.",
        text_ceb:
          "Base sa haligi: i-raise ang mga poste sa kawayan og labing menos 150 mm gikan sa yuta gamit ang concrete plinths. Ang tubig motilap-og hangtod 150 mm panahon sa kusog nga ulan.",
      },
      {
        type: "step",
        text: "Beam-to-post connections: slope or angle the connection so water runs off rather than pooling in a joint pocket.",
        text_ceb:
          "Beam-to-post connections: i-slope o i-angle ang connection para modagan ang tubig paubos imbes magpundo sa joint pocket.",
      },
      {
        type: "step",
        text: "Roof penetrations: if your roof structure is bamboo, all penetrations for pipes or bolts must be sealed with appropriate caulk.",
        text_ceb:
          "Mga buslot sa atop: kung ang istruktura sa imong atop kawayan, tanan nga mga buslot para sa mga tubo o mga bolt kinahanglan selyohan og hustong caulk.",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m1/bamboo-lodge-moisture-protection.webp",
        alt: "Bamboo lodge showing key moisture protection design principles — deep eave overhangs, raised plinth foundation, and sloped connections",
        alt_ceb: "Bamboo lodge nga nagpakita sa mga yawe nga prinsipyo sa disenyo sa moisture protection — lawom nga eave overhangs, raised plinth foundation, ug sloped connections",
        caption: "Deep eave overhangs keep walls dry; raised plinths separate bamboo from ground moisture",
        caption_ceb: "Lawom nga eave overhangs nagpabilin sa mga bungbong nga uga; raised plinths nagbulag sa kawayan gikan sa moisture sa yuta",
        layout: "float-right",
        size: "md",
      },
      {
        type: "heading",
        level: 2,
        text: "Sizing Rules of Thumb",
        text_ceb: "Mga Sizing Rules of Thumb",
      },
      {
        type: "paragraph",
        text: "These aren't substitutes for structural engineering, but they'll keep your design exercises in the right ballpark:",
        text_ceb:
          "Dili kini kapuli sa structural engineering, pero kini makapadayon sa imong design exercises sa sakto nga range:",
      },
      {
        type: "list",
        items: [
          "Column diameter: span-to-diameter ratio of roughly 50:1. A 3 m tall column should be ~60 mm diameter minimum.",
          "Beam span: bamboo beams should span no more than 20–25× their outer diameter unsupported. An 80 mm diameter beam can span ~1.6–2.0 m.",
          "For longer spans, use paired beams (two poles side by side) or truss them.",
          "Always use at least 3 poles per column in a structural application — this provides redundancy if one is damaged.",
        ],
        items_ceb: [
          "Diameter sa haligi: span-to-diameter ratio nga mga 50:1. Ang 3 m taas nga haligi kinahanglan ~60 mm diameter minimum.",
          "Span sa beam: ang bamboo beams kinahanglan dili molapas sa 20–25× sa ilang outer diameter nga walay suporta. Ang 80 mm diameter beam puede mo-span ~1.6–2.0 m.",
          "Para sa mas taas nga spans, gamita ang paired beams (duha ka poste tapad-tapad) o i-truss kini.",
          "Kanunay gamita og labing menos 3 ka poste matag haligi sa structural application — naghatag kini og redundancy kung madaot ang usa.",
        ],
      },
    ],
  },

  // ── Lesson 3 ──────────────────────────────────────────────────────────────
  {
    id: "b-lesson-3",
    title: "Bamboo Species Selection for Builders",
    title_ceb: "Pagpili og Species sa Kawayan para sa mga Magtutukod",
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
        items_ceb: [
          "Ilhi ang upat ka nag-unang structural bamboo species sa Pilipinas",
          "Ikompara ang gibag-on sa bungbong, dyameter, ug load capacity sa lain-laing species",
          "Ipares ang matag species sa husto nga gamit sa konstruksyon",
          "Gamita ang field identification techniques para maberifikar ang species",
          "Sabta ang presyo ug availability sa merkado sa Pilipinas",
        ],
      },
      {
        type: "youtube",
        videoId: "fr7U0ADSP_g",
        title: "Suggested Video: Bamboo Farming and Species Selection",
        title_ceb: "Gisugyot nga Video: Pagpanguma sa Kawayan ug Pagpili og Species",
        caption: "Bambu Batu provides a comprehensive guide to bamboo species identification and selection for construction, covering key characteristics that determine structural suitability.",
        caption_ceb: "Naghatag ang Bambu Batu og komprehensibong giya sa pag-ila ug pagpili sa species sa kawayan para sa konstruksyon, naglakip sa mga importante nga kinaiya nga nagdeterminar sa structural suitability.",
      },
      {
        type: "paragraph",
        text: "Choosing the right bamboo species is the first decision that determines how strong, durable, and workable your structure will be. The Philippines is home to dozens of bamboo species, but only a handful are suitable for structural construction. In this lesson you will learn to identify the key species, understand their properties, and match each species to the right application in your building project.",
        text_ceb:
          "Ang pagpili sa husto nga species sa kawayan mao ang unang desisyon nga magdetermina kung unsa kakusog, kadugay, ug kadaling trabahoon ang imong istruktura. Ang Pilipinas may daghan kaayo nga species sa kawayan, pero gamay lang ang angay para sa structural construction. Niini nga leksyon matun-an nimo unsaon pag-ila sa mga yawe nga species, pagsabot sa ilang mga kinaiya, ug pagpares sa matag species sa husto nga gamit sa imong building project.",
      },
      {
        type: "heading",
        level: 2,
        text: "Bambusa blumeana — Kawayan Tinik",
        text_ceb: "Bambusa blumeana — Kawayan Tinik",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m1/bamboo-species-comparison.jpg",
        alt: "Bamboo species directory showing a variety of bamboo species with different culm diameters, colors, and growth habits for comparison",
        alt_ceb:
          "Direktoryo sa mga species sa kawayan nga nagpakita og lain-laing species sa kawayan nga may nagkalain-laing dyameter sa kulmo, mga kolor, ug mga kinaiya sa pagtubo para sa pagkompara",
        caption:
          "Bamboo species directory — selecting the right species is the first step in any bamboo building project (image: Bambubatu)",
        caption_ceb:
          "Direktoryo sa mga species sa kawayan — ang pagpili sa husto nga species mao ang unang lakang sa bisan unsang bamboo building project (imahe: Bambubatu)",
      },
      {
        type: "paragraph",
        text: "Kawayan Tinik is the most widely available structural bamboo in the Philippines. It grows prolifically across Luzon, Visayas, and Mindanao, forming dense thorny clumps along rivers, roads, and farm boundaries. Its thick walls, moderate diameter (80–120 mm), and excellent strength-to-weight ratio make it the workhorse species for post-and-beam construction.",
        text_ceb:
          "Ang Kawayan Tinik mao ang labing available nga structural bamboo sa Pilipinas. Motubo kini og daghan sa tibuok Luzon, Visayas, ug Mindanao, nagporma og baga nga tunukon nga mga pungpong sa daplin sa mga suba, kalsada, ug utlanan sa mga uma. Ang baga nga mga bungbong niini, moderate nga dyameter (80–120 mm), ug maayo kaayo nga strength-to-weight ratio naghimo niini nga workhorse species para sa post-and-beam construction.",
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
        items_ceb: [
          "Gibag-on sa bungbong: 10–15 mm — maayo kaayo para sa structural posts ug beams",
          "Gitas-on sa kulmo: 15–20 m nga may magamit nga tul-id nga seksyon nga 6–10 m",
          "Kusog: katupong sa structural softwood timber kung husto ang pagtratar",
          "Availability: daghan ug barato sa tibuok Pilipinas (₱30–₱80 matag kulmo)",
          "Disbentaha: tunukon nga mga nudo maglisod sa pagdala — kanunay pagsul-ob og baga nga guwantes",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Dendrocalamus asper — Giant Bamboo (Kawayan Bayog)",
        text_ceb: "Dendrocalamus asper — Giant Bamboo (Kawayan Bayog)",
      },
      {
        type: "paragraph",
        text: "Giant Bamboo is the largest species commonly available in the Philippines, with culm diameters reaching 100–200 mm. Its thick walls (15–25 mm) and large cross-section give it the highest load-carrying capacity of any locally available species. It is the preferred choice for primary structural members — main columns, primary beams, and ridge beams where maximum strength is needed.",
        text_ceb:
          "Ang Giant Bamboo mao ang pinakadako nga species nga komun nga available sa Pilipinas, nga may dyameter sa kulmo nga moabot og 100–200 mm. Ang baga nga bungbong niini (15–25 mm) ug dako nga cross-section naghatag niini sa pinakataas nga load-carrying capacity sa bisan unsang locally available species. Kini ang gipili para sa primary structural members — mga main columns, primary beams, ug ridge beams diin kinahanglan ang maximum nga kusog.",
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
        items_ceb: [
          "Gibag-on sa bungbong: 15–25 mm — ang pinakabaga nga bungbong sa species nga available locally",
          "Dyameter sa kulmo: 100–200 mm — maayo kaayo para sa posts ug primary beams",
          "Gitas-on sa kulmo: 20–30 m nga may tul-id nga magamit nga seksyon hangtod 8 m",
          "Kusog: pinakataas nga compressive ug bending strength sa mga species sa Pilipinas",
          "Availability: gitanom sa mga plantasyon sa tibuok Pilipinas — medyo mas mahal kaysa Kawayan Tinik",
          "Pinakamaayo nga gamit: main columns, primary beams, bisan unsang miyembro kung asa kinahanglan ang maximum load capacity",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Guadua angustifolia — The Gold Standard",
        text_ceb: "Guadua angustifolia — Ang Gold Standard",
      },
      {
        type: "paragraph",
        text: "Guadua angustifolia from South America is widely considered the world's best structural bamboo species. It has been the most extensively tested and engineered bamboo for construction, with published design values used by engineers worldwide. However, it is not native to the Philippines and availability is limited to a few plantations. If you can source it, it is excellent; if not, Kawayan Tinik and Giant Bamboo are fully capable alternatives.",
        text_ceb:
          "Ang Guadua angustifolia gikan sa South America giisip nga pinakamaayo nga structural bamboo species sa kalibotan. Kini ang labing extensively tested ug engineered nga kawayan para sa konstruksyon, nga may published design values nga gigamit sa mga engineers sa tibuok kalibotan. Pero dili kini native sa Pilipinas ug limitado ang availability sa pipila ka plantasyon. Kung makakuha ka, maayo kaayo kini; kung dili, ang Kawayan Tinik ug Giant Bamboo igong kapuli.",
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
        items_ceb: [
          "Gibag-on sa bungbong: 15–22 mm nga may talagsaon ka-dense sa fibre distribution",
          "Dyameter sa kulmo: 90–150 mm — ideal structural range",
          "May published engineering data para sa pormal nga structural design",
          "Limitado ang availability sa Pilipinas — susiha ang specialty suppliers",
          "Presyo: mas mahal kaysa local species tungod sa kakulang",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Bambusa vulgaris — Kawayan Kiling",
        text_ceb: "Bambusa vulgaris — Kawayan Kiling",
      },
      {
        type: "paragraph",
        text: "Kawayan Kiling is one of the most common bamboo species in the Philippines — you have probably seen its bright green or yellow-striped culms everywhere. It is easy to find and inexpensive, but its thinner walls and lower density make it unsuitable for primary structural members. Use it for secondary elements: purlins, rafters, temporary bracing, scaffolding, and non-structural partitions.",
        text_ceb:
          "Ang Kawayan Kiling usa sa pinakakomun nga species sa kawayan sa Pilipinas — tingali nakita na nimo ang bright green o yellow-striped nga mga kulmo niini bisan asa. Dali ra kining pangitaon ug barato, pero ang nipis nga bungbong ug ubos nga density naghimo niini nga dili angay para sa primary structural members. Gamita kini para sa secondary elements: purlins, rafters, temporary bracing, scaffolding, ug non-structural partitions.",
      },
      {
        type: "warning",
        text: "Do not use Bambusa vulgaris for posts, main beams, or any member carrying significant structural load. Its thin walls (5–10 mm) and lower fibre density mean it is roughly 40% weaker than Kawayan Tinik in compression. It is also more susceptible to insect attack if not treated.",
        text_ceb:
          "Ayaw gamita ang Bambusa vulgaris para sa mga poste, main beams, o bisan unsang miyembro nga nagdala og dakong structural load. Ang nipis nga bungbong niini (5–10 mm) ug ubos nga fibre density nagpasabot nga mga 40% mas huyang kini kaysa Kawayan Tinik sa compression. Mas dali usab kini atakehon sa mga insekto kung dili matambal.",
      },
      {
        type: "heading",
        level: 2,
        text: "Species Selection Guide by Application",
        text_ceb: "Giya sa Pagpili og Species Depende sa Gamit",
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
        items_ceb: [
          "Mga main columns ug posts → Dendrocalamus asper o Bambusa blumeana (100+ mm dyameter, 12+ mm bungbong)",
          "Primary beams → Dendrocalamus asper (dako nga dyameter makadala og mas taas nga spans)",
          "Secondary beams ug rafters → Bambusa blumeana (80–100 mm dyameter)",
          "Purlins ug secondary framing → Bambusa blumeana o Bambusa vulgaris (60–80 mm)",
          "Temporary bracing ug scaffolding → Bambusa vulgaris (bisan unsang dyameter — okay para sa non-structural nga gamit)",
          "Dekorasyon ug finishing → Bambusa vulgaris (nindot og panagway, dali trabahoon)",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "How to Identify Species in the Field",
        text_ceb: "Unsaon Pag-ila sa Species sa Field",
      },
      {
        type: "list",
        items: [
          "Kawayan Tinik: dense thorny clumps, medium diameter, dark green culms with whitish nodes when mature",
          "Giant Bamboo: very large diameter culms, brown fibrous sheaths on young culms, often cultivated in rows",
          "Kawayan Kiling: bright green or yellow-striped culms, smooth nodes, thinner walls — knock on it and it sounds hollow",
          "Ask local farmers — they know their bamboo. A farmer who has lived near a bamboo stand for decades can identify species instantly",
        ],
        items_ceb: [
          "Kawayan Tinik: baga nga tunukon nga mga pungpong, medium dyameter, dark green nga mga kulmo nga may puti-puti nga mga nudo kon hamtong na",
          "Giant Bamboo: dako kaayo nga dyameter sa mga kulmo, brown fibrous sheaths sa bata pa nga mga kulmo, kasagaran gitanom sa mga linya",
          "Kawayan Kiling: bright green o yellow-striped nga mga kulmo, hamis nga mga nudo, nipis nga bungbong — tuktuka ug motunog kini nga hollow",
          "Pangutan-a ang lokal nga mga mag-uuma — nahibal-an nila ang ilang kawayan. Ang mag-uuma nga nagpuyo duol sa kawayan og mga dekada maka-ila dayon sa species",
        ],
      },
      {
        type: "tip",
        text: "When sourcing bamboo, always inspect the clump yourself before buying. Check culm diameter, wall thickness (cut a sample), and straightness. A good supplier will let you select individual culms. Avoid pre-cut bamboo where you cannot verify the source species.",
        text_ceb:
          "Kung mangita og kawayan, kanunay tan-awa ang pungpong sa imong kaugalingon sa dili pa mopalit. Susiha ang dyameter sa kulmo, gibag-on sa bungbong (putla og sample), ug katul-id. Ang maayo nga supplier motugot nimo mopili og tagsa-tagsa ka kulmo. Likayi ang pre-cut nga kawayan diin dili nimo maberifikar ang gigikanan nga species.",
      },
      {
        type: "heading",
        level: 2,
        text: "Cost and Availability in the Philippine Market",
        text_ceb: "Presyo ug Availability sa Merkado sa Pilipinas",
      },
      {
        type: "paragraph",
        text: "Bamboo pricing varies by region, species, and season. In general, expect to pay ₱30–₱80 per culm for Kawayan Tinik from roadside sellers or farm sources, ₱80–₱200 per culm for Giant Bamboo from plantations, and ₱20–₱50 for Kawayan Kiling. Prices increase significantly if bamboo is pre-treated or delivered. Buying directly from growers or rural bamboo stands is almost always cheaper than urban suppliers.",
        text_ceb:
          "Ang presyo sa kawayan nagkalahi depende sa rehiyon, species, ug panahon. Sa kinatibuk-an, magbayad ka og mga ₱30–₱80 matag kulmo para sa Kawayan Tinik gikan sa mga roadside sellers o mga uma, ₱80–₱200 matag kulmo para sa Giant Bamboo gikan sa mga plantasyon, ug ₱20–₱50 para sa Kawayan Kiling. Mosaka og dako ang presyo kung pre-treated o gi-deliver ang kawayan. Ang pagpalit direkta gikan sa mga nagtanom o rural bamboo stands halos kanunay mas barato kaysa urban suppliers.",
      },
      {
        type: "tip",
        text: "Build relationships with bamboo growers early. A reliable local supplier who understands your quality requirements is worth more than finding the cheapest price. Consistency in species and quality across your project prevents structural surprises.",
        text_ceb:
          "Pagsugod og relasyon sa mga nagtanom og kawayan og sayo. Ang kasaligan nga lokal nga supplier nga nakasabot sa imong quality requirements mas bililhon kaysa pagpangita sa pinakubarato nga presyo. Ang pagkakonsistente sa species ug kalidad sa tibuok nimong proyekto nagpugong sa structural surprises.",
      },
    ],
  },

  // ── Lesson 4 ──────────────────────────────────────────────────────────────
  {
    id: "b-lesson-4",
    title: "Bamboo Treatment and Preservation",
    title_ceb: "Pagtratar ug Pagpreserba sa Kawayan",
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
        items_ceb: [
          "Sabta ngano mapakyas ang wala matambal nga kawayan sulod sa 1–3 ka tuig",
          "Sunda ang step-by-step borax-boric acid soaking method",
          "Gamita ang Vertical Soak Diffusion para sa bag-o lang giputol nga kawayan",
          "Ikompara ang smoke treatment ug lime washing isip suplementaryong mga pamaagi",
          "Ipatuman ang husto nga pagpauga ug pagtipig human sa treatment",
        ],
      },
      {
        type: "youtube",
        videoId: "V9nKLpUdzD0",
        title: "Suggested Video: Bamboo Treatment Process for Building Construction",
        title_ceb: "Gisugyot nga Video: Proseso sa Pagtambal sa Kawayan para sa Konstruksyon",
        caption: "Pinay Arkitek demonstrates the complete bamboo treatment process used in Philippine building construction, from harvesting to preservation with borax-boric acid solution.",
        caption_ceb: "Gipakita sa Pinay Arkitek ang kompleto nga proseso sa pagtambal sa kawayan nga gigamit sa konstruksyon sa Pilipinas, gikan sa pag-ani hangtod sa preservasyon gamit ang borax-boric acid solution.",
      },
      {
        type: "paragraph",
        text: "Untreated bamboo in contact with weather and insects lasts 1–3 years before it becomes structurally compromised. Properly treated bamboo lasts 15–25 years or more — even in the Philippines' harsh tropical conditions. Treatment is not optional for any structural application. This lesson covers the most effective and accessible preservation methods, with step-by-step instructions for borax-boric acid treatment — the gold standard for small to medium building projects.",
        text_ceb:
          "Ang wala matambal nga kawayan nga naekspos sa panahon ug mga insekto molungtad lang og 1–3 ka tuig sa dili pa mahimo kining structurally compromised. Ang husto nga natambal nga kawayan molungtad og 15–25 ka tuig o labaw pa — bisan sa grabe nga tropical conditions sa Pilipinas. Ang treatment dili opsyonal para sa bisan unsang structural application. Kini nga leksyon nagtabon sa pinakaepektibo ug accessible nga mga pamaagi sa preservation, nga may step-by-step instructions para sa borax-boric acid treatment — ang gold standard para sa gagmay hangtod medium nga building projects.",
      },
      {
        type: "heading",
        level: 2,
        text: "Why Bamboo Must Be Treated",
        text_ceb: "Ngano Kinahanglan Tambalan ang Kawayan",
      },
      {
        type: "paragraph",
        text: "Bamboo is rich in starch and sugars that attract powder-post beetles (bukbok), termites, and fungi. In the Philippines' warm, humid climate, untreated bamboo stored outdoors will show insect bore holes within weeks. Structural failure from beetle or termite damage is the number one cause of bamboo building deterioration. Treatment replaces the starch with preservative chemicals that repel insects and inhibit fungal growth.",
        text_ceb:
          "Ang kawayan dato sa starch ug mga asukal nga nagdani sa mga powder-post beetles (bukbok), mga anay, ug mga fungi. Sa init ug humid nga klima sa Pilipinas, ang wala matambal nga kawayan nga gitipigan sa gawas magpakita og mga buslot sa insekto sulod sa mga semana. Ang structural failure gikan sa kadaot sa bukbok o anay mao ang numero uno nga hinungdan sa pagkadaot sa mga bilding sa kawayan. Ang treatment nagpuli sa starch og preservative chemicals nga nagpahilayo sa mga insekto ug nagpugong sa pagtubo sa fungi.",
      },
      {
        type: "heading",
        level: 2,
        text: "Borax-Boric Acid Soak (Recommended Method)",
        text_ceb: "Borax-Boric Acid Soak (Gi-rekomenda nga Pamaagi)",
      },
      {
        type: "paragraph",
        text: "A solution of borax (sodium tetraborate) and boric acid in water is the most effective, safest, and most accessible treatment for building bamboo. It is non-toxic to humans at working concentrations, odorless, does not change bamboo color, and provides long-lasting protection against insects and fungi. The method works by diffusing the preservative solution into the bamboo's cell structure through soaking.",
        text_ceb:
          "Ang solusyon sa borax (sodium tetraborate) ug boric acid sa tubig mao ang pinakaepektibo, pinakaluwas, ug pinaka-accessible nga treatment para sa building bamboo. Non-toxic kini sa mga tawo sa working concentrations, walay baho, dili mausab ang kolor sa kawayan, ug naghatag og dugay nga proteksyon batok sa mga insekto ug fungi. Ang pamaagi nagtrabaho pinaagi sa pagdiffuse sa preservative solution ngadto sa cell structure sa kawayan pinaagi sa pagtuslob.",
      },
      {
        type: "step",
        text: "Prepare the solution: dissolve 1 kg borax and 1 kg boric acid in 50 liters of warm water (2% concentration each). Stir until fully dissolved. Both chemicals are available at agricultural supply stores.",
        text_ceb:
          "Pag-andam sa solusyon: tunawa ang 1 kg borax ug 1 kg boric acid sa 50 litro nga init-init nga tubig (2% concentration matag usa). Kuhaa hangtod matunaw og maayo. Pareha nga mga kemikal available sa agricultural supply stores.",
      },
      {
        type: "step",
        text: "Prepare the bamboo: use freshly harvested culms if possible (higher moisture content aids diffusion). Drill holes through the internal diaphragms (node walls) using a long steel rod or rebar so the solution can penetrate the full length of the culm.",
        text_ceb:
          "Pag-andam sa kawayan: gamita ang bag-o lang gi-ani nga mga kulmo kung mahimo (mas taas nga moisture content makatabang sa diffusion). Pagbuslot sa internal diaphragms (bungbong sa mga nudo) gamit ang taas nga steel rod o rebar para makasulod ang solusyon sa tibuok gitas-on sa kulmo.",
      },
      {
        type: "step",
        text: "Build a soaking trough: use a long, shallow trough made from concrete, timber-lined plastic sheeting, or a halved PVC pipe large enough to fully submerge the bamboo culms.",
        text_ceb:
          "Paghimo og soaking trough: gamita ang taas, ubos nga labangan nga gama gikan sa concrete, timber-lined plastic sheeting, o gipikas nga PVC pipe nga igo kadako para ilusong tibuok ang mga kulmo sa kawayan.",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m1/borax-soaking-trough.jpg",
        alt: "Bamboo culms submerged in a borax-boric acid treatment solution, showing the soaking process used to preserve bamboo against insects and fungi",
        alt_ceb:
          "Mga kulmo sa kawayan nga nalusong sa borax-boric acid treatment solution, nagpakita sa proseso sa pagtuslob nga gigamit sa pagpreserba sa kawayan batok sa mga insekto ug fungi",
        caption:
          "Borax-boric acid soaking treatment — submerge culms completely and weight down to prevent floating",
        caption_ceb:
          "Borax-boric acid soaking treatment — ilusong ang mga kulmo og tibuok ug butangi og kabug-aton para dili molutaw",
      },
      {
        type: "step",
        text: "Submerge the bamboo completely in the solution. Weight down with concrete blocks to prevent floating. Ensure all surfaces are covered — any exposed section remains untreated.",
        text_ceb:
          "Ilusong ang kawayan og tibuok sa solusyon. Butangi og kabug-aton gamit ang concrete blocks para dili molutaw. Siguroha nga tanan nga surfaces natabunan — ang bisan unsang naekspos nga seksyon magpabilin nga wala matambal.",
      },
      {
        type: "step",
        text: "Soak for a minimum of 7 days for green bamboo, or 14 days for dried bamboo. Longer soaking improves penetration — 21 days is ideal for thick-walled species like Giant Bamboo.",
        text_ceb:
          "Ituslob og minimum 7 ka adlaw para sa green bamboo, o 14 ka adlaw para sa uga nga kawayan. Ang mas dugay nga pagtuslob nagpamaayo sa penetration — 21 ka adlaw ang ideal para sa baga og bungbong nga species sama sa Giant Bamboo.",
      },
      {
        type: "step",
        text: "Remove the bamboo and stack it under cover to dry on raised supports with good air circulation. Drying takes 2–4 weeks depending on weather. Target moisture content below 12% before use in construction.",
        text_ceb:
          "Kuhaa ang kawayan ug itapok kini sa ilalom sa atop para magpauga sa raised supports nga may maayo nga air circulation. Ang pagpauga magdugay og 2–4 ka semana depende sa panahon. Target moisture content sa ubos sa 12% sa dili pa gamiton sa konstruksyon.",
      },
      {
        type: "heading",
        level: 2,
        text: "Vertical Soak Diffusion (VSD)",
        text_ceb: "Vertical Soak Diffusion (VSD)",
      },
      {
        type: "paragraph",
        text: "VSD is a faster alternative that treats freshly cut green bamboo while it is still standing upright. Immediately after cutting, stand the bamboo culm upright with the butt end submerged in a container of borax-boric acid solution. The green bamboo actively draws the solution upward through transpiration. After 5–7 days, invert the culm and repeat. VSD works best on small-diameter culms and within 24 hours of cutting.",
        text_ceb:
          "Ang VSD usa ka mas paspas nga alternatibo nga nagtambal sa bag-o lang giputol nga green bamboo samtang nagtindog pa kini. Diha-diha human og putol, patindoga ang kulmo sa kawayan nga ang butt end nalusong sa sudlanan sa borax-boric acid solution. Ang green bamboo aktibo nga nagkuha sa solusyon pataas pinaagi sa transpiration. Human sa 5–7 ka adlaw, ibaliktad ang kulmo ug balika. Ang VSD pinakaepektibo sa gagmay og dyameter nga mga kulmo ug sulod sa 24 ka oras gikan sa pagputol.",
      },
      {
        type: "tip",
        text: "VSD is ideal when you are harvesting from your own bamboo stand and can treat immediately on site. The key is speed — the transpiration effect drops off rapidly once the bamboo starts drying.",
        text_ceb:
          "Ang VSD ideal kung mag-ani ka gikan sa imong kaugalingong kawayan ug matambal dayon sa site. Ang yawe mao ang katulin — ang transpiration effect kusog nga mokunhod kon magsugod na og uga ang kawayan.",
      },
      {
        type: "heading",
        level: 2,
        text: "Smoke Treatment (Traditional Method)",
        text_ceb: "Smoke Treatment (Tradisyonal nga Pamaagi)",
      },
      {
        type: "paragraph",
        text: "Smoking bamboo over a slow fire for several weeks is a traditional Philippine preservation method. The smoke deposits creosote and other compounds into the bamboo surface that deter insects. Smoke treatment is moderately effective — it significantly extends bamboo life compared to untreated, but does not achieve the deep penetration of chemical soaking. It is best used as a supplementary treatment or when chemical preservatives are unavailable.",
        text_ceb:
          "Ang pag-aso sa kawayan ibabaw sa hinay nga kalayo sulod sa pipila ka semana usa ka tradisyonal nga pamaagi sa pagpreserba sa Pilipinas. Ang aso nagdeposito og creosote ug uban pang mga compound sa ibabaw sa kawayan nga nagpahilayo sa mga insekto. Ang smoke treatment moderately effective — nagpataas kini pag-ayo sa kinabuhi sa kawayan kompara sa wala matambal, pero dili kini makaabot sa lawom nga penetration sa chemical soaking. Pinakamaayo kining gamiton isip supplementary treatment o kung walay available nga chemical preservatives.",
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
        items_ceb: [
          "Ibitay ang kawayan og pahigda ibabaw sa ubos, maasong kalayo (bagol sa lubi o hardwood)",
          "Padayona ang aso (dili siga) sulod sa 2–4 ka semana, ibalik-balik ang mga kulmo matag karon ug unya",
          "Ang kawayan mahimong dark brown hangtod itom — normal kini ug maayo",
          "Epektibidad: moderate — nagpataas sa kinabuhi hangtod 5–10 ka tuig sa natabunan nga kondisyon",
          "Limitasyon: ang aso nakasulod lang sa gawas nga pipila ka millimeters — ang sulod nagpabilin nga vulnerable",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Lime Washing (Surface Treatment)",
        text_ceb: "Lime Washing (Surface Treatment)",
      },
      {
        type: "paragraph",
        text: "Coating bamboo surfaces with a lime wash (calcium hydroxide slurry) creates a high-pH surface that deters insects and inhibits fungal growth. Lime washing is quick and cheap but provides only surface-level protection — it does not penetrate the bamboo's internal structure. Use it as a supplementary treatment on already borax-treated bamboo, or for non-structural elements where full treatment is impractical.",
        text_ceb:
          "Ang pagpintal sa ibabaw sa kawayan og lime wash (calcium hydroxide slurry) naghimo og high-pH surface nga nagpahilayo sa mga insekto ug nagpugong sa pagtubo sa fungi. Ang lime washing paspas ug barato pero naghatag lang og surface-level protection — dili kini makasulod sa internal structure sa kawayan. Gamita kini isip supplementary treatment sa na-borax-treat na nga kawayan, o para sa non-structural elements diin dili praktikal ang full treatment.",
      },
      {
        type: "heading",
        level: 2,
        text: "Safety Precautions",
        text_ceb: "Mga Pag-amping sa Kaluwasan",
      },
      {
        type: "warning",
        text: "Borax and boric acid are low-toxicity chemicals but can cause eye and skin irritation at working concentrations. Always wear rubber gloves, safety glasses, and a dust mask when handling dry powder. Do not ingest the solution. Keep the soaking trough covered to prevent animals from drinking. Dispose of spent solution by diluting heavily with water and pouring onto non-food-producing soil.",
        text_ceb:
          "Ang borax ug boric acid low-toxicity nga mga kemikal pero makahatag og irritation sa mata ug panit sa working concentrations. Kanunay pagsul-ob og rubber gloves, safety glasses, ug dust mask kung magdala og uga nga pulbos. Ayaw tunla ang solusyon. Taboni ang soaking trough para dili makainom ang mga hayop. Ilabay ang nagamit na nga solusyon pinaagi sa pagpasagol og daghan nga tubig ug ibubo sa yuta nga dili tamnan og pagkaon.",
      },
      {
        type: "heading",
        level: 2,
        text: "Drying After Treatment",
        text_ceb: "Pagpauga Human sa Treatment",
      },
      {
        type: "paragraph",
        text: "Proper drying is as important as the treatment itself. Stack treated bamboo horizontally on raised supports (at least 300 mm off the ground) under a roofed area with good cross-ventilation. Do not lean culms against walls — they will bow. Rotate culms every few days for even drying. In the Philippines, expect 2–4 weeks to reach the target moisture content of below 12%. Never use bamboo that is still wet — it will shrink, crack, and loosen its joints.",
        text_ceb:
          "Ang husto nga pagpauga parehas ka-importante sa treatment mismo. Itapok ang natambal nga kawayan og pahigda sa raised supports (labing menos 300 mm gikan sa yuta) ilalom sa giatopan nga lugar nga may maayong cross-ventilation. Ayaw isandig ang mga kulmo sa bungbong — mobawog kini. Ibalik-balik ang mga kulmo matag pipila ka adlaw para patas ang pagpauga. Sa Pilipinas, magdahom og 2–4 ka semana para makaabot sa target moisture content sa ubos sa 12%. Ayaw gyud gamita ang kawayan nga basa pa — mokulo kini, mabuak, ug mohuyang ang mga joints.",
      },
      {
        type: "tip",
        text: "Mark treated bamboo with a paint dot or tag indicating treatment date, species, and method. This simple quality control practice prevents untreated or under-treated culms from accidentally entering your build.",
        text_ceb:
          "Markahi ang natambal nga kawayan og pintal nga tuldok o tag nga nagpakita sa petsa sa treatment, species, ug pamaagi. Kining simpleng quality control practice nagpugong sa wala matambal o kulang og tambal nga mga kulmo nga aksidente nga makasulod sa imong build.",
      },
    ],
  },

  // ── Lesson 5 ──────────────────────────────────────────────────────────────
  {
    id: "b-lesson-5",
    title: "Bamboo Grading and Quality Control",
    title_ceb: "Grading ug Quality Control sa Kawayan",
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
        items_ceb: [
          "I-assess ang edad sa kawayan gamit ang visual ug physical field tests",
          "Gamita ang visual defect grading criteria para sa structural acceptance",
          "Sukda ug i-evaluate ang katul-id, gibag-on sa bungbong, ug moisture content",
          "Buhata ang tap, thumbnail, flex, ug weight field tests",
          "Establisaha ang accept/reject thresholds para sa structural members",
        ],
      },
      {
        type: "youtube",
        videoId: "UqU0x3axOaU",
        title: "Suggested Video: Testing Bamboo as Building Material",
        title_ceb: "Gisugyot nga Video: Pag-test sa Kawayan isip Materyales sa Pagtukod",
        caption: "Voice of America reports on bamboo testing and quality assessment methods used to evaluate bamboo for structural building applications.",
        caption_ceb: "Nagreport ang Voice of America bahin sa mga pamaagi sa pag-test ug pagsusi sa kalidad sa kawayan nga gigamit aron i-evaluate ang kawayan para sa structural building applications.",
      },
      {
        type: "paragraph",
        text: "Not every bamboo culm that comes from a supplier or bamboo stand is suitable for structural construction. Just as a carpenter grades timber before building, you must inspect and grade every bamboo culm before it becomes part of your structure. This lesson covers the key criteria for grading bamboo, practical field testing techniques, and clear accept/reject standards you can apply on site.",
        text_ceb:
          "Dili tanan nga kulmo sa kawayan nga gikan sa supplier o bamboo stand angay para sa structural construction. Sama sa usa ka karpintero nga nag-grade sa kahoy sa dili pa magtukod, kinahanglan nimong susiha ug i-grade ang matag kulmo sa kawayan sa dili pa kini mahimong bahin sa imong istruktura. Kini nga leksyon nagtabon sa mga yawe nga criteria para sa grading sa kawayan, praktikal nga field testing techniques, ug klaro nga accept/reject standards nga magamit nimo sa site.",
      },
      {
        type: "heading",
        level: 2,
        text: "Age Assessment: 3–5 Years Is the Sweet Spot",
        text_ceb: "Pag-assess sa Edad: 3–5 ka Tuig ang Sweet Spot",
      },
      {
        type: "paragraph",
        text: "Bamboo reaches peak structural strength between 3 and 5 years of age. Younger culms (under 3 years) have not fully lignified — their cell walls are still soft and weak. Older culms (over 6 years) become brittle and increasingly vulnerable to cracking. Learning to estimate culm age in the field is an essential skill.",
        text_ceb:
          "Ang kawayan makaabot sa peak structural strength tali sa 3 ug 5 ka tuig ang edad. Ang bata pa nga mga kulmo (ubos sa 3 ka tuig) wala pa hingpit nga nalignify — ang ilang cell walls humok pa ug huyang. Ang tigulang na nga mga kulmo (sobra sa 6 ka tuig) mahimong brittle ug mas daling mabuak. Ang pagkat-on sa pag-estimate sa edad sa kulmo sa field usa ka importanteng kahanas.",
      },
      {
        type: "list",
        items: [
          "1–2 years: bright green color, culm sheaths still attached, soft when scored with a knife — reject for structural use",
          "3–5 years: deeper green to yellowish-green, sheaths have fallen away, nodes have a whitish or grey ring, hard when scored — accept for structural use",
          "6+ years: yellowish to brown, surface lichen or moss growth, hollow tapping sound, may show micro-cracks — reject for primary structural members, may be acceptable for secondary framing",
        ],
        items_ceb: [
          "1–2 ka tuig: bright green nga kolor, culm sheaths nakadikit pa, humok kung gikurtan og kutsilyo — i-reject para sa structural use",
          "3–5 ka tuig: mas lawom nga green hangtod yellowish-green, nangatangtang na ang mga sheaths, ang mga nudo may puti-puti o grey nga singsing, gahi kung gikurtan — i-accept para sa structural use",
          "6+ ka tuig: yellowish hangtod brown, may lichen o lumot sa ibabaw, hollow nga tunog kung tuktukon, posible may mga micro-cracks — i-reject para sa primary structural members, posible acceptable para sa secondary framing",
        ],
      },
      {
        type: "tip",
        text: "The easiest field test for age is the thumbnail test: press your thumbnail firmly into the culm surface. If it dents easily, the bamboo is too young. Mature structural bamboo should resist your thumbnail with only a slight mark.",
        text_ceb:
          "Ang pinakasayon nga field test para sa edad mao ang thumbnail test: ipilit ang imong kuko og kusog sa ibabaw sa kulmo. Kung daling malup-og, bata pa kaayo ang kawayan. Ang hamtong nga structural bamboo kinahanglan mobatok sa imong kuko nga gamay lang ang marka.",
      },
      {
        type: "heading",
        level: 2,
        text: "Moisture Content",
        text_ceb: "Moisture Content",
      },
      {
        type: "paragraph",
        text: "Structural bamboo should be dried to a moisture content below 12% before use. High-moisture bamboo will shrink as it dries in place, loosening joints, creating gaps, and potentially cracking. A pin-type moisture meter (the same kind used for timber) gives accurate readings — insert the pins into the culm wall between nodes.",
        text_ceb:
          "Ang structural bamboo kinahanglan pugaon hangtod sa moisture content ubos sa 12% sa dili pa gamiton. Ang basa nga kawayan mokulo samtang naguga sa iyang nahimutangan, naghuyang sa mga joints, naghimo og mga gawang, ug posible mabiyak. Ang pin-type moisture meter (parehas sa gigamit sa kahoy) naghatag og sakto nga reading — isulod ang mga pin sa bungbong sa kulmo taliwala sa mga nudo.",
      },
      {
        type: "list",
        items: [
          "Target: below 12% moisture content for structural bamboo",
          "15–20%: needs further drying — stack under cover with good ventilation",
          "Above 20%: green or insufficiently dried — do not use until properly dried",
          "Below 8%: over-dried — may become brittle. Store in shade to reabsorb some moisture",
        ],
        items_ceb: [
          "Target: ubos sa 12% moisture content para sa structural bamboo",
          "15–20%: nagkinahanglan pa og pagpauga — itapok ilalom sa atop nga may maayong bentilasyon",
          "Ibabaw sa 20%: green o kulang pagpauga — ayaw gamita hangtod mapauga og husto",
          "Ubos sa 8%: sobra pagpauga — posible mahimong brittle. Itipig sa landong para mosuyop og gamay nga kahumid",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Visual Defect Grading",
        text_ceb: "Visual Defect Grading",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m1/bamboo-grading-defects.webp",
        alt: "Visual guide to bamboo grading defects showing cracks, insect bore holes, fungal staining, and deformities on bamboo culms",
        alt_ceb: "Visual nga giya sa mga depekto sa grading sa kawayan nga nagpakita sa mga biyak, mga buslot sa insekto, fungal staining, ug mga deformities sa mga kulmo sa kawayan",
        caption: "Bamboo grading defects — cracks, insect holes, fungal staining, and deformities",
        caption_ceb: "Mga depekto sa grading sa kawayan — mga biyak, mga buslot sa insekto, fungal staining, ug mga deformities",
        layout: "float-right",
        size: "md",
      },
      {
        type: "paragraph",
        text: "Inspect every culm visually before accepting it for structural use. Rotate the culm fully and examine its entire length. Look for the following defects:",
        text_ceb:
          "Susiha ang matag kulmo pinaagi sa pagtan-aw sa dili pa dawaton para sa structural use. Ibalhin-balhin ang kulmo ug susiha ang tibuok gitas-on. Pangitaa ang mosunod nga mga depekto:",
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
        items_ceb: [
          "Longitudinal cracks: ang hairline surface cracks acceptable kung ubos sa 1 mm ang gilapdon ug ubos sa 300 mm ang gitas-on. Mas lapad o mas taas nga mga crack — i-reject para sa structural members",
          "Mga buslot sa insekto: gagmay nga lingin nga mga buslot (1–3 mm) nagpakita og kadaot sa powder-post beetle. Mga isolated holes duol sa ibabaw acceptable kung matambal pagkahuman; daghang mga buslot o mga buslot nga may active frass (pulbos) — i-reject",
          "Fungal staining: blue-black discoloration sa ibabaw nagpakita og pagkaekspos sa amag. Ang ubos nga surface staining cosmetic lang kung ang kawayan structurally sound. Lawom nga discoloration nga may humok nga mga punto — i-reject",
          "End splitting: mga crack nga naggikan sa giputol nga mga tumoy komun panahon sa pagpauga. Gagmay nga end splits (ubos sa usa ka culm diameter ang gitas-on) puede putilon. Dagko nga splits — i-reject",
          "Kadaot sa nudo: nabuak, naguba, o nadugmok nga mga nudo nagpahuyang og dako sa kulmo — i-reject kung ang kadaot naa sa o duol sa connection point",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Straightness",
        text_ceb: "Katul-id",
      },
      {
        type: "paragraph",
        text: "Bamboo is a natural material and no culm is perfectly straight. However, excessive bowing creates assembly problems and uneven load distribution. Lay the culm on a flat surface and measure the maximum deviation from straight.",
        text_ceb:
          "Ang kawayan natural nga materyales ug walay kulmo nga hingpit nga tul-id. Pero ang sobra nga pagbawog naghimo og problema sa pag-assemble ug dili patas nga pag-apod-apod sa load. Ihigda ang kulmo sa patag nga ibabaw ug sukda ang maximum deviation gikan sa tul-id.",
      },
      {
        type: "list",
        items: [
          "Posts (vertical members): maximum bow of 10 mm per meter of length — straighter is better",
          "Beams (horizontal members): maximum bow of 15 mm per meter — orient bow upward so gravity straightens it under load",
          "Purlins and secondary members: maximum bow of 20 mm per meter — more tolerance because spans are shorter",
        ],
        items_ceb: [
          "Posts (vertical members): maximum bow og 10 mm matag metro sa gitas-on — mas tul-id mas maayo",
          "Beams (horizontal members): maximum bow og 15 mm matag metro — ipatumoy ang bawog pataas para ang gravity motul-id niini ilalom sa load",
          "Purlins ug secondary members: maximum bow og 20 mm matag metro — mas daghang tolerance kay mas mubo ang spans",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Wall Thickness",
        text_ceb: "Gibag-on sa Bungbong",
      },
      {
        type: "paragraph",
        text: "Measure wall thickness at the cut end of each culm. Wall thickness determines load-carrying capacity — thin-walled culms are weaker and more prone to splitting at connections.",
        text_ceb:
          "Sukda ang gibag-on sa bungbong sa giputol nga tumoy sa matag kulmo. Ang gibag-on sa bungbong nagdetermina sa load-carrying capacity — ang nipis og bungbong nga mga kulmo mas huyang ug mas daling mabiyak sa mga connections.",
      },
      {
        type: "list",
        items: [
          "Structural posts and beams: minimum wall thickness of 10 mm (preferably 12+ mm)",
          "Secondary framing (purlins, rafters): minimum wall thickness of 8 mm",
          "Non-structural elements: no minimum, but thicker walls are always easier to connect",
        ],
        items_ceb: [
          "Structural posts ug beams: minimum wall thickness og 10 mm (mas maayo kung 12+ mm)",
          "Secondary framing (purlins, rafters): minimum wall thickness og 8 mm",
          "Non-structural elements: walay minimum, pero ang mas baga nga bungbong kanunay mas daling i-connect",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Field Testing Techniques",
        text_ceb: "Mga Field Testing Techniques",
      },
      {
        type: "list",
        items: [
          "Tap test: strike the culm with your knuckle — a clear, ringing tone indicates mature, dry bamboo. A dull thud means too green or too wet",
          "Thumbnail test: press your thumbnail firmly into the surface — mature bamboo resists with minimal marking",
          "Flex test: support the culm at both ends and press the center — it should flex elastically and spring back. If it creaks or stays bent, reject it",
          "Weight test: lift the culm — properly dried bamboo feels relatively light for its size. Unexpectedly heavy culms are too wet",
        ],
        items_ceb: [
          "Tap test: sumbaga ang kulmo gamit ang imong kumo — ang klaro, tinagting nga tunog nagpakita og hamtong, uga nga kawayan. Ang puol nga tunog nagpasabot nga bata pa kaayo o basa pa kaayo",
          "Thumbnail test: ipilit ang imong kuko og kusog sa ibabaw — ang hamtong nga kawayan mobatok nga gamay lang ang marka",
          "Flex test: suportahi ang kulmo sa duha ka tumoy ug iduso ang tunga — kinahanglan mobawog kini og elastiko ug mobalik. Kung mogikgik o magpabilin nga bawog, i-reject kini",
          "Weight test: alsaha ang kulmo — ang husto nga nauga nga kawayan gibati nga gaan para sa iyang gidak-on. Ang wala damha nga bug-at nga mga kulmo basa pa kaayo",
        ],
      },
      {
        type: "warning",
        text: "Never accept a batch of bamboo sight-unseen. Even from a trusted supplier, inspect every culm individually. Structural failure from a single poor-quality culm in a critical position (post, main beam) can compromise the entire building.",
        text_ceb:
          "Ayaw gyud dawata ang usa ka batch sa kawayan nga wala nimo makita. Bisan gikan sa kasaligan nga supplier, susiha ang matag kulmo sa tagsa-tagsa. Ang structural failure gikan sa usa ka ubos og kalidad nga kulmo sa kritikal nga posisyon (poste, main beam) makaapekto sa tibuok bilding.",
      },
    ],
  },

  // ── Lesson 6 ──────────────────────────────────────────────────────────────
  {
    id: "b-lesson-6",
    title: "Module Project: Evaluate and Source Bamboo",
    title_ceb: "Proyekto sa Module: Pag-evaluate ug Pagpangita og Kawayan",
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
        items_ceb: [
          "Ilhi ug bisitaha ang mga lokal nga supplier sa kawayan sulod sa imong rehiyon",
          "Idokumento ang available nga species nga may mga litrato ug mga sukod",
          "I-grade ang sample nga mga kulmo gamit ang criteria gikan sa miaging mga leksyon",
          "Paghimo og kompleto nga sourcing plan para sa gamay nga bamboo pavilion",
        ],
      },
      {
        type: "youtube",
        videoId: "wXcmtHM-ueg",
        title: "Suggested Video: Visiting a Bamboo Source — What to Look For",
        title_ceb: "Gisugyot nga Video: Pagbisita sa Tinubdan sa Kawayan — Unsa ang Pangitaon",
        caption: "A walkthrough of a typical bamboo sourcing visit",
        caption_ceb: "Usa ka walkthrough sa kasagaran nga pagbisita sa pagpangita sa kawayan",
      },
      {
        type: "paragraph",
        text: "In this project you will put the knowledge from this module into practice by identifying local bamboo sources, visiting them, evaluating available species and quality, and producing a sourcing plan for a small building project. This is the essential groundwork that every bamboo builder must do before starting construction.",
        text_ceb:
          "Niini nga proyekto, ibutang nimo ang kahibalo gikan niini nga module sa praktis pinaagi sa pag-ila sa mga lokal nga tinubdan sa kawayan, pagbisita kanila, pag-evaluate sa available nga species ug kalidad, ug paghimo og sourcing plan para sa gamay nga building project. Kini ang importanteng groundwork nga kinahanglan buhaton sa matag magtutukod sa kawayan sa dili pa magsugod og konstruksyon.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 1: Identify Local Bamboo Sources",
        text_ceb: "Lakang 1: Ilhi ang mga Lokal nga Tinubdan sa Kawayan",
      },
      {
        type: "paragraph",
        text: "Find at least two sources of bamboo within 50 km of your building site. Sources may include commercial bamboo farms, roadside bamboo stands, farmers selling from their property, or construction supply yards. Ask at local hardware stores, municipal agriculture offices, or farmer cooperatives for leads.",
        text_ceb:
          "Pangitaa og labing menos duha ka tinubdan sa kawayan sulod sa 50 km gikan sa imong building site. Ang mga tinubdan posible maglakip sa commercial bamboo farms, roadside bamboo stands, mga mag-uuma nga nagbaligya gikan sa ilang propiyedad, o construction supply yards. Pangutana sa mga lokal nga hardware stores, municipal agriculture offices, o farmer cooperatives para sa mga lead.",
      },
      {
        type: "step",
        text: "Record each source: name, location (barangay and municipality), contact person, phone number, and how you found them.",
        text_ceb:
          "Irekord ang matag tinubdan: ngalan, lokasyon (barangay ug munisipalidad), contact person, numero sa telepono, ug unsaon nimo sila pagpangita.",
      },
      {
        type: "step",
        text: "Visit each source in person. Bring a tape measure, knife, camera, and a notebook.",
        text_ceb:
          "Bisitaha ang matag tinubdan og personal. Pagdala og tape measure, kutsilyo, kamera, ug notebook.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 2: Document Available Species",
        text_ceb: "Lakang 2: Idokumento ang Available nga Species",
      },
      {
        type: "step",
        text: "At each source, photograph the bamboo clumps and individual culms. Identify the species using the field identification tips from Lesson 3 (color, diameter, thorns, node appearance).",
        text_ceb:
          "Sa matag tinubdan, litratuhi ang mga pungpong sa kawayan ug tagsa-tagsa nga mga kulmo. Ilhi ang species gamit ang field identification tips gikan sa Leksyon 3 (kolor, dyameter, mga tunok, panagway sa nudo).",
      },
      {
        type: "step",
        text: "Measure representative culm diameters and wall thickness (ask to cut a short sample or inspect a freshly cut end).",
        text_ceb:
          "Sukda ang representative culm diameters ug gibag-on sa bungbong (hangyoa og putol og mubo nga sample o susiha ang bag-o lang giputol nga tumoy).",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 3: Grade Five Sample Culms",
        text_ceb: "Lakang 3: I-grade ang Lima ka Sample nga Kulmo",
      },
      {
        type: "paragraph",
        text: "Select five representative culms from your best source and grade each one using the criteria from Lesson 5. Record your findings in a table.",
        text_ceb:
          "Pagpili og lima ka representative nga mga kulmo gikan sa imong pinakamaayo nga tinubdan ug i-grade ang matag usa gamit ang criteria gikan sa Leksyon 5. Irekord ang imong mga nakit-an sa usa ka tabla.",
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
        items_ceb: [
          "Estimate sa edad (bata / hamtong / tigulang) ug ebidensya nga gigamit",
          "Dyameter ug gibag-on sa bungbong sa butt end",
          "Katul-id — sukod sa bawog matag metro",
          "Mga visual defects: mga crack, mga buslot sa insekto, staining, kadaot sa nudo",
          "Resulta sa tap test (klaro nga tinagting vs. puol nga tunog)",
          "Overall grade: Accept / Conditional / Reject",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 4: Estimate Costs",
        text_ceb: "Lakang 4: I-estimate ang mga Gasto",
      },
      {
        type: "step",
        text: "Ask each supplier for pricing: cost per culm, cost per linear meter, delivery charges, and any minimum order quantity. Note whether prices include treatment or if treatment is your responsibility.",
        text_ceb:
          "Pangutan-a ang matag supplier para sa presyo: gasto matag kulmo, gasto matag linear meter, delivery charges, ug bisan unsang minimum order quantity. Timan-i kung ang presyo naglakip na sa treatment o kung ikaw ang responsable sa treatment.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 5: Create a Sourcing Plan",
        text_ceb: "Lakang 5: Paghimo og Sourcing Plan",
      },
      {
        type: "paragraph",
        text: "Using a simple 3 m × 3 m bamboo pavilion as your reference project, estimate quantities needed and create a complete sourcing plan.",
        text_ceb:
          "Gamit ang simpleng 3 m × 3 m nga bamboo pavilion isip imong reference project, i-estimate ang gidaghanon nga kinahanglan ug paghimo og kompleto nga sourcing plan.",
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
        items_ceb: [
          "4 ka posts: Dendrocalamus asper o Bambusa blumeana, 120+ mm dyameter, 3.5 m matag usa",
          "4 ka beams: Bambusa blumeana, 80–100 mm dyameter, 3.5 m matag usa",
          "8–10 ka purlins: Bambusa blumeana o vulgaris, 60–80 mm dyameter, 3.5 m matag usa",
          "4–6 ka bracing members: bisan unsang species, 40–60 mm, 4 m matag usa",
          "Total estimated cost sa Philippine pesos (lakip ang delivery ug 15% waste allowance)",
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
          "Supplier contact list with at least 2 sources",
          "Species identification notes with photographs",
          "Grading table for 5 sample culms",
          "Cost comparison between suppliers (price per culm and per linear meter)",
          "Complete sourcing plan for a 3×3 m pavilion with quantities, species, sizes, and total cost estimate",
        ],
        items_ceb: [
          "Supplier contact list nga may labing menos 2 ka tinubdan",
          "Species identification notes nga may mga litrato",
          "Grading table para sa 5 ka sample nga kulmo",
          "Cost comparison taliwala sa mga suppliers (presyo matag kulmo ug matag linear meter)",
          "Kompleto nga sourcing plan para sa 3×3 m pavilion nga may mga gidaghanon, species, mga gidak-on, ug total cost estimate",
        ],
      },
      {
        type: "tip",
        text: "This sourcing plan becomes a living document. Update it as you build relationships with suppliers and learn which sources deliver the most consistent quality. Good bamboo sourcing is a long-term investment in your building practice.",
        text_ceb:
          "Kini nga sourcing plan mahimong living document. I-update kini samtang magpalambo ka og relasyon sa mga suppliers ug mahibal-an kung asa nga mga tinubdan ang naghatag sa pinakakonsistente nga kalidad. Ang maayo nga bamboo sourcing usa ka long-term investment sa imong building practice.",
      },
    ],
  },
]
