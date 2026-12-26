import { withBase } from "@/lib/base-url"

/**
 * Project galleries are data-driven so more photos and videos can be added
 * later: drop a file in `public/images/projects/<slug>/` (or `public/videos/`)
 * and append an item to the project's `gallery` array.
 */
export type ProjectMedia =
  | {
      kind: "image"
      src: string
      alt: string
      caption: string
    }
  | {
      kind: "video"
      src: string
      poster: string
      alt: string
      caption: string
    }

export type Project = {
  slug: string
  name: string
  technology: string
  location: string
  summary: string
  details: string[]
  facts: string[]
  highlights: { src: string; alt: string }[]
  cover: ProjectMedia & { kind: "image" }
  gallery: ProjectMedia[]
}

const circle = (file: string) =>
  withBase(`/images/projects/circle-house/${file}`)
const kitchen = (file: string) =>
  withBase(`/images/projects/dirty-kitchen/${file}`)

export const circleHouse: Project = {
  slug: "circle-house",
  name: "Circle House",
  technology: "Preformed FiberCrete blocks",
  location: "San Carlos City, Negros Occidental, Philippines",
  summary:
    "A round building laid up from curved rice-husk fiber blocks, plastered, and roofed.",
  details: [
    "The blocks are preformed off the wall: rice-husk fiber mixed with a lime-dominant binder, molded into curved hollow units, then carried and set in courses.",
    "Photos show the circular wall going up in block courses, with cylinders and rebar cages set along the top of the wall, then the same round wall finished with a plaster coat.",
    "Bamboo poles stand around the building as work proceeds. The finished walls are meant to stay breathable, so the specified finish is lime plaster and lime wash.",
  ],
  facts: [
    "Curved hollow blocks, molded before they reach the wall",
    "Laid in courses on the circular wall",
    "Plastered round walls and a blue metal roof",
    "Specified finish: breathable lime plaster and lime wash",
  ],
  highlights: [
    {
      src: circle("crew-lifting-curved-block.webp"),
      alt: "Crew member carrying a large curved FiberCrete block with two handles",
    },
    {
      src: circle("circular-wall-courses.webp"),
      alt: "Circular wall of FiberCrete blocks in courses, with cylinders set along the top",
    },
    {
      src: circle("plastered-round-wall.webp"),
      alt: "Plastered round wall of Circle House with a blue roof and bamboo scaffolding",
    },
  ],
  cover: {
    kind: "image",
    src: circle("finished-round-house.webp"),
    alt: "Circle House with white plastered round walls, a glass door, and a blue metal roof",
    caption:
      "Circle House after plastering: round walls, a sliding glass door, and a blue metal roof.",
  },
  gallery: [
    {
      kind: "image",
      src: circle("crew-lifting-curved-block.webp"),
      alt: "Crew member carrying a large curved FiberCrete block with two handles",
      caption: "A fresh curved block, carried by hand off the work area.",
    },
    {
      kind: "image",
      src: circle("crew-holding-curved-block.webp"),
      alt: "Crew member holding a curved rice-husk fiber block beside the workshop",
      caption: "The curved block profile used for the circular wall.",
    },
    {
      kind: "image",
      src: circle("curved-blocks-row.webp"),
      alt: "Row of curved hollow FiberCrete blocks with two cores each",
      caption: "Curved hollow blocks lined up before they go into the wall.",
    },
    {
      kind: "image",
      src: circle("block-closeup.webp"),
      alt: "Close-up of a rice-husk fiber block with two round cores",
      caption: "Rice-husk fiber texture and the two cores in a finished block.",
    },
    {
      kind: "image",
      src: circle("block-texture.webp"),
      alt: "Hands holding a FiberCrete block to show the rice-husk fiber surface",
      caption: "The block face is made of packed rice-husk fiber.",
    },
    {
      kind: "image",
      src: circle("curved-block-detail.webp"),
      alt: "Curved FiberCrete block with several cores resting on a work surface",
      caption: "A curved block from the Circle House work, showing the cores.",
    },
    {
      kind: "image",
      src: circle("block-set-in-frame.webp"),
      alt: "FiberCrete block set at the base of a small timber demonstration frame",
      caption:
        "A block set into a demonstration frame, showing how a unit sits in a framed bay.",
    },
    {
      kind: "image",
      src: circle("circular-wall-courses.webp"),
      alt: "Circular wall of FiberCrete blocks in courses, with cylinders set along the top",
      caption:
        "Circle House wall in progress: block courses, mortar joints, and cylinders along the top of the wall.",
    },
    {
      kind: "image",
      src: circle("plastered-round-wall.webp"),
      alt: "Plastered round wall of Circle House with a blue roof and bamboo scaffolding",
      caption:
        "The round wall after plaster, with bamboo scaffolding still in place and a blue roof overhead.",
    },
    {
      kind: "image",
      src: circle("finished-round-house.webp"),
      alt: "Finished Circle House with plastered walls, glass door, and blue metal roof",
      caption:
        "Circle House closed in: plastered walls, glass door, and roof.",
    },
  ],
}

