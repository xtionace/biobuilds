import type { Lesson } from "@/types/course"

// Course B Module 3: Ricecrete & Ecocrete (Building Focus)
// Sources: adapted from M1-L4 and M3-L1 with SketchUp/digital design content removed

const existingLessons: Lesson[] = [
  {
    id: "b-lesson-1",
    title: "Introduction to Ricecrete and Limecrete",
    title_ceb: "Pasiuna sa Ricecrete ug Limecrete",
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
        items_ceb: [
          "Sabta kung unsa ang ricecrete ug limecrete ug kung giunsa kini nalambigit sa hempcrete",
          "Itandi ang cast-in-place nga ricecrete walls sa compressed eco-blocks",
          "Tun-i ang pito ka lakang nga cast-in-place construction process",
          "I-evaluate ang mga bentaha sa ricecrete batok sa tradisyonal nga CHB construction",
        ],
      },
      {
        type: "youtube",
        videoId: "yIldL6QRtLo",
        title: "Introduction to Natural Hempcrete Construction Methods — GreenHome Institute",
        title_ceb: "Pasiuna sa Natural Hempcrete Construction Methods — GreenHome Institute",
        caption:
          "Comprehensive hempcrete construction overview by GreenHome Institute — the same cast-in-place technique used for ricecrete. Everywhere you see hemp hurd, picture rice husks.",
        caption_ceb:
          "Komprehensibo nga hempcrete construction overview sa GreenHome Institute — pareho nga cast-in-place technique ang gigamit sa ricecrete. Sa matag makita nimo ang hemp hurd, hunahunaa og tahop sa humay.",
      },
      {
        type: "paragraph",
        text: "BioBuilds works with rice husk — the papery outer shell of rice grains removed during milling. The Philippines produces over 19 million metric tons of rice per year, generating enormous volumes of husk that is often burned in open fields. Ricecrete turns this waste stream into a building material.",
        text_ceb:
          "Ang BioBuilds nagtrabaho gamit ang tahop sa humay — ang papery nga panggawas nga kabhang sa humay nga gitangtang panahon sa paggaling. Ang Pilipinas nagaprodyus og sobra 19 ka milyon nga metric tons sa humay matag tuig, nagamugna og dakong kantidad sa tahop nga sagad ginasunog sa mga uma. Ang ricecrete naghimo niining basura nga materyales sa pagtukod.",
      },
      {
        type: "paragraph",
        text: "Ricecrete is closely related to hempcrete — both are natural aggregate (rice husk or hemp hurd) mixed with a lime binder. The construction technique is identical. The video below shows hempcrete being made and used; everywhere you see hemp hurd, picture rice husks.",
        text_ceb:
          "Ang ricecrete suod kaayo og relasyon sa hempcrete — pareho natural aggregate (tahop sa humay o hemp hurd) nga gisagol og lime binder. Pareho ang construction technique. Ang video sa ubos nagpakita sa hempcrete nga gihimo ug gigamit; sa matag makita nimo ang hemp hurd, hunahunaa og tahop sa humay.",
      },
      {
        type: "heading",
        level: 2,
        text: "Two Forms: Blocks vs. Cast-in-Place",
        text_ceb: "Duha ka Porma: Blocks batok Cast-in-Place",
      },
      {
        type: "paragraph",
        text: "Rice husk can be incorporated into construction in two fundamentally different ways, and understanding both is essential before you start building.",
        text_ceb:
          "Ang tahop sa humay mahimong isulod sa construction sa duha ka sukaranan nga paagi, ug ang pagsabot sa duha importante sa dili pa ka magsugod og tukod.",
      },
      {
        type: "heading",
        level: 3,
        text: "Pre-formed Eco-Blocks (BioBuilds' Current Product)",
        text_ceb: "Pre-formed Eco-Blocks (Kasamtangang Produkto sa BioBuilds)",
      },
      {
        type: "paragraph",
        text: "Rice husks are mixed with lime (calcium hydroxide) and compressed or molded into rectangular blocks. These behave similarly to conventional hollow concrete blocks (CHB) in construction — stacked in courses with mortar joints. The blocks BioBuilds produces are lighter than CHB, provide better thermal insulation, and are carbon-negative (lime absorbs CO₂ as it cures).",
        text_ceb:
          "Ang tahop sa humay gisagol og lime (calcium hydroxide) ug gi-compress o gi-mold ngadto sa rectangular blocks. Kini naglihok pareho sa conventional hollow concrete blocks (CHB) sa construction — gi-stack sa sunod-sunod nga linya gamit ang mortar joints. Ang blocks nga ginaprodyus sa BioBuilds mas gaan kay sa CHB, naghatag og mas maayo nga thermal insulation, ug carbon-negative (ang lime nag-absorb og CO₂ samtang nagacure).",
      },
      {
        type: "heading",
        level: 3,
        text: "Cast-in-Place Ricecrete (Ecocrete)",
        text_ceb: "Cast-in-Place Ricecrete (Ecocrete)",
      },
      {
        type: "paragraph",
        text: "Here, loose rice husks are mixed with a lime or cement binder and packed wet into temporary formwork (like concrete), then the formwork is removed once it sets. This is essentially the same technique as hempcrete construction — which uses hemp hurds instead of rice husks — and it's the primary construction method covered in this course.",
        text_ceb:
          "Dinhi, ang loose nga tahop sa humay gisagol og lime o cement binder ug gi-pack nga basa ngadto sa temporaryo nga formwork (sama sa concrete), dayon tangtangon ang formwork kung ma-set na. Kini pareho gyud nga technique sa hempcrete construction — nga naggamit og hemp hurds imbis tahop sa humay — ug mao kini ang nag-unang construction method nga gi-cover niini nga kurso.",
      },
      {
        type: "tip",
        text: "Cast-in-place ricecrete is not structural on its own — it's insulating infill. You still need a structural frame (bamboo, timber, or concrete) and the ricecrete fills the walls between frame members.",
        text_ceb:
          "Ang cast-in-place ricecrete dili structural sa iya ra — kini insulating infill. Kinahanglan gihapon nimo og structural frame (kawayan, kahoy, o concrete) ug ang ricecrete magpuno sa mga bungbong taliwala sa frame members.",
      },
      {
        type: "heading",
        level: 2,
        text: "Why Lime-Aggregate Walls Are Carbon-Negative",
        text_ceb: "Ngano nga ang Lime-Aggregate Walls Carbon-Negative",
      },
      {
        type: "paragraph",
        text: "As the GreenHome Institute video explains, this building system is one of the few that is genuinely carbon-negative. The rice husks are sequestered plant carbon. The lime binder, when it cures, reabsorbs CO₂ from the atmosphere through carbonation (Ca(OH)₂ + CO₂ → CaCO₃). A typical ricecrete or hempcrete wall stores more CO₂ over its lifetime than was emitted producing and transporting all its materials combined.",
        text_ceb:
          "Sumala sa gipasabot sa GreenHome Institute video, kini nga building system usa sa pipila nga tinuod nga carbon-negative. Ang tahop sa humay gi-sequester nga plant carbon. Ang lime binder, kung magacure, mag-reabsorb og CO₂ gikan sa atmosphere pinaagi sa carbonation (Ca(OH)₂ + CO₂ → CaCO₃). Ang kasagaran nga ricecrete o hempcrete wall nagatipig og mas daghan nga CO₂ sa tibuok kinabuhi niini kaysa sa gi-emit sa pagprodyus ug pagdala sa tanan niining mga materyales.",
      },
      {
        type: "heading",
        level: 2,
        text: "Material Properties of Ricecrete",
        text_ceb: "Mga Material Properties sa Ricecrete",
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
        items_ceb: [
          "Compressive strength: 0.5–3 MPa (mas ubos kay sa concrete nga 20–40 MPa) — dili structural, gigamit isip infill",
          "Thermal conductivity: 0.10–0.15 W/m·K — mga 10× mas maayo nga insulation kay sa concrete",
          "Density: 400–700 kg/m³ — mas gaan kay sa concrete (2,400 kg/m³)",
          "Vapor permeable: nagatugot sa water vapour nga moagi — ang bungbong 'nagginhawa', nagbuffer sa indoor humidity sa natural",
          "Carbon sequestration: ang tahop sa humay ug lime binder pareho nag-absorb ug nagtipig og CO₂",
          "Natural pest resistance: ang silica sa tahop sa humay ug ang taas nga pH sa lime environment (pH ~12) nagpapalayo sa mga insekto, anay, ug fungus",
          "Acoustic insulation: ang porous aggregate structure nagpahinay sa tunog sa halapad nga frequency range",
          "Fire resistance: ang lime dili masunog; ang mineral matrix nagprotektar sa organic aggregate",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "The Cast-in-Place Construction Process",
        text_ceb: "Ang Cast-in-Place Construction Process",
      },
      {
        type: "paragraph",
        text: "The video walks through this process in detail for hempcrete — it is identical for ricecrete:",
        text_ceb:
          "Ang video nagpakita niini nga proseso sa detalye para sa hempcrete — pareho kini para sa ricecrete:",
      },
      {
        type: "step",
        text: "Build your structural frame first (bamboo, timber, or concrete columns and beams). The frame takes all structural loads.",
        text_ceb:
          "Tukura una ang imong structural frame (kawayan, kahoy, o concrete columns ug beams). Ang frame mao ang magdala sa tanang structural loads.",
      },
      {
        type: "step",
        text: "Install a stem wall or toe-up — 150–200 mm of concrete or masonry above ground level with a damp-proof course (DPC). Ricecrete must never sit directly on the ground.",
        text_ceb:
          "I-install ang stem wall o toe-up — 150–200 mm nga concrete o masonry ibabaw sa ground level nga may damp-proof course (DPC). Ang ricecrete dili gyud direkta malingkod sa yuta.",
      },
      {
        type: "step",
        text: "Erect formwork on both sides of the wall bay — typically plywood panels held by ties through the wall.",
        text_ceb:
          "Itindog ang formwork sa duha ka kilid sa wall bay — kasagaran plywood panels nga gihigot pinaagi sa ties agi sa bungbong.",
      },
      {
        type: "step",
        text: "Mix ricecrete: rice husks + lime + water. Test every batch with the squeeze test — the mix should hold its shape in your fist but your hand shouldn't be wet. Damp gravel texture, not wet concrete.",
        text_ceb:
          "Isagol ang ricecrete: tahop sa humay + lime + tubig. Testingha ang matag batch gamit ang squeeze test — ang mix kinahanglan magporma sa imong kumo pero ang imong kamot dili basa. Texture nga damp gravel, dili basa nga concrete.",
      },
      {
        type: "step",
        text: "Pack in 100–150 mm lifts, tamping firmly with a flat wooden tamper. Press firmly and evenly — don't pound aggressively. You want to consolidate without crushing the husks (which destroys insulation value).",
        text_ceb:
          "I-pack sa 100–150 mm nga lifts, tamping nga maayo gamit ang flat wooden tamper. Pindota nga maayo ug pareho — ayaw poundi nga grabe. Gusto nimo i-consolidate nga dili madurog ang tahop (nga makalaglag sa insulation value).",
      },
      {
        type: "step",
        text: "Remove formwork shortly after packing — if the ricecrete is mixed correctly it will hold in place on its own. Cure slowly for 4–6 weeks — protect from direct sun and rain. The wall must dry from inside out; never seal it.",
        text_ceb:
          "Tangtanga ang formwork human sa pag-pack — kung ang ricecrete nasakto ang pagkasagol mogunit kini sa iya kaugalingon. Cure og hinay sulod sa 4–6 ka semana — protektahi gikan sa direktang adlaw ug ulan. Ang bungbong kinahanglan mamala gikan sa sulod padawag; ayaw gyud seal-i.",
      },
      {
        type: "step",
        text: "Apply lime render (not cement render) once the wall is fully dry. Lime render is vapor-open and bonds chemically with the lime in the wall.",
        text_ceb:
          "I-apply ang lime render (dili cement render) kung ang bungbong nahumag mala. Ang lime render vapor-open ug nagbugkos sa chemical nga paagi sa lime sa bungbong.",
      },
      {
        type: "warning",
        text: "Never use cement render, acrylic paint, or any impermeable coating on ricecrete. As the video emphasizes, the wall must breathe — trapping moisture inside causes mold, rot, and structural failure.",
        text_ceb:
          "Ayaw gyud gamita ang cement render, acrylic paint, o bisan unsang impermeable coating sa ricecrete. Sumala sa gi-emphasize sa video, ang bungbong kinahanglan moginhawa — ang pagpugong sa moisture sa sulod maoy hinungdan sa amag, dapig, ug structural failure.",
      },
      {
        type: "heading",
        level: 2,
        text: "Planning Your Wall Build",
        text_ceb: "Pagplano sa Imong Pagtukod og Bungbong",
      },
      {
        type: "paragraph",
        text: "Before you start casting, you need to know your quantities. Calculate the total wall cavity volume (wall length × wall height × wall thickness), subtract openings and the space occupied by bamboo frame members, then apply the mix ratio to determine ingredient quantities.",
        text_ceb:
          "Sa dili pa ka magsugod og cast, kinahanglan nimo mahibal-an ang imong mga kantidad. Kwentaha ang total wall cavity volume (gitas-on sa bungbong × gihabogon sa bungbong × gibag-on sa bungbong), ibawas ang mga abot ug ang espasyo nga giokupar sa bamboo frame members, dayon i-apply ang mix ratio aron mahibal-an ang kantidad sa mga sangkap.",
      },
      {
        type: "list",
        items: [
          "Standard wall thickness: 200–300 mm for most climates; 300 mm recommended in the Philippines for thermal performance",
          "Formwork panels: calculate length × height for each wall segment, less door/window openings",
          "Material: roughly 60 kg rice husks + 20 kg lime + water per 0.1 m³ of wall (adjust for your specific mix)",
        ],
        items_ceb: [
          "Standard wall thickness: 200–300 mm para sa kadaghanan nga klima; 300 mm ang girekomenda sa Pilipinas para sa thermal performance",
          "Formwork panels: kwentaha ang gitas-on × gihabogon sa matag wall segment, minus ang mga abot sa pultahan/bintana",
          "Materyales: mga 60 kg tahop sa humay + 20 kg lime + tubig matag 0.1 m³ sa bungbong (i-adjust base sa imong piho nga mix)",
        ],
      },
    ],
  },
  {
    id: "b-lesson-2",
    title: "Ricecrete as a Building System",
    title_ceb: "Ang Ricecrete Isip Building System",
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
        items_ceb: [
          "Sabta ang siyensya sa lime-aggregate binding ug carbonation",
          "Ilhi ang tanang layer sa ricecrete wall section gikan sa stem wall hangtod sa atop",
          "Tun-i ang kompleto nga wall assembly: stem wall, DPC, frame, ricecrete, render",
          "Itandi ang ricecrete thermal, moisture, ug structural performance sa CHB",
        ],
      },
      {
        type: "youtube",
        videoId: "fYnHnrw20WY",
        title: "Hempcrete After Rain and Hail — Sergiy Kovalenkov, Hemp Building Workshop Lithuania 2024",
        title_ceb: "Hempcrete Human sa Ulan ug Ulan-Yelo — Sergiy Kovalenkov, Hemp Building Workshop Lithuania 2024",
        caption:
          "Hempcrete holding up after rain and hail — demonstrating the durability and weather resistance of lime-aggregate walls. Ricecrete behaves the same way thanks to its vapor-permeable, lime-bound structure.",
        caption_ceb:
          "Hempcrete nagpakita og kalig-on human sa ulan ug ulan-yelo — nagpakita sa durability ug weather resistance sa lime-aggregate walls. Ang ricecrete naglihok sa pareho nga paagi tungod sa vapor-permeable, lime-bound structure niini.",
      },
      {
        type: "paragraph",
        text: "Cast-in-place ricecrete is directly analogous to hempcrete — a mixture of natural aggregate (rice husks instead of hemp hurd), lime binder, and water that is packed into temporary formwork to form walls. The process, tools, and structural logic are nearly identical. The video below shows hempcrete being built; everywhere you see hemp hurd, picture rice husks.",
        text_ceb:
          "Ang cast-in-place ricecrete direkta nga analohiya sa hempcrete — usa ka sagol sa natural aggregate (tahop sa humay imbis hemp hurd), lime binder, ug tubig nga gi-pack ngadto sa temporaryo nga formwork aron magtukod og mga bungbong. Ang proseso, mga gamit, ug structural logic halos pareho. Ang video sa ubos nagpakita sa hempcrete nga ginatukod; sa matag makita nimo ang hemp hurd, hunahunaa og tahop sa humay.",
      },
      {
        type: "heading",
        level: 2,
        text: "How Ricecrete Works",
        text_ceb: "Giunsa Paglihok sa Ricecrete",
      },
      {
        type: "paragraph",
        text: "Rice husks are the hard outer shell of the rice grain — an abundant agricultural byproduct in the Philippines. When mixed with hydrated lime and water, the lime slowly carbonates around each husk particle, binding them into a solid, lightweight, insulating wall material. The curing process actually sequesters CO₂, making ricecrete carbon-negative.",
        text_ceb:
          "Ang tahop sa humay mao ang gahi nga panggawas nga kabhang sa humay — usa ka abundante nga agricultural byproduct sa Pilipinas. Kung isagol sa hydrated lime ug tubig, ang lime hinay-hinay nga naga-carbonate sa palibot sa matag particle sa tahop, nagbugkos niini ngadto sa solido, gaan, ug insulating wall material. Ang curing process nag-sequester gyud og CO₂, naghimo sa ricecrete nga carbon-negative.",
      },
      {
        type: "heading",
        level: 3,
        text: "The Carbon Story",
        text_ceb: "Ang Sugilanon sa Carbon",
      },
      {
        type: "paragraph",
        text: "As the GreenHome Institute video explains, lime-based natural wall systems are carbon-negative across their lifecycle. The lime binder reabsorbs CO₂ from the atmosphere as it cures (a process called carbonation), and the rice husks themselves are sequestered plant carbon. A typical ricecrete wall stores more CO₂ than was emitted producing and transporting its materials — the opposite of concrete or fired brick.",
        text_ceb:
          "Sumala sa gipasabot sa GreenHome Institute video, ang lime-based natural wall systems carbon-negative sa tibuok lifecycle niini. Ang lime binder mag-reabsorb og CO₂ gikan sa atmosphere samtang nagacure (usa ka proseso nga gitawag og carbonation), ug ang tahop sa humay mismo gi-sequester nga plant carbon. Ang kasagaran nga ricecrete wall nagatipig og mas daghan nga CO₂ kaysa sa gi-emit sa pagprodyus ug pagdala sa mga materyales niini — ang kabaliktaran sa concrete o sinunog nga brick.",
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
        items_ceb: [
          "Mix ratio (pinaagi sa volume): ~8 parts tahop sa humay : 1 part lime binder : ~1.5 parts tubig",
          "Kasagaran nga gibag-on sa bungbong: 200–300 mm (8–12 inches)",
          "Compressive strength: 0.3–0.5 MPa — dili structural, gigamit uban sa kawayan o kahoy nga frame",
          "Thermal resistance: maayo kaayo — ang tahop sa humay nag-trap og hangin, nagpakunhod sa heat transfer",
          "Fire resistance: ang lime dili gyud masunog; ang mineral matrix nagprotektar sa organic aggregate",
          "Curing time: 4–6 ka semana para sa full strength; ang carbonation nagpadayon sulod sa mga bulan",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Vapor Permeability — Why Breathable Walls Matter",
        text_ceb: "Vapor Permeability — Ngano nga Importante ang mga Bungbong nga Makaginhawa",
      },
      {
        type: "paragraph",
        text: "One of the most important properties highlighted in the video is vapor permeability — the wall's ability to allow moisture to pass through it in vapor form. Unlike concrete or plastic-wrapped stud walls, ricecrete walls 'breathe'. Moisture from inside the building migrates outward through the wall, and damp air from outside can dry inward, without ever condensing inside the wall. This is critical in the Philippines' tropical humidity.",
        text_ceb:
          "Usa sa labing importante nga kinaiya nga gi-highlight sa video mao ang vapor permeability — ang abilidad sa bungbong nga magtugot sa moisture nga moagi niini sa porma sa singaw. Dili sama sa concrete o plastic-wrapped stud walls, ang ricecrete walls 'nagaginhawa'. Ang moisture gikan sa sulod sa bilding nagalalin paawag agi sa bungbong, ug ang basa nga hangin gikan sa gawas mahimong mamala pasulod, nga dili gyud magkondensa sa sulod sa bungbong. Kini kritikal sa tropical humidity sa Pilipinas.",
      },
      {
        type: "paragraph",
        text: "This breathability means you must never seal a ricecrete wall with impermeable coatings like cement render, acrylic paint, or vinyl wallpaper. The finish coat must be lime-based (lime render, lime wash) or another vapor-open system. Trapping moisture inside the wall will cause mold, rot, and structural failure.",
        text_ceb:
          "Kini nga breathability nagpasabot nga dili gyud nimo i-seal ang ricecrete wall gamit og impermeable coatings sama sa cement render, acrylic paint, o vinyl wallpaper. Ang finish coat kinahanglan lime-based (lime render, lime wash) o laing vapor-open system. Ang pagpugong sa moisture sa sulod sa bungbong maoy hinungdan sa amag, dapig, ug structural failure.",
      },
      {
        type: "heading",
        level: 2,
        text: "Where Ricecrete Fits in the Building System",
        text_ceb: "Asa Naigo ang Ricecrete sa Building System",
      },
      {
        type: "paragraph",
        text: "Ricecrete is an infill wall material — it does not carry structural loads. The building's frame (bamboo posts and beams in our system) carries the roof and floor loads. Ricecrete fills the wall cavities between structural members, providing insulation, thermal mass, fire protection, acoustic dampening, and finished wall surfaces.",
        text_ceb:
          "Ang ricecrete usa ka infill wall material — dili kini nagadala og structural loads. Ang frame sa bilding (kawayan posts ug beams sa atong sistema) mao ang nagadala sa atop ug floor loads. Ang ricecrete nagapuno sa wall cavities taliwala sa structural members, naghatag og insulation, thermal mass, fire protection, acoustic dampening, ug nahuman nga mga wall surfaces.",
      },
      {
        type: "heading",
        level: 3,
        text: "Foundation and Base Course",
        text_ceb: "Pundasyon ug Base Course",
      },
      {
        type: "paragraph",
        text: "As the video emphasizes, you must keep ricecrete off the ground. The base of a ricecrete wall sits on a stem wall or foundation toe-up — typically 150–200 mm of concrete or stone masonry above finished ground level. This prevents ground moisture from wicking up into the ricecrete by capillary action. A waterproof membrane or DPC (damp-proof course) layer between the foundation and the ricecrete is essential.",
        text_ceb:
          "Sumala sa gi-emphasize sa video, kinahanglan nimo ilayo ang ricecrete sa yuta. Ang base sa ricecrete wall naglingkod sa stem wall o foundation toe-up — kasagaran 150–200 mm nga concrete o stone masonry ibabaw sa finished ground level. Kini nagpugong sa ground moisture nga mawit-wit pataas ngadto sa ricecrete pinaagi sa capillary action. Usa ka waterproof membrane o DPC (damp-proof course) layer taliwala sa pundasyon ug ricecrete importante kaayo.",
      },
      {
        type: "tip",
        text: "Think of bamboo as the skeleton and ricecrete as the skin. The bamboo frame stands alone structurally; ricecrete is packed around it to form walls. But the skin must be kept dry at its feet — a stem wall and DPC are non-negotiable.",
        text_ceb:
          "Hunahunaa ang kawayan isip ang skeleton ug ang ricecrete isip ang panit. Ang bamboo frame nagtindog nga nag-inusara sa structural; ang ricecrete gi-pack sa palibot niini aron magtukod og mga bungbong. Pero ang panit kinahanglan mamala sa iyang tiil — ang stem wall ug DPC dili pwede wagtangon.",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m3/wall-cross-section.jpg",
        alt: "Annotated hempcrete wall assembly diagram showing the structural timber frame with bio-aggregate infill packed between formwork panels, illustrating the same construction principle used in ricecrete walls",
        alt_ceb:
          "Annotated hempcrete wall assembly diagram nga nagpakita sa structural timber frame uban ang bio-aggregate infill nga gi-pack taliwala sa formwork panels, nagpakita sa pareho nga construction principle nga gigamit sa ricecrete walls",
        caption: "Hempcrete wall assembly — ricecrete uses the same principle: a structural frame with bio-aggregate infill packed in formwork. Stem wall and DPC keep moisture out; lime render protects the surface.",
        caption_ceb:
          "Hempcrete wall assembly — ang ricecrete naggamit sa pareho nga prinsipyo: structural frame nga may bio-aggregate infill nga gi-pack sa formwork. Ang stem wall ug DPC nagpugong sa moisture; ang lime render nagprotektar sa ibabaw.",
      },
      {
        type: "heading",
        level: 2,
        text: "The Mix and Tamping Technique",
        text_ceb: "Ang Pagsagol ug Tamping Technique",
      },
      {
        type: "paragraph",
        text: "Getting the mix right is the most important hands-on skill. The video demonstrates the 'drop test' — grab a handful of mix, squeeze it firmly, and open your hand. The mix should hold its shape and not crumble apart, but your hand shouldn't be wet. If it crumbles, add a little more water. If it's wet or sloppy, add more aggregate. The correct consistency looks like damp gravel, not wet concrete.",
        text_ceb:
          "Ang pagkuha sa sakto nga mix mao ang labing importante nga hands-on skill. Ang video nagpakita sa 'drop test' — kuha og usa ka kumkom sa mix, pisla og maayo, ug ablihi ang imong kamot. Ang mix kinahanglan moporta sa dagway ug dili mabungkag, pero ang imong kamot dili basa. Kung mabungkag, dugangan og gamay nga tubig. Kung basa ang imong kamot, dugangan og aggregate. Ang husto nga texture murag damp gravel, dili basa nga concrete.",
      },
      {
        type: "paragraph",
        text: "Tamping is equally critical. You pack the mix into the formwork in 100–150 mm layers, pressing firmly with a flat tamper. The goal is to consolidate the mix without crushing the rice husks — you want each husk intact, trapping air inside it. Over-tamping destroys the insulation value. Under-tamping leaves voids that weaken the wall. Firm, even pressure — not aggressive pounding.",
        text_ceb:
          "Ang tamping pareho ka importante. I-pack nimo ang mix ngadto sa formwork sa 100–150 mm nga layers, pindota og maayo gamit ang flat tamper. Ang tumong mao ang pag-consolidate sa mix nga dili madurog ang tahop sa humay — gusto nimo matag tahop intakto, mag-trap og hangin sa sulod niini. Ang sobra nga tamping maglaglag sa insulation value. Ang kulang nga tamping magbilin og mga lungag nga magpahuyang sa bungbong. Lig-on, pareho nga pressure — dili aggressive nga pagpound.",
      },
      {
        type: "heading",
        level: 2,
        text: "Tools and Equipment",
        text_ceb: "Mga Gamit ug Kagamitan",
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
        items_ceb: [
          "Pagsagol: mortar mixer, cement mixer, o dakong trough para sa hand mixing — isagol sa gagmay nga batch para makamintinar og consistency",
          "Tamping: flat wooden tampers (200 × 100 mm face, 600 mm handle) — usa matag tawo",
          "Formwork: reusable plywood panels, braces, ug tie rods (tan-awa Lesson 3)",
          "Pagsukod: mga baldi para sa consistent volume-based batching — ayaw isagol pinaagi sa timbang",
          "Moisture testing: simpleng squeeze test sa matag batch sa dili pa ibutang",
          "PPE: gloves (ang lime caustic kung basa), eye protection, dust masks panahon sa pagsagol",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Acoustic Properties",
        text_ceb: "Mga Acoustic Properties",
      },
      {
        type: "paragraph",
        text: "The video notes that hempcrete and similar lime-aggregate walls provide excellent sound insulation — significantly better than hollow concrete block of comparable thickness. The porous, fibrous aggregate structure dampens sound transmission across a wide frequency range. A 250 mm ricecrete wall will noticeably reduce external noise, making it well-suited for residential comfort in the Philippines' often noisy environment.",
        text_ceb:
          "Ang video nagsulti nga ang hempcrete ug susama nga lime-aggregate walls naghatag og maayo kaayo nga sound insulation — mas maayo kaysa hollow concrete block sa pareho nga gibag-on. Ang porous, fibrous aggregate structure nagpahinay sa sound transmission sa halapad nga frequency range. Ang 250 mm ricecrete wall klaro nga magpakunhod sa external noise, nga naghimo niini nga angay kaayo para sa residential comfort sa kasagaran nga noisy environment sa Pilipinas.",
      },
      {
        type: "heading",
        level: 2,
        text: "Pest and Mold Resistance",
        text_ceb: "Resistensya sa Peste ug Amag",
      },
      {
        type: "paragraph",
        text: "The high pH of the lime binder (alkaline environment, pH ~12 during curing) makes ricecrete inhospitable to mold, fungi, and insects. Termites cannot digest the lime-coated aggregate. Rice husks also contain high levels of silica, adding a further deterrent. This is a major advantage over timber-framed walls with synthetic insulation, where pests can nest in the insulation layer.",
        text_ceb:
          "Ang taas nga pH sa lime binder (alkaline environment, pH ~12 panahon sa curing) naghimo sa ricecrete nga dili maayo para sa amag, fungus, ug mga insekto. Ang mga anay dili makatulon sa lime-coated aggregate. Ang tahop sa humay usab adunay taas nga lebel sa silica, nagdugang og dugang nga deterrent. Kini usa ka dakong bentaha batok sa timber-framed walls nga may synthetic insulation, diin ang mga peste mahimong magpugad sa insulation layer.",
      },
      {
        type: "heading",
        level: 2,
        text: "Ricecrete vs. Traditional CHB (Concrete Hollow Block)",
        text_ceb: "Ricecrete batok Tradisyonal nga CHB (Concrete Hollow Block)",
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
        items_ceb: [
          "Timbang: Ang ricecrete walls 4–6× mas gaan kay sa concrete, nagpakunhod sa foundation loads",
          "Insulation: Ang ricecrete mas maayo og thermal resistance (R-value ~2.5 per inch batok ~0.2 para sa concrete)",
          "Carbon footprint: Ang ricecrete nag-sequester og CO₂; ang concrete production nag-emit og ~0.9 kg CO₂ matag kg",
          "Gasto: Ang raw materials (tahop sa humay, lime) abundante sa lokal ug barato sa Pilipinas",
          "Kahanas: Ang cast-in-place nagkinahanglan og lahi nga kahanas kaysa CHB laying — pero walay kinahanglan nga mortar mixing experience",
          "Breathability: Ang ricecrete nagregulate og indoor humidity sa natural; ang CHB nag-trap sa moisture ug nagpatubo og amag",
          "Acoustics: Ang ricecrete mas maayo kaayo kay sa hollow block para sa sound insulation",
          "Kadugayon: Ang lime-based walls nalig-on uban sa edad (padayon nga carbonation); ang CHB nagkadaot gikan sa sulod padawag",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Drying and Curing Science",
        text_ceb: "Siyensya sa Pagpauga ug Curing",
      },
      {
        type: "paragraph",
        text: "After the formwork is stripped, the wall must dry evenly — this is the most patient part of the process. The video explains that hempcrete walls can take 6–12 weeks to fully dry in temperate climates. In the Philippines' tropical heat and humidity, drying is faster but still cannot be rushed. The wall must dry from the inside out: moisture migrates from the core to the exterior surface and evaporates.",
        text_ceb:
          "Human matangtang ang formwork, ang bungbong kinahanglan mamala og pareho — kini ang labing mapailubon nga bahin sa proseso. Ang video nagpasabot nga ang hempcrete walls mahimong mokabat og 6–12 ka semana aron maugdaw sa temperate climates. Sa tropical heat ug humidity sa Pilipinas, mas paspas ang pagpauga pero dili gihapon pwede pugson. Ang bungbong kinahanglan mamala gikan sa sulod padawag: ang moisture nagalalin gikan sa core ngadto sa exterior surface ug mogawas.",
      },
      {
        type: "paragraph",
        text: "During curing, the lime binder undergoes carbonation — Ca(OH)₂ reacts with atmospheric CO₂ to form CaCO₃ (calcium carbonate), the same mineral as limestone. This is what gives the wall its strength. Rushed drying, sealing, or painting stops this reaction and leaves you with a weaker wall.",
        text_ceb:
          "Panahon sa curing, ang lime binder nag-undergo og carbonation — Ca(OH)₂ nag-react sa atmospheric CO₂ aron maporma ang CaCO₃ (calcium carbonate), pareho nga mineral sa limestone. Mao kini ang naghatag sa bungbong og kalig-on. Ang pinugos nga pagpauga, pag-seal, o pagpintura nagpahunong niini nga reaksyon ug nagbilin nimo og mas huyang nga bungbong.",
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
        items_ceb: [
          "0–48 oras: ibilin ang formwork, protektahi gikan sa ulan ug direktang adlaw",
          "48 oras – 2 semana: tangtanga ang formwork, tugoti ang air circulation, silungan gikan sa direktang adlaw",
          "2–6 ka semana: ang bungbong nagatig-a sa hinay-hinay, monitorha ang moisture levels, susiha ang pareho nga pagpauga",
          "6+ ka semana: i-apply ang lime render kung ang bungbong mala na sa pagdapat ug wala nay bugnaw nga mga dapit",
          "Dili gyud: i-apply ang cement render, acrylic paint, o bisan unsang impermeable coating",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Finishing: Lime Render",
        text_ceb: "Pag-Finish: Lime Render",
      },
      {
        type: "paragraph",
        text: "The final finish on a ricecrete wall must be vapor-open — lime render (a mix of lime putty, sand, and water) is the standard. The video shows the rendering process: a 10–15 mm lime render coat is applied in two layers (scratch coat, then finish coat). Lime render bonds chemically with the lime in the wall, creating a monolithic system that breathes, flexes slightly, and is self-healing — small cracks close themselves as lime re-carbonates.",
        text_ceb:
          "Ang katapusang finish sa ricecrete wall kinahanglan vapor-open — ang lime render (sagol nga lime putty, balas, ug tubig) mao ang standard. Ang video nagpakita sa rendering process: usa ka 10–15 mm lime render coat gi-apply sa duha ka layer (scratch coat, dayon finish coat). Ang lime render nagbugkos sa chemical nga paagi sa lime sa bungbong, naghimo og monolithic system nga nagaginhawa, nagfleks og gamay, ug self-healing — ang gagmay nga mga crack nagsirado sa ilang kaugalingon samtang ang lime nag-re-carbonate.",
      },
      {
        type: "warning",
        text: "Ricecrete is not waterproof on its own. Exterior surfaces must be protected with a lime render or natural plaster, and foundations must include a stem wall and moisture barrier to prevent wicking. Never use cement render — it traps moisture and will destroy the wall.",
        text_ceb:
          "Ang ricecrete dili waterproof sa iya ra. Ang exterior surfaces kinahanglan protektahan gamit og lime render o natural plaster, ug ang mga pundasyon kinahanglan adunay stem wall ug moisture barrier aron mapugngan ang wicking. Ayaw gyud gamita ang cement render — kini nag-trap sa moisture ug maglaglag sa bungbong.",
      },
      {
        type: "heading",
        level: 2,
        text: "Formwork Basics",
        text_ceb: "Mga Sukaranan sa Formwork",
      },
      {
        type: "paragraph",
        text: "Formwork panels are placed on both sides of the bamboo frame to define the wall cavity. The wet ricecrete mix is packed in by hand in lifts (layers) of 200–300 mm. After each lift sets enough to hold its shape (typically 24 hours), the forms are stripped and moved up to the next lift.",
        text_ceb:
          "Ang formwork panels gibutang sa duha ka kilid sa bamboo frame aron mahubit ang wall cavity. Ang basa nga ricecrete mix gi-pack pinaagi sa kamot sa sunod-sunod nga lifts (layers) nga 200–300 mm. Human sa matag lift mag-set na (kasagaran 24 ka oras), ang forms ginatangtang ug ginabalhin pataas sa sunod nga lift.",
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
          "Panel material: 12 mm plywood ang standard — gaan, magamit og balik 4–6 ka beses",
          "Panel width: kasagaran katumbas sa usa ka lift height (200–300 mm) para sayon og reposisyon",
          "Panel length: itakdo sa wall bay width o gamita ang nag-overlap nga panels para sa mas taas nga mga bungbong",
          "Tie rods: ginalusot agi sa wall cavity aron magpabilin nga parallel ang form faces ubos sa packing pressure",
          "Spacers: nagmintinar sa tie rods sa husto nga wall thickness",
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
          "Lakang 1 — Ibutang ang ubos nga course sa formwork sa slab level. Siguruha nga plumb kini ug ang gap taliwala sa mga panel katumbas sa imong target wall thickness.",
      },
      {
        type: "step",
        text: "Step 2 — Mix ricecrete in small batches. The mix should hold its shape when squeezed in your fist but not feel wet. Crumbly, not soupy.",
        text_ceb:
          "Lakang 2 — Isagol ang ricecrete sa gagmay nga batch. Ang mix kinahanglan moporta sa iyang dagway kung pislon sa imong kumo pero dili mabati nga basa. Lumaslumasaw, dili lapok.",
      },
      {
        type: "step",
        text: "Step 3 — Pack the mix around the bamboo frame members in 100 mm layers, tamping firmly but not aggressively — you want density without crushing the aggregate.",
        text_ceb:
          "Lakang 3 — I-pack ang mix sa palibot sa bamboo frame members sa 100 mm nga layers, tamping og maayo pero dili grabe — gusto nimo og density nga dili madurog ang aggregate.",
      },
      {
        type: "step",
        text: "Step 4 — After 24 hours (or when the lift holds shape), strip the forms and set them for the next lift. Work continuously up the wall.",
        text_ceb:
          "Lakang 4 — Human sa 24 ka oras (o kung ang lift moporta sa dagway), tangtanga ang forms ug ibutang para sa sunod nga lift. Padayon og trabaho pataas sa bungbong.",
      },
      {
        type: "step",
        text: "Step 5 — Leave the completed wall to cure for 4–6 weeks before applying lime render. Do not paint or seal prematurely — the wall must breathe.",
        text_ceb:
          "Lakang 5 — Pasagdi ang nahuman nga bungbong nga magacure sulod sa 4–6 ka semana sa dili pa i-apply ang lime render. Ayaw pinturahi o i-seal og sayo — ang bungbong kinahanglan moginhawa.",
      },
      {
        type: "tip",
        text: "In Philippine tropical humidity, curing is faster than in temperate climates. Check wall hardness at 2 weeks — it may be ready for render sooner.",
        text_ceb:
          "Sa tropical humidity sa Pilipinas, mas paspas ang curing kaysa sa temperate climates. Susiha ang katig-a sa bungbong sa 2 ka semana — basin andam na kini para sa render og mas sayo.",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m3/ricecrete-bamboo-model.webp",
        alt: "Scale model of a bamboo frame wall with ricecrete infill panels, showing the bamboo post-and-beam structure with packed ricecrete between formwork",
        alt_ceb: "Scale model sa bamboo frame wall nga may ricecrete infill panels, nagpakita sa bamboo post-and-beam structure nga may giputos nga ricecrete tali sa formwork",
        caption: "Ricecrete wall cross-section model — bamboo frame with packed rice-husk-lime infill between plywood formwork",
        caption_ceb: "Ricecrete wall cross-section model — bamboo frame nga may giputos nga rice-husk-lime infill tali sa plywood formwork",
      },
    ],
  },
]

const placeholderLessons: Lesson[] = [
  {
    id: "b-lesson-3",
    title: "Ricecrete Mix Design and Testing",
    title_ceb: "Ricecrete Mix Design ug Testing",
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
        items_ceb: [
          "Pangitaa ug i-assess ang kalidad sa tahop sa humay gikan sa lokal nga mga gilingan",
          "Sunda ang standard 4:1:1 mix ratio (tahop:lime:tubig) ug i-adjust para sa mga kondisyon",
          "Buhata ang squeeze test aron masiguro ang husto nga moisture content",
          "I-cast ug testa ang quality control cubes sa 7, 14, ug 28 ka adlaw",
        ],
      },
      {
        type: "youtube",
        videoId: "uKClQPxXWCs",
        title: "Suggested Video: How to Mix Hempcrete — Salem HempKings Tutorial",
        title_ceb: "Gisugyot nga Video: Giunsa Pagsagol ang Hempcrete — Salem HempKings Tutorial",
        caption: "Salem HempKings demonstrates the hempcrete mixing process step by step — the same lime-aggregate technique applies directly to ricecrete using rice husks instead of hemp hurd.",
        caption_ceb: "Gipakita sa Salem HempKings ang proseso sa pagsagol sa hempcrete lakang-lakang — pareho nga lime-aggregate technique ang magamit direkta sa ricecrete gamit ang tahop sa humay imbes hemp hurd.",
      },
      {
        type: "paragraph",
        text: "Getting the mix right is the most critical hands-on skill in ricecrete construction. As the GreenHome Institute hempcrete video demonstrates, the same principles apply: the right aggregate-to-binder ratio, the right water content, and consistent batch-to-batch quality determine whether your wall will be strong, insulating, and durable — or weak and crumbly.",
        text_ceb:
          "Ang pagkuha sa sakto nga mix mao ang labing kritikal nga hands-on skill sa ricecrete construction. Sumala sa gipakita sa GreenHome Institute hempcrete video, pareho ang mga prinsipyo: ang husto nga aggregate-to-binder ratio, ang husto nga water content, ug consistent batch-to-batch quality ang nagdetermina kung ang imong bungbong malig-on, insulating, ug durable — o huyang ug lumaslumasaw.",
      },
      {
        type: "heading",
        level: 2,
        text: "Rice Husk Quality and Sourcing",
        text_ceb: "Kalidad ug Pagkuha sa Tahop sa Humay",
      },
      {
        type: "paragraph",
        text: "Not all rice husks are equal. Fresh husks from a local mill are ideal — they should be dry, clean, and free of grain fragments. Aged husks that have been sitting in the rain will have started to decompose and will produce weaker walls. Avoid husks that have been burned or partially carbonized (rice husk ash is a different product with different uses).",
        text_ceb:
          "Dili tanang tahop sa humay pareho. Ang presko nga tahop gikan sa lokal nga gilingan ang labing maayo — kinahanglan mamala, limpyo, ug walay mga tipik sa bugas. Ang daang tahop nga naglingkod sa ulan magsugod na og kadunot ug magprodyus og mas huyang nga mga bungbong. Likayi ang tahop nga nasunog na o partially carbonized (ang rice husk ash lahi nga produkto nga may lahi nga gamit).",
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
        items_ceb: [
          "Tinubdan: lokal nga mga gilingan sa humay — negosyaha ang bulk pricing, ang tahop sagad libre o barato kaayo",
          "Kapreskohan: gamita ang tahop nga gigaling sulod sa miagi nga 3 ka bulan para sa labing maayo nga resulta",
          "Moisture: ang tahop kinahanglan air-dry, dili basa — tipigi sa silong gikan sa yuta",
          "Gidak-on sa particle: ang natural mill run maayo na; ayaw galinga o salaa",
          "Mga kontaminante: isalikway ang tahop nga nasagol og yuta, balas, o dakong kantidad sa bali nga bugas",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Lime Types",
        text_ceb: "Mga Klase sa Lime",
      },
      {
        type: "paragraph",
        text: "The binder choice matters. Hydrated lime (calcium hydroxide, Ca(OH)₂) is the standard for natural building because it cures by carbonation — absorbing CO₂ from the air — making the wall carbon-negative. Hydraulic lime (NHL) contains silica compounds that allow it to set in the presence of water, giving faster initial strength but at higher cost and carbon footprint.",
        text_ceb:
          "Ang pagpili sa binder importante. Ang hydrated lime (calcium hydroxide, Ca(OH)₂) mao ang standard para sa natural building tungod kay nagacure kini pinaagi sa carbonation — nag-absorb og CO₂ gikan sa hangin — naghimo sa bungbong nga carbon-negative. Ang hydraulic lime (NHL) adunay silica compounds nga nagtugot niini nga mag-set sa presensya sa tubig, naghatag og mas paspas nga inisyal nga kalig-on pero sa mas taas nga gasto ug carbon footprint.",
      },
      {
        type: "list",
        items: [
          "Hydrated lime (Ca(OH)₂): slow cure (4–6 weeks), carbon-negative, cheapest, most breathable",
          "Natural hydraulic lime (NHL 2 or NHL 3.5): faster set (days), still breathable, higher cost",
          "Portland cement: NOT recommended — too rigid, cracks, traps moisture, destroys breathability",
          "Lime-cement blends: sometimes used for speed but reduce vapor permeability — use sparingly if at all",
        ],
        items_ceb: [
          "Hydrated lime (Ca(OH)₂): hinay nga cure (4–6 ka semana), carbon-negative, labing barato, labing breathable",
          "Natural hydraulic lime (NHL 2 o NHL 3.5): mas paspas nga set (mga adlaw), breathable gihapon, mas taas nga gasto",
          "Portland cement: DILI girekomenda — sobra katig-a, maguba, mag-trap sa moisture, maglaglag sa breathability",
          "Lime-cement blends: usahay gigamit para sa tulin pero nagpakunhod sa vapor permeability — gamita og diyutay kung mahimo",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "The Standard Mix Ratio",
        text_ceb: "Ang Standard Mix Ratio",
      },
      {
        type: "paragraph",
        text: "The baseline ricecrete mix is 8 parts rice husks : 1 part hydrated lime : approximately 1.5 parts water (all by volume, measured with buckets). This ratio produces a wall with good insulation, adequate strength for infill, and proper moisture behavior.",
        text_ceb:
          "Ang baseline ricecrete mix mao ang 8 parts tahop sa humay : 1 part hydrated lime : mga 1.5 parts tubig (tanan pinaagi sa volume, gisukod gamit og mga baldi). Kini nga ratio nagaprodyus og bungbong nga maayo og insulation, igo ang kalig-on para sa infill, ug husto ang moisture behavior.",
      },
      {
        type: "paragraph",
        text: "Adjustments depend on your conditions: in very humid environments (like the Philippines), you may reduce water slightly. If you need slightly higher early strength (for faster formwork stripping), you can substitute 10–20% of the lime with NHL, but never more.",
        text_ceb:
          "Ang mga pag-adjust nagdepende sa imong mga kondisyon: sa sobra ka humid nga environment (sama sa Pilipinas), mahimo nimong pakunhuron og gamay ang tubig. Kung kinahanglan nimo og gamay nga mas taas nga early strength (para mas paspas nga formwork stripping), mahimo nimong i-substitute ang 10–20% sa lime og NHL, pero dili gyud labaw.",
      },
      {
        type: "heading",
        level: 2,
        text: "The Squeeze Test",
        text_ceb: "Ang Squeeze Test",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m3/squeeze-test-natural-building.jpg",
        alt: "Hempcrete being mixed by hand, showing the loose bio-aggregate texture and consistency that should be achieved before packing into formwork",
        alt_ceb:
          "Hempcrete nga gisagol pinaagi sa kamot, nagpakita sa loose bio-aggregate texture ug consistency nga kinahanglan makab-ot sa dili pa i-pack ngadto sa formwork",
        caption: "Mixing bio-aggregate by hand — the squeeze test for ricecrete is the same: grab a handful, squeeze firmly, and check that it holds its shape with a dry hand (image: Building Renewable)",
        caption_ceb:
          "Pagsagol og bio-aggregate pinaagi sa kamot — ang squeeze test para sa ricecrete pareho: kuha og usa ka kumkom, pisla og maayo, ug susiha nga moporta sa dagway nga may mala nga kamot (imahe: Building Renewable)",
        size: "sm",
        layout: "float-right",
      },
      {
        type: "paragraph",
        text: "The GreenHome Institute video shows this essential field test: grab a handful of mixed ricecrete and squeeze it firmly in your fist. When you open your hand, the mix should hold its shape as a solid clump — it should not crumble or fall apart. But your hand should not be wet or have a film of water on it. If it crumbles, add a little more water. If your hand is wet, add more aggregate. Do this test on every batch.",
        text_ceb:
          "Ang GreenHome Institute video nagpakita niini nga esensyal nga field test: kuha og usa ka kumkom sa sinagol nga ricecrete ug pisla og maayo sa imong kumo. Pag-abli nimo sa imong kamot, ang mix kinahanglan moporta sa iyang dagway isip solido nga tipak — dili kini kinahanglan mabungkag o mabuak. Pero ang imong kamot dili kinahanglan basa o adunay film sa tubig. Kung mabungkag, dugangan og gamay nga tubig. Kung basa ang imong kamot, dugangan og aggregate. Buhata kini nga test sa matag batch.",
      },
      {
        type: "heading",
        level: 2,
        text: "Test Cubes",
        text_ceb: "Mga Test Cubes",
      },
      {
        type: "paragraph",
        text: "Before building any wall, make test cubes to verify your mix. Pour the mix into 100 mm cube molds (simple plywood boxes), tamp lightly, and cure them alongside your wall. Test at 7, 14, and 28 days by standing on them or applying weight. A proper mix will support a person's weight at 28 days. If cubes crumble at 14 days, adjust your ratio.",
        text_ceb:
          "Sa dili pa magtukod og bisan unsang bungbong, paghimo og test cubes aron masiguro ang imong mix. Ibubo ang mix ngadto sa 100 mm cube molds (simpleng plywood boxes), tamp og diyutay, ug i-cure sila kauban sa imong bungbong. Testa sa 7, 14, ug 28 ka adlaw pinaagi sa pagtindog ibabaw niini o pagbutang og timbang. Ang husto nga mix makadala sa timbang sa tawo sa 28 ka adlaw. Kung ang cubes mabungkag sa 14 ka adlaw, i-adjust ang imong ratio.",
      },
      {
        type: "tip",
        text: "Make at least 6 test cubes per mix design — test 2 at each interval (7, 14, 28 days). Label them clearly with the date and mix ratio. This is your quality record.",
        text_ceb:
          "Paghimo og labing menos 6 ka test cubes matag mix design — testa og 2 sa matag interval (7, 14, 28 ka adlaw). Markahi og klaro sa petsa ug mix ratio. Kini ang imong quality record.",
      },
    ],
  },
  {
    id: "b-lesson-4",
    title: "Curing, Drying, and Finishing Ricecrete",
    title_ceb: "Curing, Pagpauga, ug Pag-Finish sa Ricecrete",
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
        items_ceb: [
          "Sunda ang tibuok curing timeline gikan sa formwork stripping hangtod render-ready",
          "Dumala sa mga kondisyon sa pagpauga aron mapugngan ang surface cracking",
          "I-apply ang lime render sa duha ka coat: scratch coat ug finish coat",
          "Pagpili og angay nga surface finishes para sa klima sa Pilipinas",
        ],
      },
      {
        type: "youtube",
        videoId: "Bw8X40mDgVg",
        startTime: 380,
        title: "Suggested Video: Tadelakt: A How To",
        title_ceb: "Gisugyot nga Video: Tadelakt: Giunsa Kini Buhaton",
        caption: "The Nito Project demonstrates the full tadelakt lime plaster process — the same finishing material used to render ricecrete walls. Shows application technique, burnishing with a stone, and final polish.",
        caption_ceb: "Gipakita sa The Nito Project ang tibuok proseso sa tadelakt lime plaster — pareho nga finishing material ang gigamit sa pag-render sa mga bungbong sa ricecrete. Gipakita ang teknik sa pag-apply, pagpahining gamit og bato, ug katapusang polish.",
      },
      {
        type: "paragraph",
        text: "After casting, the wall enters the most patient phase of the build — curing and drying. As the GreenHome Institute hempcrete video explains, this phase cannot be rushed without compromising the wall's long-term strength and moisture behavior. The science is the same for ricecrete: lime carbonation requires time, air, and CO₂.",
        text_ceb:
          "Human sa pag-cast, ang bungbong misulod sa labing mapailubon nga yugto sa pagtukod — curing ug pagpauga. Sumala sa gipasabot sa GreenHome Institute hempcrete video, kini nga yugto dili pwede pugson kung dili gusto nimo makompromiso ang long-term strength ug moisture behavior sa bungbong. Pareho ang siyensya para sa ricecrete: ang lime carbonation nagkinahanglan og oras, hangin, ug CO₂.",
      },
      {
        type: "heading",
        level: 2,
        text: "Curing Timeline",
        text_ceb: "Curing Timeline",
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
        items_ceb: [
          "0–48 oras: ang formwork nagpabilin, nagprotektar sa bungbong gikan sa pagsamok. Ipabilin nga silong gikan sa direktang adlaw.",
          "48 oras: tangtanga ang formwork og maampingon. Ang bungbong humok pero moporta sa dagway.",
          "48 oras – 2 semana: tugoti og tibuok nga air circulation sa tanang ibabaw. Silungan gikan sa direktang adlaw aron mapugngan nga mas paspas mamala ang ibabaw kaysa sa core. Ayaw taboni og plastik.",
          "2–6 ka semana: ang bungbong natig-a sa hinay-hinay samtang ang lime naga-carbonate (Ca(OH)₂ + CO₂ → CaCO₃). Susiha ang pareho nga pagpauga — ang bugnaw nga mga dapit nagpakita og trapped moisture.",
          "6+ ka semana: kung ang bungbong pareho na ka mala sa pagdapat ug walay bugnaw nga mga dapit, andam na kini para sa lime render.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Drying Science: Inside Out",
        text_ceb: "Siyensya sa Pagpauga: Gikan sa Sulod Padawag",
      },
      {
        type: "paragraph",
        text: "A ricecrete wall dries from the outside surfaces inward. Moisture from the core migrates outward through the vapor-permeable matrix and evaporates from the surfaces. This is why you must never seal, paint, or render the wall before it is fully dry — you would trap moisture inside, stopping carbonation and creating conditions for mold.",
        text_ceb:
          "Ang ricecrete wall nagamala gikan sa mga ibabaw padulong sa sulod. Ang moisture gikan sa core nagalalin paawag agi sa vapor-permeable matrix ug mogawas gikan sa mga ibabaw. Mao kini ang rason nga dili gyud nimo i-seal, pinturahan, o renderon ang bungbong sa dili pa hingpit nga mamala — mag-trap ka og moisture sa sulod, magpahunong sa carbonation ug magbuhat og kondisyon para sa amag.",
      },
      {
        type: "paragraph",
        text: "In the Philippines' tropical climate, drying is faster than in temperate regions (the video shows 6–12 weeks for UK hempcrete). Expect 4–6 weeks in warm, humid conditions with good air circulation. Use a simple touch test: press your palm flat against the wall surface for 10 seconds. If your hand comes away cool or damp, the wall is not ready.",
        text_ceb:
          "Sa tropical climate sa Pilipinas, mas paspas ang pagpauga kaysa sa temperate regions (ang video nagpakita og 6–12 ka semana para sa UK hempcrete). Expect og 4–6 ka semana sa init, humid nga mga kondisyon nga may maayo nga air circulation. Gamita ang simpleng touch test: ipatong ang imong palad sa ibabaw sa bungbong sulod sa 10 ka segundo. Kung ang imong kamot mogawas nga bugnaw o basa, ang bungbong wala pa andam.",
      },
      {
        type: "heading",
        level: 2,
        text: "Moisture Management During Curing",
        text_ceb: "Pagdumala sa Moisture Panahon sa Curing",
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
        items_ceb: [
          "Protektahi gikan sa ulan — gamit og temporaryong roof sheeting o tarps, pero tugoti ang air circulation sa ilalom",
          "Likayi ang direktang adlaw sa bag-o lang gi-strip nga mga bungbong — ang paspas nga pagpauga sa ibabaw maoy hinungdan sa pagkabali ug pagkabuak",
          "Siguruha ang cross-ventilation sa bilding panahon sa curing — ablihon ang bintana ug pultahan nga mga bucks",
          "Sa sobra ka humid nga mga kondisyon, ang gamay nga fan makatabang sa air circulation pero ayaw itudlo direkta sa bungbong",
          "Monitorha gamit og barato nga moisture meter kung naa: target <5% moisture content sa dili pa irender",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Lime Render Application",
        text_ceb: "Pag-Apply og Lime Render",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m3/lime-render-three-coat.jpg",
        alt: "Illustration of the three-coat lime render system showing scratch coat and finish coat layers applied to a wall",
        alt_ceb: "Ilustrasyon sa three-coat lime render system nga nagpakita sa scratch coat ug finish coat nga mga layer nga gi-apply sa bungbong",
        caption: "Lime render application — scratch coat provides a keyed surface for the finish coat to bond to",
        caption_ceb: "Pag-apply sa lime render — ang scratch coat naghatag og keyed surface aron magunitan sa finish coat",
        size: "sm",
        layout: "float-right",
      },
      {
        type: "paragraph",
        text: "The video emphasizes that lime render is the only appropriate finish for hempcrete — and the same applies to ricecrete. Lime render (lime putty + sand + water) is vapor-open, bonds chemically with the lime in the wall, and is self-healing — tiny cracks close as exposed lime re-carbonates. Apply in two coats:",
        text_ceb:
          "Ang video nag-emphasize nga ang lime render mao ra ang angay nga finish para sa hempcrete — ug pareho kini para sa ricecrete. Ang lime render (lime putty + balas + tubig) vapor-open, nagbugkos sa chemical nga paagi sa lime sa bungbong, ug self-healing — ang gagmay nga mga crack nagsirado samtang ang exposed lime nag-re-carbonate. I-apply sa duha ka coat:",
      },
      {
        type: "step",
        text: "Scratch coat: a thin (5–8 mm) base coat of lime/sand at 1:3 ratio. Dampen the wall surface first. Key the scratch coat with a notched trowel or comb for the finish coat to grip.",
        text_ceb:
          "Scratch coat: nipis (5–8 mm) nga base coat sa lime/balas sa 1:3 ratio. Basaha og gamay ang ibabaw sa bungbong una. Markahi ang scratch coat gamit og notched trowel o sudlay aron magunitan sa finish coat.",
      },
      {
        type: "step",
        text: "Finish coat: a 5–8 mm top coat applied to the cured scratch coat (wait at least 3 days). Smooth with a sponge float for a natural texture, or trowel for a polished look.",
        text_ceb:
          "Finish coat: 5–8 mm nga top coat gi-apply sa nacure na nga scratch coat (hulata og labing menos 3 ka adlaw). Hamisa gamit og sponge float para sa natural texture, o trowel para sa polished look.",
      },
      {
        type: "step",
        text: "Cure the render: mist lightly with water for 3 days to prevent surface cracking. Lime render cures by carbonation, just like the wall itself.",
        text_ceb:
          "I-cure ang render: wisik-wisiki og gamay nga tubig sulod sa 3 ka adlaw aron mapugngan ang surface cracking. Ang lime render nagacure pinaagi sa carbonation, sama sa bungbong mismo.",
      },
      {
        type: "heading",
        level: 2,
        text: "What NOT to Use",
        text_ceb: "Unsa ang DILI Angay Gamiton",
      },
      {
        type: "warning",
        text: "Never apply cement render, acrylic paint, vinyl wallpaper, or any impermeable coating to ricecrete. These trap moisture inside the wall, preventing carbonation and causing mold, structural degradation, and eventually wall failure. The wall must breathe — this is non-negotiable.",
        text_ceb:
          "Ayaw gyud i-apply ang cement render, acrylic paint, vinyl wallpaper, o bisan unsang impermeable coating sa ricecrete. Kini nag-trap sa moisture sa sulod sa bungbong, nagpugong sa carbonation ug nagpahinungdan og amag, structural degradation, ug sa katapusan pagkapukan sa bungbong. Ang bungbong kinahanglan moginhawa — kini dili negotiable.",
      },
      {
        type: "heading",
        level: 2,
        text: "Post-Render Options",
        text_ceb: "Mga Opsyon Human sa Render",
      },
      {
        type: "list",
        items: [
          "Lime wash: a thin lime-water paint that adds weather protection while remaining fully breathable — the traditional finish",
          "Silicate mineral paint: a modern, breathable option with color variety",
          "Natural earth pigments: mix into the lime render or wash for integral color",
          "Leave it natural: lime render weathers attractively and can be left uncoated in sheltered areas",
        ],
        items_ceb: [
          "Lime wash: nipis nga lime-water paint nga nagdugang og weather protection samtang nagpabilin nga hingpit nga breathable — ang tradisyonal nga finish",
          "Silicate mineral paint: usa ka moderno, breathable nga opsyon nga may lainlain nga kolor",
          "Natural earth pigments: isagol sa lime render o wash para sa integral color",
          "Pasagdi nga natural: ang lime render moasenso og nindot sa panahon ug mahimong pasagdan nga walay coating sa mga silong nga dapit",
        ],
      },
    ],
  },
  {
    id: "b-lesson-5",
    title: "Ricecrete Performance and Testing",
    title_ceb: "Performance ug Testing sa Ricecrete",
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
        items_ceb: [
          "I-evaluate ang ricecrete thermal insulation itandi sa concrete block",
          "Sabta ang moisture buffering ug ang mga benepisyo niini sa tropical climates",
          "I-assess ang fire resistance, acoustic performance, ug structural capacity",
          "Itandi ang ricecrete sa CHB sa gasto, comfort, ug sustainability metrics",
        ],
      },
      {
        type: "youtube",
        videoId: "aPzxkJ3fiU0",
        title: "Suggested Video: Hempcrete Fire Resistance Test",
        title_ceb: "Gisugyot nga Video: Test sa Fire Resistance sa Hempcrete",
        caption: "Watch a hempcrete wall put to the flame — see how it holds up",
        caption_ceb: "Tan-awa ang hempcrete wall nga gisulayan sa kalayo — tan-awa kung unsa ka lig-on",
      },
      {
        type: "paragraph",
        text: "Understanding how ricecrete performs in real buildings helps you build with confidence and explain the benefits to clients. The GreenHome Institute video covers key performance metrics for hempcrete — thermal, moisture, fire, and acoustic — all of which transfer directly to ricecrete.",
        text_ceb:
          "Ang pagsabot kung giunsa ang ricecrete naglihok sa tinuod nga mga bilding makatabang nimo magtukod nga may pagsalig ug ipasabot ang mga benepisyo sa mga kliyente. Ang GreenHome Institute video nagsakop sa mga yawe nga performance metrics para sa hempcrete — thermal, moisture, fire, ug acoustic — tanan niini direkta nga ma-transfer sa ricecrete.",
      },
      {
        type: "heading",
        level: 2,
        text: "Thermal Performance",
        text_ceb: "Thermal Performance",
      },
      {
        type: "paragraph",
        text: "Ricecrete provides excellent thermal insulation. A 250 mm wall has an R-value of approximately R-10 to R-12 (imperial), compared to R-1 for equivalent concrete block. But the real advantage is thermal mass combined with insulation: ricecrete absorbs heat during the day and releases it at night, naturally moderating indoor temperatures. In the Philippines, this means noticeably cooler interiors during the day without air conditioning.",
        text_ceb:
          "Ang ricecrete naghatag og maayo kaayo nga thermal insulation. Ang 250 mm nga bungbong adunay R-value nga mga R-10 hangtod R-12 (imperial), itandi sa R-1 para sa katumbas nga concrete block. Pero ang tinuod nga bentaha mao ang thermal mass nga gisagol sa insulation: ang ricecrete nag-absorb sa kainit panahon sa adlaw ug nagbuhi niini panahon sa gabii, natural nga nagmoderate sa indoor temperatures. Sa Pilipinas, kini nagpasabot og klaro nga mas bugnaw nga interior panahon sa adlaw nga walay air conditioning.",
      },
      {
        type: "heading",
        level: 2,
        text: "Moisture and Humidity Regulation",
        text_ceb: "Regulasyon sa Moisture ug Humidity",
      },
      {
        type: "paragraph",
        text: "The video explains that hempcrete walls act as a 'humidity buffer' — they absorb excess moisture from indoor air when humidity is high and release it when humidity drops. Ricecrete behaves identically. In the Philippines' high-humidity climate, this is a major comfort and health advantage over sealed concrete buildings where mold thrives because moisture has nowhere to go.",
        text_ceb:
          "Ang video nagpasabot nga ang hempcrete walls naglihok isip 'humidity buffer' — nag-absorb og sobra nga moisture gikan sa indoor air kung taas ang humidity ug nagbuhi niini kung muubos ang humidity. Ang ricecrete naglihok sa pareho gyud. Sa taas nga humidity climate sa Pilipinas, kini dakong bentaha sa comfort ug kahimsog batok sa sealed concrete buildings diin ang amag nagtubo tungod kay ang moisture walay agianan.",
      },
      {
        type: "heading",
        level: 2,
        text: "Fire Resistance",
        text_ceb: "Fire Resistance",
      },
      {
        type: "paragraph",
        text: "Ricecrete is highly fire-resistant. The lime binder is non-combustible (it's essentially rock), and it encases the organic rice husks in a mineral matrix. Under direct flame, the surface chars but the wall does not sustain combustion — remove the flame and it stops burning. Lime-rendered ricecrete walls have passed fire resistance tests comparable to masonry walls.",
        text_ceb:
          "Ang ricecrete taas kaayo og fire resistance. Ang lime binder dili masunog (bato na kini sa esensya), ug nagputos kini sa organic nga tahop sa humay sa mineral matrix. Sa direkta nga kalayo, ang ibabaw magcharring pero ang bungbong dili magpadayon og pagkasunog — tangtanga ang kalayo ug mohunong kini. Ang lime-rendered ricecrete walls nakapasar sa fire resistance tests nga katumbas sa masonry walls.",
      },
      {
        type: "heading",
        level: 2,
        text: "Acoustic Insulation",
        text_ceb: "Acoustic Insulation",
      },
      {
        type: "paragraph",
        text: "The porous, fibrous structure of ricecrete provides excellent sound dampening. A 250 mm ricecrete wall significantly outperforms hollow concrete block for sound transmission loss (STC/Rw ratings). This makes it well-suited for residential buildings in noisy environments — a common situation in Philippine neighborhoods.",
        text_ceb:
          "Ang porous, fibrous structure sa ricecrete naghatag og maayo kaayo nga sound dampening. Ang 250 mm ricecrete wall mas maayo kaayo kaysa hollow concrete block para sa sound transmission loss (STC/Rw ratings). Kini naghimo niini nga angay para sa residential buildings sa noisy environments — usa ka komon nga sitwasyon sa mga komunidad sa Pilipinas.",
      },
      {
        type: "heading",
        level: 2,
        text: "Pest and Mold Resistance",
        text_ceb: "Resistensya sa Peste ug Amag",
      },
      {
        type: "paragraph",
        text: "The high pH of the lime binder (~12 during curing) creates an alkaline environment hostile to mold, fungi, and insects. Termites — a constant threat in the Philippines — cannot digest the lime-bound aggregate. The silica content of rice husks adds an additional deterrent. Unlike timber-framed walls with synthetic insulation, there is no cavity for pests to nest in.",
        text_ceb:
          "Ang taas nga pH sa lime binder (~12 panahon sa curing) nagbuhat og alkaline environment nga kontra sa amag, fungus, ug mga insekto. Ang mga anay — usa ka kanunay nga hulga sa Pilipinas — dili makatulon sa lime-bound aggregate. Ang sulod sa silica sa tahop sa humay nagdugang og dugang nga deterrent. Dili sama sa timber-framed walls nga may synthetic insulation, walay cavity para sa mga peste nga magpugad.",
      },
      {
        type: "heading",
        level: 2,
        text: "Long-Term Durability",
        text_ceb: "Long-Term Durability",
      },
      {
        type: "paragraph",
        text: "Lime-based walls get stronger with age — carbonation continues for years, slowly converting remaining Ca(OH)₂ to CaCO₃ (limestone). Well-maintained hempcrete and limecrete buildings in Europe are expected to last 100+ years. Ricecrete, with proper foundation, render, and roof protection, should achieve similar longevity.",
        text_ceb:
          "Ang lime-based walls nalig-on uban sa edad — ang carbonation nagpadayon sulod sa mga tuig, hinay-hinay nga nag-convert sa nahabilin nga Ca(OH)₂ ngadto sa CaCO₃ (limestone). Ang maayo og pagmintinar nga hempcrete ug limecrete buildings sa Europe gilauman nga molungtad og 100+ ka tuig. Ang ricecrete, uban ang husto nga pundasyon, render, ug proteksyon sa atop, kinahanglan makab-ot og susama nga kadugayon.",
      },
      {
        type: "tip",
        text: "The three enemies of ricecrete longevity are: rising damp (prevent with a good stem wall and DPC), trapped moisture (use only lime render, never cement or acrylic coatings), and exposure (maintain the lime render and ensure a good roof overhang).",
        text_ceb:
          "Ang tulo ka kaaway sa ricecrete longevity mao ang: rising damp (pugngi gamit og maayo nga stem wall ug DPC), trapped moisture (gamita lang lime render, ayaw gyud cement o acrylic coatings), ug exposure (minteniha ang lime render ug siguruha og maayo nga roof overhang).",
      },
    ],
  },
  {
    id: "b-lesson-6",
    title: "Module Project: Plan a Ricecrete Wall",
    title_ceb: "Proyekto sa Module: Pagplano og Ricecrete Wall",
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
        items_ceb: [
          "Kwentaha ang ricecrete volume ug kantidad sa materyales para sa usa ka wall bay",
          "Paghimo og material shopping list nga may lokal nga sourcing plan",
          "Paghimo og adlaw-adlaw nga casting ug curing schedule",
          "Pag-andam og quality checklist para sa on-site wall construction",
        ],
      },
      {
        type: "paragraph",
        text: "In this project you will plan a complete ricecrete wall build for a single wall bay — roughly 3 m long × 2.7 m high × 250 mm thick. By the end, you will have a material shopping list, a supplier plan, a day-by-day casting schedule, and a quality checklist you can take straight to the job site. This is the kind of preparation that separates a smooth build from a chaotic one.",
        text_ceb:
          "Niini nga proyekto magplano ka og kompleto nga ricecrete wall build para sa usa ka wall bay — mga 3 m ang gitas-on × 2.7 m ang gihabogon × 250 mm ang gibag-on. Sa katapusan, aduna kay material shopping list, supplier plan, adlaw-adlaw nga casting schedule, ug quality checklist nga mahimo nimong dad-on diretso sa job site. Kini ang klase sa preparasyon nga nagbulag sa hapsay nga pagtukod gikan sa usa ka kagubot.",
      },
      {
        type: "image",
        src: "/images/lessons/building/b-m3/hempcrete-wall-section.webp",
        alt: "Hempcrete wall section showing wall bay construction with bio-aggregate infill between structural framing members",
        alt_ceb: "Hempcrete wall section nga nagpakita sa wall bay construction nga may bio-aggregate infill taliwala sa structural framing members",
        caption: "Bio-aggregate wall construction — a ricecrete wall bay follows the same principles, with rice husk aggregate cast between bamboo framing",
        caption_ceb: "Bio-aggregate wall construction — ang ricecrete wall bay nagsunod sa parehas nga prinsipyo, nga may rice husk aggregate nga gi-cast taliwala sa bamboo framing",
        size: "sm",
        layout: "float-right",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 1: Define Your Wall",
        text_ceb: "Lakang 1: Ihubit ang Imong Bungbong",
      },
      {
        type: "paragraph",
        text: "Start with the dimensions of one wall bay between two bamboo posts. For this project, assume a bay width of 3 m, a floor-to-beam height of 2.7 m, and a wall thickness of 250 mm. Subtract any door or window openings — for simplicity, assume one window opening of 1.0 m × 1.0 m.",
        text_ceb:
          "Sugdi sa mga dimensyon sa usa ka wall bay taliwala sa duha ka kawayan posts. Para niini nga proyekto, hunahunaa og bay width nga 3 m, floor-to-beam height nga 2.7 m, ug wall thickness nga 250 mm. Ibawas ang bisan unsang pultahan o bintana nga abot — para sa kasimple, hunahunaa og usa ka bintana nga abot nga 1.0 m × 1.0 m.",
      },
      {
        type: "list",
        items: [
          "Gross wall volume: 3.0 m × 2.7 m × 0.25 m = 2.025 m³",
          "Subtract window opening: 1.0 m × 1.0 m × 0.25 m = 0.25 m³",
          "Subtract bamboo frame members (estimated): ~0.05 m³",
          "Net ricecrete volume required: approximately 1.73 m³",
        ],
        items_ceb: [
          "Gross wall volume: 3.0 m × 2.7 m × 0.25 m = 2.025 m³",
          "Ibawas ang bintana nga abot: 1.0 m × 1.0 m × 0.25 m = 0.25 m³",
          "Ibawas ang bamboo frame members (gibanabana): ~0.05 m³",
          "Net ricecrete volume nga kinahanglan: mga 1.73 m³",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 2: Calculate Material Quantities",
        text_ceb: "Lakang 2: Kwentaha ang Kantidad sa Materyales",
      },
      {
        type: "paragraph",
        text: "Using the standard mix ratio of 8 parts rice husks : 1 part hydrated lime : 1.5 parts water (by volume), calculate quantities for 1.73 m³ of finished wall. Add 10% wastage allowance.",
        text_ceb:
          "Gamit ang standard mix ratio nga 8 parts tahop sa humay : 1 part hydrated lime : 1.5 parts tubig (pinaagi sa volume), kwentaha ang mga kantidad para sa 1.73 m³ sa nahuman nga bungbong. Idugang og 10% wastage allowance.",
      },
      {
        type: "list",
        items: [
          "Rice husks: approximately 38 bags (50-liter sacks) — ~1,900 liters total",
          "Hydrated lime: approximately 5 bags (25 kg bags) — ~240 liters total",
          "Water: approximately 360 liters (adjust on site with the squeeze test)",
          "Wastage allowance (10%): add 4 extra bags husks, 1 extra bag lime",
        ],
        items_ceb: [
          "Tahop sa humay: mga 38 ka sako (50-litrong mga sako) — ~1,900 litros total",
          "Hydrated lime: mga 5 ka sako (25 kg nga mga sako) — ~240 litros total",
          "Tubig: mga 360 litros (i-adjust sa site gamit ang squeeze test)",
          "Wastage allowance (10%): idugang og 4 ka extra sako sa tahop, 1 extra sako sa lime",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 3: Source Your Materials",
        text_ceb: "Lakang 3: Pangitaa ang Imong mga Materyales",
      },
      {
        type: "paragraph",
        text: "Identify at least two suppliers for each key material in your area. For rice husks, visit local rice mills directly — husks are often free or very cheap (₱5–₱20 per sack). For hydrated lime, check hardware stores and construction supply shops. Record supplier names, contact info, prices, and delivery options.",
        text_ceb:
          "Ilhi og labing menos duha ka suppliers para sa matag yawe nga materyales sa imong lugar. Para sa tahop sa humay, bisitaha ang lokal nga mga gilingan sa humay diretso — ang tahop sagad libre o barato kaayo (₱5–₱20 matag sako). Para sa hydrated lime, susiha ang mga hardware stores ug construction supply shops. Irekord ang mga ngalan sa supplier, contact info, presyo, ug mga opsyon sa delivery.",
      },
      {
        type: "tip",
        text: "Call rice mills during milling season (harvest months) when husks are most abundant. Arrange storage early — you need a dry, covered area to keep husks off the ground and out of the rain.",
        text_ceb:
          "Tawagi ang mga gilingan sa humay panahon sa milling season (mga bulan sa ting-ani) kung ang tahop labing abundante. I-arrange ang pagtipig og sayo — kinahanglan nimo og mala, silong nga lugar aron mabutang ang tahop gikan sa yuta ug gikan sa ulan.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 4: Plan Your Formwork",
        text_ceb: "Lakang 4: Planoha ang Imong Formwork",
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
        items_ceb: [
          "Kadaghanon sa formwork panels nga kinahanglan: 4 ka panels (2 matag kilid, matag usa 1.5 m ang gilapdon × 300 mm lift height)",
          "Panel material: 12 mm marine plywood nga may 50×50 mm timber stiffeners",
          "Tie rods: 6 mm threaded rod, spaced sa 600 mm centres — 5 matag panel pair",
          "Release agent: lana sa pagluto o commercial form release — i-apply sa dili pa ang matag bubo",
          "Reuse plan: ang panels mahimong tangtangon ug i-reset para sa matag lift — expect og 9 ka lifts total para sa 2.7 m wall height",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Step 5: Create a Casting Schedule",
        text_ceb: "Lakang 5: Paghimo og Casting Schedule",
      },
      {
        type: "step",
        text: "Day 1 AM: Set formwork for Lift 1 (ground level to 300 mm). Mix 3–4 batches of ricecrete. Pack and tamp firmly in 100 mm layers.",
        text_ceb:
          "Adlaw 1 Buntag: Ibutang ang formwork para sa Lift 1 (ground level hangtod 300 mm). Isagol og 3–4 ka batch sa ricecrete. I-pack ug tamp og maayo sa 100 mm nga layers.",
      },
      {
        type: "step",
        text: "Day 1 PM: Strip Lift 1 formwork (if mix holds shape). Reset formwork for Lift 2 (300–600 mm). Mix and pack Lift 2.",
        text_ceb:
          "Adlaw 1 Hapon: Tangtanga ang Lift 1 formwork (kung moporta ang mix sa dagway). I-reset ang formwork para sa Lift 2 (300–600 mm). Isagol ug i-pack ang Lift 2.",
      },
      {
        type: "step",
        text: "Days 2–5: Continue at 2 lifts per day. By end of Day 5, you should reach approximately 2.7 m (9 lifts).",
        text_ceb:
          "Adlaw 2–5: Padayon sa 2 lifts matag adlaw. Sa katapusan sa Adlaw 5, kinahanglan makaabot ka sa mga 2.7 m (9 ka lifts).",
      },
      {
        type: "step",
        text: "Days 6–42: Curing period. Protect from rain and direct sun. Allow full air circulation. Do not render or paint.",
        text_ceb:
          "Adlaw 6–42: Panahon sa curing. Protektahi gikan sa ulan ug direktang adlaw. Tugoti ang tibuok nga air circulation. Ayaw irender o ipintura.",
      },
      {
        type: "step",
        text: "Week 7: Apply two-coat lime render once wall is uniformly dry.",
        text_ceb:
          "Semana 7: I-apply ang duha ka coat nga lime render kung ang bungbong pareho na ka mala.",
      },
      {
        type: "heading",
        level: 2,
        text: "Step 6: Quality Checkpoint Checklist",
        text_ceb: "Lakang 6: Quality Checkpoint Checklist",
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
        items_ceb: [
          "☐ Squeeze test napasa sa matag batch sa dili pa ibutang",
          "☐ Matag lift gi-tamp og pareho — walay mga lungag nga makita human matangtang",
          "☐ Plumb sa bungbong gisusi gamit og spirit level human sa matag ikaduhang lift",
          "☐ Window buck/frame lebel ug eskwala sa dili pa i-cast sa palibot niini",
          "☐ Walay ulan nga naigo sa uncured lifts — tarps anaa sa posisyon",
          "☐ Moisture meter nagbasa og <5% sa dili pa irender (o palm test nagpakita og walay bugnaw nga dapit)",
          "☐ Lime render gi-apply sa duha ka coat nga may scratch coat nga gi-key",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Your Deliverables",
        text_ceb: "Ang Imong mga Deliverables",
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
        items_ceb: [
          "Nahuman nga material quantity table nga may mga ngalan sa supplier ug gasto",
          "Formwork panel inventory ug reuse schedule",
          "Adlaw-adlaw nga casting schedule para sa tibuok wall height",
          "Quality checkpoint checklist (gi-print para sa paggamit sa site)",
          "Gibanabana nga total cost sa Philippine pesos (materyales lang)",
        ],
      },
      {
        type: "tip",
        text: "Keep this plan as a template — you can scale it to any wall bay by adjusting dimensions in Step 1 and recalculating. A well-prepared wall plan saves hours of confusion on site.",
        text_ceb:
          "Tipigi kini nga plano isip template — mahimo nimo i-scale sa bisan unsang wall bay pinaagi sa pag-adjust sa mga dimensyon sa Lakang 1 ug pagkwenta pag-usab. Ang maayo nga pagplano sa bungbong makatipig og mga oras sa kalibog sa site.",
      },
    ],
  },
]

export const buildingModule3Lessons: Lesson[] = [
  ...existingLessons,
  ...placeholderLessons,
]
