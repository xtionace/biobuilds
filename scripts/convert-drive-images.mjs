/**
 * Convert all images in public/images/drive-import/ to optimized WebP.
 * Outputs to same directory with .webp extension.
 * Handles HEIC, PNG, and JPEG inputs.
 */
import sharp from "sharp";
import { readdir, stat } from "fs/promises";
import path from "path";

const INPUT_DIR = "public/images/drive-import";
const QUALITY = 80;
const MAX_WIDTH = 1600;

async function main() {
  const files = await readdir(INPUT_DIR);
  const imageFiles = files.filter((f) =>
    /\.(heic|png|jpe?g)$/i.test(f)
  );

  console.log(`Found ${imageFiles.length} images to convert\n`);

  for (const file of imageFiles) {
    const inputPath = path.join(INPUT_DIR, file);
    const baseName = path.parse(file).name.toLowerCase();
    const outputPath = path.join(INPUT_DIR, `${baseName}.webp`);

    try {
      const info = await sharp(inputPath)
        .resize({ width: MAX_WIDTH, withoutEnlargement: true })
        .webp({ quality: QUALITY })
        .toFile(outputPath);

      const inputStat = await stat(inputPath);
      const ratio = ((1 - info.size / inputStat.size) * 100).toFixed(0);
      console.log(
        `  ${file} -> ${baseName}.webp  (${(inputStat.size / 1024).toFixed(0)}KB -> ${(info.size / 1024).toFixed(0)}KB, -${ratio}%)  ${info.width}x${info.height}`
      );
    } catch (err) {
      console.error(`  FAILED: ${file} — ${err.message}`);
    }
  }

  console.log("\nDone!");
}

main();