export const dirtyKitchen: Project = {
  slug: "dirty-kitchen",
  name: "Dirty Kitchen",
  technology: "Cast-in-place FiberCrete",
  location: "San Carlos City, Negros Occidental, Philippines",
  summary:
    "Cast-in-place rice-husk fiber walls formed around a bamboo structural frame, with a bamboo roof.",
  details: [
    "Cast-in-place FiberCrete is mixed and placed on site. The mix is hand-tamped inside reusable formwork, so the wall comes out as one continuous piece around the frame rather than as stacked blocks.",
    "The bamboo frame goes up first. Site photos show bamboo posts on concrete footings, a poured slab, and bamboo roof framing.",
    "Formwork photos show the rice-husk mix being placed between boards around vertical posts. After the forms come off, the wall is finished with breathable lime plaster and lime wash.",
  ],
  facts: [
    "Bamboo posts and beams standing on a poured slab",
    "Rice-husk mix hand-tamped inside reusable formwork",
    "Bamboo roof framing over the post cluster",
    "Specified finish: breathable lime plaster and lime wash",
  ],
  highlights: [
    {
      src: kitchen("slab-and-bamboo-posts.webp"),
      alt: "Concrete slab pour beside bamboo posts on concrete footings",
    },
    {
      src: kitchen("formwork-tamping.webp"),
      alt: "Rice-husk fiber mix being placed inside timber formwork around vertical posts",
    },
    {
      src: kitchen("bamboo-roof-framing.webp"),
      alt: "Bamboo roof framing radiating from a cluster of bamboo posts",
    },
  ],
  cover: {
    kind: "image",
    src: kitchen("bamboo-frame-slab.webp"),
    alt: "Bamboo structural frame standing on a concrete slab with crew working on site",
    caption:
      "Bamboo frame on a poured slab — the structural skeleton that cast-in-place walls wrap around.",
  },
  gallery: [
    {
      kind: "image",
      src: kitchen("slab-and-bamboo-posts.webp"),
      alt: "Concrete slab pour beside bamboo posts on concrete footings",
      caption: "Slab work and bamboo posts set on concrete footings.",
    },
    {
      kind: "image",
      src: kitchen("bamboo-frame-slab.webp"),
      alt: "Bamboo frame erected on a concrete slab at a San Carlos City build site",
      caption: "Bamboo posts and beams in place on the slab.",
    },
    {
      kind: "image",
      src: kitchen("bamboo-roof-framing.webp"),
      alt: "Bamboo roof framing radiating from a cluster of bamboo posts",
      caption: "Bamboo roof framing over the post cluster.",
    },
    {
      kind: "image",
      src: kitchen("formwork-tamping.webp"),
      alt: "Rice-husk fiber mix being placed inside timber formwork around vertical posts",
      caption:
        "Cast-in-place FiberCrete: rice-husk mix placed and tamped inside reusable formwork around posts.",
    },
    {
      kind: "video",
      src: withBase("/videos/clip-11.mp4"),
      poster: withBase("/images/projects/dirty-kitchen/wall-form-texture.webp"),
      alt: "Video of a cast-in-place wall surface showing the texture left by formwork boards",
      caption:
        "Wall surface after forming, showing the board texture left by the formwork.",
    },
  ],
}

export const projects: Project[] = [circleHouse, dirtyKitchen]

export const carouselImages: { src: string; alt: string }[] = [
  {
    src: circle("crew-lifting-curved-block.webp"),
    alt: "Crew member lifting a curved FiberCrete block for Circle House",
  },
  {
    src: circle("circular-wall-courses.webp"),
    alt: "Circle House circular wall laid in FiberCrete block courses",
  },
  {
    src: circle("plastered-round-wall.webp"),
    alt: "Plastered round wall of Circle House with bamboo scaffolding",
  },
  {
    src: circle("block-set-in-frame.webp"),
    alt: "FiberCrete block set in a demonstration frame",
  },
  {
    src: circle("finished-round-house.webp"),
    alt: "Finished Circle House with plastered walls and blue roof",
  },
  {
    src: kitchen("bamboo-frame-slab.webp"),
    alt: "Bamboo frame on a concrete slab at the Dirty Kitchen site",
  },
  {
    src: kitchen("formwork-tamping.webp"),
    alt: "Cast-in-place FiberCrete being tamped in formwork",
  },
  {
    src: kitchen("bamboo-roof-framing.webp"),
    alt: "Bamboo roof framing on the Dirty Kitchen build",
  },
  {
    src: circle("curved-blocks-row.webp"),
    alt: "Row of curved hollow FiberCrete blocks",
  },
  {
    src: kitchen("slab-and-bamboo-posts.webp"),
    alt: "Slab pour and bamboo posts on concrete footings",
  },
]
