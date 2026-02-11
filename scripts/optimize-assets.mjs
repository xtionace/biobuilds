#!/usr/bin/env node
/**
 * Asset Optimization Script for BioBuilds
 *
 * Converts raw assets from src/assets/Fiber/ into web-optimized formats:
 *   - HEIC/PNG/JPEG → WebP (lossy 80%, max 1920px wide)
 *   - MOV/MP4 → MP4 (H.264, no audio, 720p, CRF 28)
 *
 * Also generates poster images (first frame) for each video.
 *
 * Usage:  node scripts/optimize-assets.mjs
 */

import sharp from "sharp";
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { extname, join, resolve } from "node:path";

// ───── Config ────────────────────────────────────────────────────────────────
const ROOT = resolve(import.meta.dirname, "..");
const RAW_DIR = join(ROOT, "src", "assets", "Fiber");
const IMG_OUT = join(ROOT, "src", "assets", "images");
const VID_OUT = join(ROOT, "src", "assets", "videos");

const IMAGE_EXTS = new Set([".heic", ".png", ".jpeg", ".jpg"]);
const VIDEO_EXTS = new Set([".mov", ".mp4"]);

const WEBP_QUALITY = 80;
const MAX_IMAGE_WIDTH = 1920;
const VIDEO_HEIGHT = 720; // 720p
const VIDEO_CRF = 28; // quality — lower = bigger/crispier

// ───── Friendly naming ──────────────────────────────────────────────────────
// Generic sequential names — user can rename later once they review the output
let imageCounter = 0;
let videoCounter = 0;

/**
 * Map of original filenames → friendly names.
 * "fire-test" keeps its name; everything else gets a numbered generic name.
 */
function friendlyImageName(original) {
  const base = original.toLowerCase();
  if (base.includes("fire")) return "fire-test-still";
  imageCounter++;
  return `photo-${String(imageCounter).padStart(2, "0")}`;
}

function friendlyVideoName(original) {
  const base = original.toLowerCase();
  if (base.includes("fire")) return "fire-test-demo";
  if (base.includes("generated")) {
    videoCounter++;
    return `ai-render-${String(videoCounter).padStart(2, "0")}`;
  }
  videoCounter++;
  return `clip-${String(videoCounter).padStart(2, "0")}`;
}

// ───── Helpers ───────────────────────────────────────────────────────────────
function ensureDir(dir) {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
}

function run(cmd) {
  try {
    execSync(cmd, { stdio: "pipe" });
  } catch (err) {
    console.error(`  ✗ Command failed: ${cmd}`);
    console.error(`    ${err.stderr?.toString().trim()}`);
    return false;
  }
  return true;
}

function fileSizeMB(path) {
  return (statSync(path).size / (1024 * 1024)).toFixed(2);
}

// ───── Image conversion ─────────────────────────────────────────────────────
async function convertImage(src, outDir) {
  const ext = extname(src).toLowerCase();
  const baseName = src
    .replace(/\\/g, "/")
    .split("/")
    .pop()
    .replace(/\.[^.]+$/, "");
  const friendly = friendlyImageName(baseName);
  const destWebp = join(outDir, `${friendly}.webp`);

  if (existsSync(destWebp)) {
    console.log(`  ⏭  ${friendly}.webp already exists, skipping`);
    return;
  }

  console.log(`  🖼  ${baseName}${ext} → ${friendly}.webp`);

  try {
    await sharp(src)
      .resize({ width: MAX_IMAGE_WIDTH, withoutEnlargement: true })
      .webp({ quality: WEBP_QUALITY })
      .toFile(destWebp);

    console.log(
      `     ${fileSizeMB(src)} MB → ${fileSizeMB(destWebp)} MB`
    );
  } catch (err) {
    console.error(`  ✗ Failed to convert ${baseName}: ${err.message}`);
  }
}

