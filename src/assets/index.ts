/**
 * BioBuilds optimized asset index.
 *
 * IMAGES live in src/assets/images/ and are imported (Vite hashes them).
 * VIDEOS live in public/videos/ and are referenced by URL path.
 *
 * Run `pnpm optimize-assets` to regenerate from raw files in src/assets/Fiber/.
 */

// ─── Photos (WebP, max 1920px wide) ────────────────────────────────────────
// Imported via Vite — produces hashed URLs for cache-busting.

import { withBase } from "@/lib/base-url";

export { default as photo01 } from "@/assets/images/photo-01.webp";
export { default as photo04 } from "@/assets/images/photo-04.webp";
export { default as photo17 } from "@/assets/images/photo-17.webp";
export { default as photoHeic1111 } from "@/assets/images/photo-heic-1111.webp";

// ─── Video poster frames (WebP) ────────────────────────────────────────────
export { default as heroFireTestPoster } from "@/assets/images/hero-fire-test-poster.webp";
export { default as fireTestPoster } from "@/assets/images/fire-test-demo-poster.webp";
export { default as fireTest2Poster } from "@/assets/images/fire-test-2-poster.webp";
export { default as clip08Poster } from "@/assets/images/clip-08-poster.webp";
export { default as clip09Poster } from "@/assets/images/clip-09-poster.webp";
export { default as clip10Poster } from "@/assets/images/clip-10-poster.webp";
export { default as clip11Poster } from "@/assets/images/clip-11-poster.webp";

// ─── Videos (MP4, 720p, no audio, looping) ─────────────────────────────────
// Videos are in public/videos/ — reference by URL path, don't import.
//
// Usage:
//   <VideoCard src="/videos/fire-test-demo.mp4" poster={fireTestPoster} />
//
export const videos = {
  heroFireTest: withBase("/videos/hero-fire-test.mp4"),
  fireTestDemo: withBase("/videos/fire-test-demo.mp4"),
  clip08: withBase("/videos/clip-08.mp4"),
  clip10: withBase("/videos/clip-10.mp4"),
  clip11: withBase("/videos/clip-11.mp4"),
} as const;
