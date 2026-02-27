import type { Lesson } from "@/types/course"

export const module5Lessons: Lesson[] = [
  {
    id: "lesson-1",
    title: "FreeCAD Interface and Basic Workflow",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Download and install FreeCAD 1.0 from freecad.org",
          "Navigate the BIM and TechDraw workbenches for architectural drawings",
          "Understand the import-and-draw workflow (not modeling from scratch)",
          "Compare FreeCAD's parametric approach to SketchUp's direct modeling",
        ],
      },
      {
        type: "paragraph",
        text: "FreeCAD is a free, open-source parametric CAD application that can generate dimensioned 2D drawings directly from 3D models. It is the tool you will use to produce floor plans, sections, and elevations for construction and building permits. Watch this beginner orientation before working through the interface overview below.",
      },
      {
        type: "youtube",
        videoId: "IV-nv9ygZPM",
        title: "FreeCAD BIM Workbench — Getting Started for Architecture",
        caption: "FreeCAD BIM/Arch workbench introduction. Search 'FreeCAD BIM architecture tutorial' or look for Yorik van Havre's FreeCAD tutorials on YouTube.",
      },
      {
        type: "heading",
        level: 2,
        text: "Downloading and Installing FreeCAD",
      },
      {
        type: "list",
        items: [
          "Download from freecad.org — free, open source, Windows/Mac/Linux",
          "Current stable version: FreeCAD 1.0 (the BIM workbench is included by default)",
          "No registration or account needed — just download and install",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Key Workbenches for Architecture",
      },
      {
        type: "paragraph",
        text: "FreeCAD uses 'workbenches' — switchable toolsets for different tasks. For architectural drawing generation, you'll use two:",
      },
      {
        type: "list",
        items: [
          "BIM Workbench: for creating and editing architectural elements (walls, windows, doors, slabs) from scratch",
          "TechDraw Workbench: for generating 2D dimensioned drawings from 3D models — this is your main tool",
          "Draft Workbench: for 2D drafting, similar to AutoCAD's 2D tools",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "FreeCAD vs. SketchUp: Key Differences",
      },
      {
        type: "list",
        items: [
          "FreeCAD is parametric — dimensions and constraints drive geometry; changing a number updates the model",
          "FreeCAD's interface is less intuitive than SketchUp — expect a steeper learning curve",
          "FreeCAD generates true dimensioned drawings with title blocks — SketchUp cannot do this natively",
          "FreeCAD can import .dae, .obj, .step and other formats from SketchUp",
        ],
      },
      {
        type: "tip",
        text: "For this module, you are not modeling in FreeCAD from scratch — you are importing your SketchUp model and using FreeCAD purely to generate construction drawings. This is the most practical workflow for natural builders.",
      },
    ],
  },
  {
    id: "lesson-2",
    title: "Importing 3D Models into FreeCAD",
    duration: "12 min",
    content: [
      {
        type: "overview",
        items: [
          "Export your SketchUp model as .obj for FreeCAD import",
          "Convert imported Mesh objects to Shapes for TechDraw",
          "Verify correct scale and fix common import issues",
          "Simplify cylinder segments for better drawing performance",
        ],
      },
      {
        type: "paragraph",
        text: "Your SketchUp model needs to come into FreeCAD to generate drawings from it. The most reliable bridge is the .obj format. Watch this tutorial on importing geometry into FreeCAD before following the steps below.",
      },
      {
        type: "youtube",
        videoId: "7LbOmSGW9F0",
        title: "FreeCAD — Importing OBJ and Mesh Files for Technical Drawings",
        caption: "How to import external 3D geometry into FreeCAD for technical drawing generation. Search 'FreeCAD import OBJ mesh TechDraw' on YouTube.",
      },
      {
        type: "heading",
        level: 2,
        text: "Export from SketchUp as OBJ",
      },
      {
        type: "step",
        text: "Step 1 — In SketchUp, File → Export → 3D Model → .obj format. In the export options, enable 'Export only current selection' if you want a subset, or export the whole model.",
      },
      {
        type: "step",
        text: "Step 2 — SketchUp exports two files: a .obj geometry file and a .mtl materials file. Keep them in the same folder.",
      },
      {
        type: "heading",
        level: 2,
        text: "Import into FreeCAD",
      },
      {
        type: "step",
        text: "Step 3 — In FreeCAD, File → Import. Select the .obj file. FreeCAD imports it as a Mesh object.",
      },
      {
        type: "step",
        text: "Step 4 — To use a Mesh with TechDraw, convert it to a Shape: select the Mesh in the Model tree, then Part menu → Convert Mesh to Shape.",
      },
      {
        type: "step",
        text: "Step 5 — Check scale: FreeCAD should interpret SketchUp's meter units correctly. If the model appears at the wrong scale, select all and use Part → Scale to correct.",
      },
      {
        type: "tip",
        text: "For complex bamboo models with many cylindrical poles, the mesh conversion can be slow. If performance is poor, simplify the SketchUp model first by reducing the number of segments on each cylinder (8 segments is enough for drawing generation — 24 is only needed for photorealistic rendering).",
      },
    ],
  },
  {
    id: "lesson-3",
    title: "Creating a Floor Plan Drawing",
    duration: "20 min",
    content: [
      {
        type: "overview",
        items: [
          "Generate a floor plan by creating a horizontal section at 1.2 m height",
          "Set drawing scale (1:50 or 1:100) and position on sheet",
          "Add a TechDraw page with architectural title block",
          "Configure view style for clean, professional line drawings",
        ],
      },
      {
        type: "paragraph",
        text: "FreeCAD's TechDraw workbench generates 2D drawings directly from your 3D model. A floor plan is a horizontal cross-section at 1.2 m height, looking down. Watch this TechDraw tutorial before working through the steps.",
      },
      {
        type: "youtube",
        videoId: "uNjXg-m38aI",
        title: "FreeCAD TechDraw — Generating a Floor Plan from a 3D Model",
        caption: "Using FreeCAD's TechDraw workbench to create a floor plan drawing. Search 'FreeCAD TechDraw floor plan tutorial' on YouTube.",
      },
      {
        type: "heading",
        level: 2,
        text: "Setting Up the TechDraw Page",
      },
      {
        type: "step",
        text: "Step 1 — Switch to the TechDraw workbench (dropdown at top of screen). TechDraw → Page → Insert Default Page. This creates an A3 drawing sheet with a default title block.",
      },
      {
        type: "step",
        text: "Step 2 — TechDraw → Views → Insert View. Select your imported bamboo model in the Model tree. A view appears on the drawing sheet.",
      },
      {
        type: "step",
        text: "Step 3 — In the View Properties (bottom-left panel), set Direction to 'Top' (looking down, for floor plan). Set Scale to 1:50 for a small building or 1:100 for a larger site plan.",
      },
      {
        type: "step",
        text: "Step 4 — To create a section cut at 1.2 m (floor plan convention), use TechDraw → Views → Insert Section View. Define the cut plane at Z = 1200 mm.",
      },
      {
        type: "step",
        text: "Step 5 — Enable 'Show Hidden Lines' in the view properties to show column positions below the cut plane as dashed lines.",
      },
      {
        type: "tip",
        text: "For bamboo buildings with an open structure (no walls), a floor plan mostly shows the column positions and beam layout. Add the ricecrete wall outlines as simple rectangles drawn in the Draft workbench, overlaid on the structural plan.",
      },
    ],
  },
  {
    id: "lesson-4",
    title: "Sections and Elevations",
    duration: "18 min",
    content: [
      {
        type: "overview",
        items: [
          "Create vertical cross-sections showing wall, roof, and floor construction",
          "Generate front and side elevation views from your 3D model",
          "Align section and elevation views at matching scales on the drawing sheet",
          "Understand Philippine permit requirements for sections and elevations",
        ],
      },
      {
        type: "paragraph",
        text: "Sections and elevations complete the drawing set needed for construction and building permits. A section cuts through the building vertically to show wall thickness, roof structure, and floor-to-ceiling heights. An elevation shows the exterior face of the building from one direction. Watch this tutorial on generating sections in FreeCAD.",
      },
      {
        type: "youtube",
        videoId: "3zSdeFV6I5o",
        title: "FreeCAD TechDraw — Creating Sections and Elevations",
        caption: "Generating cross-section and elevation drawings in FreeCAD TechDraw. Search 'FreeCAD TechDraw section elevation' on YouTube.",
      },
      {
        type: "heading",
        level: 2,
        text: "Cross-Section Setup",
      },
      {
        type: "step",
        text: "Step 1 — In TechDraw, select your plan view. TechDraw → Views → Insert Section View. Set the cut plane to pass through the building at a representative location (through a door opening or a full wall bay).",
      },
      {
        type: "step",
        text: "Step 2 — Set the look direction: for a transverse section of a rectangular building, look 'South' (perpendicular to the long axis).",
      },
      {
        type: "step",
        text: "Step 3 — The section will show the building cut in half, revealing: wall thickness, bamboo post cross-sections, ricecrete wall cut profile, roof structure above.",
      },
      {
        type: "heading",
        level: 2,
        text: "Elevation Setup",
      },
      {
        type: "step",
        text: "Step 4 — Add a new View to the same page: TechDraw → Views → Insert View. Set direction to 'Front' (South elevation) or 'Right' (East elevation).",
      },
      {
        type: "step",
        text: "Step 5 — Set scale to match your floor plan (1:50 or 1:100). Position on the drawing sheet so all views align.",
      },
      {
        type: "tip",
        text: "Philippine building permits typically require: Site Plan (1:200), Floor Plan (1:50 or 1:100), Front and Side Elevations (1:50 or 1:100), one Section (1:50). FreeCAD can produce all of these from a single 3D model.",
      },
    ],
  },
  {
    id: "lesson-5",
    title: "Dimensioning and Annotation",
    duration: "15 min",
    content: [
      {
        type: "overview",
        items: [
          "Add horizontal, vertical, and length dimensions to drawing views",
          "Annotate with text labels, leader lines, and material callouts",
          "Follow dimension placement conventions for construction clarity",
          "Dimension all walls, openings, heights, and structural grid spacing",
        ],
      },
      {
        type: "paragraph",
        text: "Dimensions and annotations turn a 3D view into a usable construction document. Every wall length, opening size, and height must be dimensioned. Watch this tutorial on FreeCAD's dimension tools before adding them to your drawings.",
      },
      {
        type: "youtube",
        videoId: "z3w84RfvqaE",
        title: "FreeCAD TechDraw — Dimensioning and Annotation",
        caption: "Adding dimensions, leader lines, and annotations to FreeCAD drawings. Search 'FreeCAD TechDraw dimensioning annotation' on YouTube.",
      },
      {
        type: "heading",
        level: 2,
        text: "Adding Dimensions",
      },
      {
        type: "step",
        text: "Step 1 — Select two points or an edge in a TechDraw view. TechDraw → Dimensions → Insert Horizontal Dimension (or Vertical, or Length). A dimension line appears.",
      },
      {
        type: "step",
        text: "Step 2 — Set dimension format: TechDraw → Preferences → Dimensions. Set units to millimeters for construction drawings.",
      },
      {
        type: "step",
        text: "Step 3 — Dimension all: column spacing (structural grid), room widths, opening widths and heights, wall thickness, floor-to-ceiling height, roof pitch.",
      },
      {
        type: "heading",
        level: 2,
        text: "Annotations and Labels",
      },
      {
        type: "step",
        text: "Step 4 — TechDraw → Annotations → Insert Annotation. Add room labels (e.g. 'BEDROOM', 'LIVING'), material callouts ('150mm Ricecrete Wall', 'Bamboo Post BB-100'), and level markers.",
      },
      {
        type: "step",
        text: "Step 5 — TechDraw → Annotation → Insert Balloon Note (leader line). Point to specific elements with leader arrows and add notes like 'Fish-mouth joint, through-bolted' at bamboo connections.",
      },
      {
        type: "tip",
        text: "Philippine standard: drawings submitted for building permits should include the architect's PRC license number, drawing title, scale bar, north arrow, and date. FreeCAD's title block fields can be edited to include all of these.",
      },
    ],
  },
  {
    id: "lesson-6",
    title: "Exporting and Printing",
    duration: "10 min",
    content: [
      {
        type: "overview",
        items: [
          "Export drawings as vector PDF for print and on-site reference",
          "Export as DXF for engineers and permitting offices",
          "Print at correct scale on A3 or A1 paper (never fit-to-page)",
          "Organize exported files with revision dates for version control",
        ],
      },
      {
        type: "paragraph",
        text: "The final step is getting your drawings out of FreeCAD in a format builders and permitting offices can use. Watch this tutorial on FreeCAD export options before following the steps.",
      },
      {
        type: "youtube",
        videoId: "kcmdJ7xa7gg",
        title: "FreeCAD — Exporting Technical Drawings as PDF and DXF",
        caption: "Exporting FreeCAD TechDraw drawings to PDF and DXF for builders and permit submissions. Search 'FreeCAD export PDF DXF' on YouTube.",
      },
      {
        type: "heading",
        level: 2,
        text: "Exporting as PDF",
      },
      {
        type: "step",
        text: "Step 1 — Select the TechDraw page in the Model tree. File → Export → PDF. The drawing exports at full resolution in vector format — perfectly sharp at any zoom.",
      },
      {
        type: "step",
        text: "Step 2 — For A3 permit drawings: print at 100% scale on A3 paper. For A1 large-format site plans: print at 100% on A1. Never 'fit to page' — scale must be preserved.",
      },
      {
        type: "heading",
        level: 2,
        text: "Exporting as DXF",
      },
      {
        type: "step",
        text: "Step 3 — File → Export → DXF. DXF allows builders or structural engineers to open the drawing in AutoCAD or similar for further annotation or modification.",
      },
      {
        type: "tip",
        text: "Send builders a PDF for reference on site (works on any smartphone). Send engineers and the permitting office DXF format so they can add their own annotations. Keep both versions in a shared folder labeled with the drawing revision date.",
      },
    ],
  },
  {
    id: "lesson-7",
    title: "Module Project: Full Drawing Set",
    duration: "50 min",
    content: [
      {
        type: "overview",
        items: [
          "Produce a complete permit-ready drawing set for the bamboo pavilion",
          "Create site plan, floor plan, elevations, and section at standard scales",
          "Add all required dimensions, annotations, and title block information",
          "Export as PDF and DXF for builders and permitting offices",
        ],
      },
      {
        type: "paragraph",
        text: "This project produces a complete drawing set for your bamboo pavilion — the documentation that would be submitted for a building permit and used on the construction site.",
      },
      {
        type: "youtube",
        videoId: "IV-nv9ygZPM",
        title: "FreeCAD — Complete Architectural Drawing Set Workflow",
        caption: "Watch a complete FreeCAD workflow from 3D model to finished drawing set. Search 'FreeCAD architectural drawings complete tutorial' on YouTube.",
      },
      {
        type: "heading",
        level: 2,
        text: "Required Drawings",
      },
      {
        type: "list",
        items: [
          "Site Plan at 1:200: plot boundary, building footprint, setbacks, north arrow",
          "Floor Plan at 1:50: structural grid, column positions, wall layout, door/window positions, room labels",
          "Front Elevation at 1:50: building facade, roof line, openings, floor level marks",
          "Side Elevation at 1:50: perpendicular view, roof pitch visible, eave overhang",
          "Section at 1:50: cut through building showing wall thickness, bamboo post cross-sections, roof framing, floor-to-ceiling height",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Drawing Sheet Setup",
      },
      {
        type: "list",
        items: [
          "Use A3 sheets for each drawing (FreeCAD's default)",
          "Title block fields: Project Name ('Bamboo Pavilion'), Scale, Drawing Number, Date, Designer Name",
          "Scale bar added manually using Draft Workbench annotation tools",
          "North arrow on site plan and floor plan",
        ],
      },
      {
        type: "tip",
        text: "Save the complete FreeCAD project as 'Module5_DrawingSet.FCStd'. Export each drawing sheet as a separate PDF named by drawing type: 'SitePlan.pdf', 'FloorPlan.pdf', etc. Archive the full set in a zip file.",
      },
    ],
  },
]