// ───── Video conversion ─────────────────────────────────────────────────────
function convertVideo(src, outDir, posterDir) {
  const ext = extname(src).toLowerCase();
  const baseName = src
    .replace(/\\/g, "/")
    .split("/")
    .pop()
    .replace(/\.[^.]+$/, "");
  const friendly = friendlyVideoName(baseName);
  const destMp4 = join(outDir, `${friendly}.mp4`);
  const destPoster = join(posterDir, `${friendly}-poster.webp`);

  if (existsSync(destMp4)) {
    console.log(`  ⏭  ${friendly}.mp4 already exists, skipping`);
    return;
  }

  console.log(`  🎬 ${baseName}${ext} → ${friendly}.mp4`);

  // Convert video: H.264, no audio, 720p height, constrained quality
  const ffmpegCmd = [
    "ffmpeg",
    "-y",
    `-i "${src}"`,
    "-an", // strip audio
    `-vf "scale=-2:${VIDEO_HEIGHT}"`, // scale to 720p, keep aspect ratio
    "-c:v libx264",
    `-crf ${VIDEO_CRF}`,
    "-preset medium",
    "-movflags +faststart", // web streaming
    "-pix_fmt yuv420p", // broad compatibility
    `"${destMp4}"`,
  ].join(" ");

  const ok = run(ffmpegCmd);
  if (!ok) return;

  console.log(
    `     ${fileSizeMB(src)} MB → ${fileSizeMB(destMp4)} MB`
  );

  // Extract poster frame (first frame → webp)
  console.log(`  📷 Extracting poster → ${friendly}-poster.webp`);
  const posterTmp = destPoster.replace(".webp", ".png");
  const posterCmd = [
    "ffmpeg",
    "-y",
    `-i "${destMp4}"`,
    "-frames:v 1",
    `-vf "scale=-2:${VIDEO_HEIGHT}"`,
    `"${posterTmp}"`,
  ].join(" ");

  if (run(posterCmd)) {
    // Convert poster PNG → WebP via sharp
    sharp(posterTmp)
      .webp({ quality: WEBP_QUALITY })
      .toFile(destPoster)
      .then(() => {
        try {
          import("node:fs").then((fs) => fs.unlinkSync(posterTmp));
        } catch {}
        console.log(`     Poster: ${fileSizeMB(destPoster)} MB`);
      })
      .catch(() => {});
  }
}

// ───── Main ─────────────────────────────────────────────────────────────────
async function main() {
  console.log("═══════════════════════════════════════════════════════");
  console.log(" BioBuilds Asset Optimizer");
  console.log("═══════════════════════════════════════════════════════\n");

  ensureDir(IMG_OUT);
  ensureDir(VID_OUT);

  const files = readdirSync(RAW_DIR).sort();

  // ── Images ──
  const images = files.filter((f) => IMAGE_EXTS.has(extname(f).toLowerCase()));
  const videos = files.filter((f) => VIDEO_EXTS.has(extname(f).toLowerCase()));

  console.log(`Found ${images.length} images, ${videos.length} videos\n`);

  console.log("── Converting images ──────────────────────────────────");
  for (const file of images) {
    await convertImage(join(RAW_DIR, file), IMG_OUT);
  }

  console.log("\n── Converting videos ─────────────────────────────────");
  for (const file of videos) {
    convertVideo(join(RAW_DIR, file), VID_OUT, IMG_OUT);
  }

  console.log("\n═══════════════════════════════════════════════════════");
  console.log(" Done! Optimized assets written to:");
  console.log(`   Images: src/assets/images/`);
  console.log(`   Videos: src/assets/videos/`);
  console.log("═══════════════════════════════════════════════════════\n");

  // Print a manifest
  console.log("── Asset Manifest ────────────────────────────────────");
  const outImages = existsSync(IMG_OUT) ? readdirSync(IMG_OUT) : [];
  const outVideos = existsSync(VID_OUT) ? readdirSync(VID_OUT) : [];
  for (const f of outImages)
    console.log(`  📷 images/${f}  (${fileSizeMB(join(IMG_OUT, f))} MB)`);
  for (const f of outVideos)
    console.log(`  🎬 videos/${f}  (${fileSizeMB(join(VID_OUT, f))} MB)`);
}

main().catch(console.error);
