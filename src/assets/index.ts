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
// Rename these once you know what each photo shows.

export { default as photo01 } from "@/assets/images/photo-01.webp";
export { default as photo04 } from "@/assets/images/photo-04.webp";
export { default as photo05 } from "@/assets/images/photo-05.webp";
export { default as photo06 } from "@/assets/images/photo-06.webp";
export { default as photo07 } from "@/assets/images/photo-07.webp";
export { default as photo08 } from "@/assets/images/photo-08.webp";
export { default as photo09 } from "@/assets/images/photo-09.webp";
export { default as photo10 } from "@/assets/images/photo-10.webp";
export { default as photo14 } from "@/assets/images/photo-14.webp";
export { default as photo15 } from "@/assets/images/photo-15.webp";
export { default as photo16 } from "@/assets/images/photo-16.webp";
export { default as photo17 } from "@/assets/images/photo-17.webp";
export { default as photoHeic1111 } from "@/assets/images/photo-heic-1111.webp";
export { default as photoHeic1143 } from "@/assets/images/photo-heic-1143.webp";
export { default as photoHeic2245 } from "@/assets/images/photo-heic-2245.webp";
export { default as photoHeic2271 } from "@/assets/images/photo-heic-2271.webp";
export { default as photoHeic2318 } from "@/assets/images/photo-heic-2318.webp";

// ─── Video poster frames (WebP) ────────────────────────────────────────────
export { default as heroFireTestPoster } from "@/assets/images/hero-fire-test-poster.webp";
export { default as fireTestPoster } from "@/assets/images/fire-test-demo-poster.webp";
export { default as fireTest2Poster } from "@/assets/images/fire-test-2-poster.webp";
export { default as clip01Poster } from "@/assets/images/clip-01-poster.webp";
export { default as clip02Poster } from "@/assets/images/clip-02-poster.webp";
export { default as clip03Poster } from "@/assets/images/clip-03-poster.webp";
export { default as clip04Poster } from "@/assets/images/clip-04-poster.webp";
export { default as clip05Poster } from "@/assets/images/clip-05-poster.webp";
export { default as clip06Poster } from "@/assets/images/clip-06-poster.webp";
export { default as clip07Poster } from "@/assets/images/clip-07-poster.webp";
export { default as clip08Poster } from "@/assets/images/clip-08-poster.webp";
export { default as clip09Poster } from "@/assets/images/clip-09-poster.webp";
export { default as clip10Poster } from "@/assets/images/clip-10-poster.webp";
export { default as clip11Poster } from "@/assets/images/clip-11-poster.webp";
export { default as aiRender12Poster } from "@/assets/images/ai-render-12-poster.webp";
export { default as aiRender13Poster } from "@/assets/images/ai-render-13-poster.webp";

// ─── Videos (MP4, 720p, no audio, looping) ─────────────────────────────────
// Videos are in public/videos/ — reference by URL path, don't import.
//
// Usage:
//   <VideoCard src="/videos/fire-test-demo.mp4" poster={fireTestPoster} />
//
export const videos = {
  heroFireTest: "/videos/hero-fire-test.mp4",
  fireTestDemo: "/videos/fire-test-demo.mp4",
  fireTest2: "/videos/fire-test-2.mp4",
  clip01: "/videos/clip-01.mp4",
  clip02: "/videos/clip-02.mp4",
  clip03: "/videos/clip-03.mp4",
  clip04: "/videos/clip-04.mp4",
  clip05: "/videos/clip-05.mp4",
  clip06: "/videos/clip-06.mp4",
  clip07: "/videos/clip-07.mp4",
  clip08: "/videos/clip-08.mp4",
  clip09: "/videos/clip-09.mp4",
  clip10: "/videos/clip-10.mp4",
  clip11: "/videos/clip-11.mp4",
  aiRender12: "/videos/ai-render-12.mp4",
  aiRender13: "/videos/ai-render-13.mp4",
} as const;
