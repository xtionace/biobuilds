import type { Lesson } from "@/types/course"

export const module4Lessons: Lesson[] = [
  {
    id: "lesson-1",
    title: "Getting Started with Blender",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Download and install Blender 4.x from blender.org",
          "Navigate the Blender interface: 3D Viewport, Properties, and Outliner",
          "Understand key differences between Blender and SketchUp workflows",
          "Learn essential keyboard shortcuts for architectural modeling",
        ],
      },
      {
        type: "paragraph",
        text: "Blender is a free, professional-grade 3D application used in film, game development, and architectural visualization. It has a steeper learning curve than SketchUp, but its rendering capabilities are far beyond what SketchUp can do. Watch this beginner orientation from the official Blender Foundation before reading on.",
      },
      {
        type: "youtube",
        videoId: "nIoXOplUvAw",
        title: "Blender Beginner Tutorial — Interface and Navigation",
        caption: "Official Blender Foundation beginner orientation. Search 'Blender Fundamentals' on the Blender YouTube channel for their official beginner series.",
      },
      {
        type: "heading",
        level: 2,
        text: "Blender vs. SketchUp: Key Differences",
      },
      {
        type: "list",
        items: [
          "SketchUp is push-pull geometry; Blender uses mesh editing with vertices, edges, and faces",
          "Blender's navigation: middle mouse button to orbit, Shift+Middle to pan, scroll to zoom",
          "Blender uses 'collections' to organize objects (similar to SketchUp Layers/Tags)",
          "Everything in Blender is a 'mesh' — even bamboo poles are cylinders made of polygon faces",
          "Blender's Material system uses node-based shaders — more complex but far more realistic",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Interface Orientation",
      },
      {
        type: "paragraph",
        text: "Blender's default layout shows the 3D Viewport in the center, Properties panel on the right, Outliner (scene tree) top-right, and Timeline at the bottom. For architectural rendering, you'll primarily use the 3D Viewport, Properties (Materials, Render, Object tabs), and the Shader Editor.",
      },
      {
        type: "tip",
        text: "Blender's shortcut keys are essential. The most critical for architectural work: G (Grab/Move), R (Rotate), S (Scale), Tab (toggle Edit Mode), Numpad 5 (toggle orthographic), Numpad 1/3/7 (Front/Right/Top views).",
      },
      {
        type: "warning",
        text: "Download Blender from blender.org — it is 100% free and open source. Do not pay for or download from any other source. The current version is Blender 4.x.",
      },
    ],
  },
  {
    id: "lesson-2",
    title: "Importing Your SketchUp Model",
    duration: "12 min",
    content: [
      {
        type: "overview",
        items: [
          "Export your SketchUp model as .dae (Collada) or .obj format",
          "Import cleanly into Blender with correct scale and orientation",
          "Reorganize imported objects into Blender Collections",
          "Fix common import issues: scale, normals, and duplicated materials",
        ],
      },
      {
        type: "paragraph",
        text: "The bridge between SketchUp and Blender is a file format export. The most reliable route is SketchUp → .dae (Collada) or .obj format → Blender. Watch this tutorial showing the full import workflow before attempting it yourself.",
      },
      {
        type: "youtube",
        videoId: "JKCi8HJKsig",
        title: "Importing SketchUp Models into Blender — Full Workflow",
        caption: "How to export from SketchUp and import into Blender. Search 'import SketchUp into Blender' on YouTube for current workflow tutorials.",
      },
      {
        type: "heading",
        level: 2,
        text: "Export From SketchUp",
      },
      {
        type: "step",
        text: "Step 1 — In SketchUp, clean up your model: delete any stray geometry, make sure all elements are in Components or Groups, and purge unused items (Window → Model Info → Statistics → Purge Unused).",
      },
      {
        type: "step",
        text: "Step 2 — File → Export → 3D Model. Choose format: .dae (Collada) for best material transfer, or .obj for clean geometry. Name it clearly: 'Pavilion_for_Blender.dae'.",
      },
      {
        type: "step",
        text: "Step 3 — In SketchUp Free (web), use File → Download → as .dae or .obj to get the file.",
      },
      {
        type: "heading",
        level: 2,
        text: "Import Into Blender",
      },
      {
        type: "step",
        text: "Step 4 — In Blender, File → Import → Collada (.dae) or Wavefront (.obj). Navigate to your exported file and import.",
      },
      {
        type: "step",
        text: "Step 5 — After import, select all (A key) and check the scale. SketchUp exports in meters — Blender should also be in meters. If the model appears tiny, select all and Scale by 100.",
      },
      {
        type: "step",
        text: "Step 6 — Open the Outliner (top-right). Rename imported collections to match your model structure: 'Bamboo Frame', 'Roof', 'Foundation'. Hide/show collections using the eye icon.",
      },
      {
        type: "tip",
        text: "Blender's 'N panel' (press N in viewport) shows object coordinates. Use this to verify your model is at the world origin (0,0,0) and oriented correctly before starting materials.",
      },
    ],
  },
  {
    id: "lesson-3",
    title: "Materials: Bamboo and Ricecrete Textures",
    duration: "18 min",
    content: [
      {
        type: "overview",
        items: [
          "Create PBR (Physically Based Rendering) materials for bamboo and ricecrete",
          "Use Blender's Shader Editor to build realistic wood and lime textures",
          "Apply texture maps: albedo, roughness, normal, and displacement",
          "Download and use free textures from polyhaven.com and ambientCG",
        ],
      },
      {
        type: "paragraph",
        text: "Realistic materials are what transform a SketchUp stick model into a convincing architectural visualization. This lesson covers creating PBR (Physically Based Rendering) materials for bamboo poles and ricecrete walls. Watch this Blender materials fundamentals tutorial first.",
      },
      {
        type: "youtube",
        videoId: "fsLO1F5x7yM",
        title: "Blender Materials and Textures — Beginner Introduction",
        caption: "Blender material nodes and texture setup for beginners. Search 'Blender materials beginner tutorial' on Blender Guru or CG Cookie YouTube channels.",
      },
      {
        type: "heading",
        level: 2,
        text: "Bamboo Material",
      },
      {
        type: "paragraph",
        text: "Bamboo has a distinctive appearance: warm yellow-green to golden tan color, subtle longitudinal grain lines, and a slight sheen. In Blender's Shader Editor, you'll build this from a Principled BSDF shader with a wood texture.",
      },
      {
        type: "list",
        items: [
          "Base Color: warm yellow-tan (use a bamboo texture image from polyhaven.com — free PBR textures)",
          "Roughness: 0.6–0.7 (bamboo is not glossy)",
          "Subsurface: 0.05 (gives a slight translucency on thin poles)",
          "Normal Map: connect a wood grain normal map for surface detail",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Ricecrete Wall Material",
      },
      {
        type: "paragraph",
        text: "Ricecrete walls are finished with a lime render — a slightly rough, pale cream surface with subtle texture. Similar to a white plaster or limewash wall.",
      },
      {
        type: "list",
        items: [
          "Base Color: off-white / cream (RGB ~230, 220, 205)",
          "Roughness: 0.8–0.9 (lime plaster is matte and irregular)",
          "Normal Map: a plaster or stucco normal map adds micro-surface detail",
          "No specular (set Specular to 0) — lime render has essentially no reflectivity",
        ],
      },
      {
        type: "tip",
        text: "Free PBR textures: polyhaven.com has bamboo and plaster textures available for free download in any resolution. Download the 2K version to keep render times manageable.",
      },
    ],
  },
  {
    id: "lesson-4",
    title: "Lighting for Natural Building",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Set up HDRI environment lighting for tropical outdoor scenes",
          "Add and position Sun and Area lights for realistic shadows",
          "Configure Ambient Occlusion for subtle contact shadows",
          "Light interior spaces with natural-feeling window light",
        ],
      },
      {
        type: "paragraph",
        text: "Lighting is responsible for 50% of the realism in any architectural render. For bamboo and ricecrete buildings in the Philippines, you want bright tropical sun, warm shadows, and natural sky light. Watch this tutorial on Blender HDRI and sun lighting before setting up your scene.",
      },
      {
        type: "youtube",
        videoId: "7HeBUYWAUhs",
        title: "Blender HDRI Lighting for Architectural Visualization",
        caption: "Setting up outdoor HDRI lighting in Blender for architectural renders. Search 'Blender HDRI outdoor lighting architecture' on YouTube.",
      },
      {
        type: "heading",
        level: 2,
        text: "HDRI Lighting Setup",
      },
      {
        type: "step",
        text: "Step 1 — In the Properties panel → World tab, set the Surface to Environment Texture. Click Open and load an HDRI file. Download a free tropical/daytime HDRI from polyhaven.com.",
      },
      {
        type: "step",
        text: "Step 2 — Rotate the HDRI to position the sun correctly — match the shadow direction you want in your final render.",
      },
      {
        type: "step",
        text: "Step 3 — Add a Sun lamp (Shift+A → Light → Sun). Set Strength to 3–5 for bright tropical sun. Rotate to match the HDRI sun direction.",
      },
      {
        type: "step",
        text: "Step 4 — In Render Properties, enable Ambient Occlusion. This adds subtle shadow darkening at joints and corners, significantly increasing realism for free.",
      },
      {
        type: "tip",
        text: "For interior shots of bamboo-ricecrete rooms, add an Area light outside each window pointing inward. Set to warm yellow (simulating tropical sun) at moderate strength. This fills the interior with natural-feeling light.",
      },
    ],
  },
  {
    id: "lesson-5",
    title: "Camera Setup and Composition",
    duration: "10 min",
    content: [
      {
        type: "overview",
        items: [
          "Set camera focal length and sensor size for architectural shots",
          "Apply the rule of thirds and golden ratio for strong compositions",
          "Position cameras for exterior hero shots and interior views",
          "Save multiple camera angles as Blender scenes",
        ],
      },
      {
        type: "paragraph",
        text: "The camera angle determines how your building is perceived. Architectural photographers spend as much time on composition as on lighting — and in Blender, you have complete control. Watch this tutorial on Blender camera setup and architectural composition.",
      },
      {
        type: "youtube",
        videoId: "c1h3Fqe09es",
        title: "Blender Camera Setup for Architectural Visualization",
        caption: "Setting camera angles, focal length, and composition for architectural renders in Blender. Search 'Blender architectural camera setup' on YouTube.",
      },
      {
        type: "heading",
        level: 2,
        text: "Key Camera Settings",
      },
      {
        type: "list",
        items: [
          "Focal length: 24–35 mm for wide architectural views; 50 mm for detail shots (more natural perspective)",
          "Sensor size: 36 mm (full frame) for consistency with architectural photography conventions",
          "Two-point perspective: keep the camera perfectly horizontal (no tilt) to prevent converging verticals",
          "Eye level: position the camera at 1.5–1.7 m height — human eye level, most natural for exterior shots",
          "Rule of thirds: place the building's main vertical feature on the left or right third line, not centered",
        ],
      },
      {
        type: "step",
        text: "Step 1 — Add a camera (Shift+A → Camera). In Object Properties, set Location (X,Y,Z) to position it outside the building at eye level (Z = 1.6 m).",
      },
      {
        type: "step",
        text: "Step 2 — Press Numpad 0 to see through the camera. Navigate while holding Numpad 0 pressed to aim the camera without deselecting it.",
      },
      {
        type: "step",
        text: "Step 3 — In Camera Properties, set Focal Length to 28 mm for a wide but not distorted view of a small building.",
      },
      {
        type: "tip",
        text: "Use Blender's Camera Guides (View → Camera → Guides) to show a rule-of-thirds grid overlay in the camera view. Align the building's key features to the grid lines.",
      },
    ],
  },
  {
    id: "lesson-6",
    title: "Rendering with Cycles",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Configure Cycles render engine for photorealistic output",
          "Set sample counts, denoising, and resolution for quality vs. speed",
          "Use GPU acceleration for dramatically faster render times",
          "Preview renders quickly with Viewport Render before final output",
        ],
      },
      {
        type: "paragraph",
        text: "Blender's Cycles renderer is a photorealistic ray-traced engine that simulates real light physics. It produces stunning results but requires patience — renders take minutes to hours depending on settings. Watch this tutorial on Cycles settings before rendering your bamboo pavilion.",
      },
      {
        type: "youtube",
        videoId: "StDQUZAyMvM",
        title: "Blender Cycles Rendering — Settings and Optimization",
        caption: "Cycles renderer settings for high-quality output with reasonable render times. Search 'Blender Cycles rendering tutorial' on Blender Guru YouTube channel.",
      },
      {
        type: "heading",
        level: 2,
        text: "Cycles Render Settings",
      },
      {
        type: "list",
        items: [
          "Render Engine: Cycles (in Render Properties → Render Engine)",
          "Device: GPU Compute if you have a dedicated GPU — dramatically faster than CPU",
          "Samples: 128 for draft previews; 512–1024 for final quality",
          "Denoising: enable OptiX or OpenImageDenoise — allows lower sample counts with clean results",
          "Resolution: 1920×1080 (Full HD) for presentations; 3840×2160 (4K) for print/large format",
        ],
      },
      {
        type: "step",
        text: "Step 1 — Set Render Engine to Cycles. Set device to GPU if available. Set samples to 256 for a good quality/speed balance on a laptop.",
      },
      {
        type: "step",
        text: "Step 2 — Enable Denoising in the Render Properties → Denoising section. Select Intel OpenImageDenoise for CPU, or OptiX Denoiser for NVIDIA GPUs.",
      },
      {
        type: "step",
        text: "Step 3 — Press F12 to render. Blender renders one tile at a time — watch the progress. A 1080p render with 256 samples and denoising typically takes 5–20 minutes on a modern laptop.",
      },
      {
        type: "step",
        text: "Step 4 — When done, Image → Save As (in the render window) to save your final render as PNG or JPG.",
      },
      {
        type: "tip",
        text: "Use the Viewport Render (Shift+Z in the viewport) to get a fast preview of your lighting and materials without committing to a full render. This lets you quickly iterate on lights and camera before the final render.",
      },
    ],
  },
  {
    id: "lesson-7",
    title: "Module Project: Render Your Bamboo Pavilion",
    duration: "40 min",
    content: [
      {
        type: "overview",
        items: [
          "Import your Module 2 pavilion model into Blender",
          "Apply bamboo and ricecrete materials, HDRI lighting, and camera setup",
          "Produce a hero-quality photorealistic render at 1920×1080",
          "Create a presentation-ready image for client proposals",
        ],
      },
      {
        type: "paragraph",
        text: "This project takes your Module 2 bamboo pavilion model all the way to a finished photorealistic render. You will apply materials, set up lighting, position the camera, and produce a hero image suitable for a project presentation or client proposal.",
      },
      {
        type: "youtube",
        videoId: "aYQqUJIpWQM",
        title: "Blender Architectural Visualization — Complete Workflow",
        caption: "Watch a complete architectural visualization workflow in Blender — import, materials, lighting, rendering. Search 'Blender architectural visualization tutorial' on YouTube.",
      },
      {
        type: "heading",
        level: 2,
        text: "Project Steps",
      },
      {
        type: "list",
        items: [
          "Import your 'Module2_Pavilion.skp' model (exported as .dae or .obj from SketchUp)",
          "Apply bamboo material to all pole components",
          "Add a ground plane with a simple earth/grass material",
          "Set up HDRI lighting with tropical sun direction (morning light from the east gives warm shadows)",
          "Position camera at eye level, 30° angle to the building, using rule of thirds",
          "Render at 1920×1080, 512 samples with denoising",
          "Save final render as PNG",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Deliverables",
      },
      {
        type: "list",
        items: [
          "One exterior hero render: bamboo pavilion in morning light",
          "One close-up detail render: a bamboo connection node or roof framing",
          "Blender project file saved as 'Module4_PavilionRender.blend'",
        ],
      },
      {
        type: "tip",
        text: "For presentations, render two images: one at 'golden hour' (warm orange light, long shadows) and one at midday (bright, high sun). The golden hour render will almost always look more dramatic and inviting.",
      },
    ],
  },
]
