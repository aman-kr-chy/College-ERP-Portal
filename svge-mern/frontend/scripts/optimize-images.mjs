/**
 * Regenerates the optimized images in public/ from the pristine copies in
 * image-originals/.
 *
 *   node scripts/optimize-images.mjs
 *
 * Originals are never modified, so this is safe to re-run at any time. Drop a
 * new image into image-originals/ and re-run to add it.
 */
import sharp from 'sharp';
import { readdir, stat, copyFile, unlink } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'image-originals');
const OUT = path.join(root, 'public');

// The backend reads these off disk with pdfkit (JPEG/PNG only) or hot-links
// them in emails, where WebP support is unreliable. They keep their original
// filename and format — see backend/routes/students.js and applications.js.
const KEEP_FORMAT = new Set(['logo.jpg', 'signature.png', 'stamp1.png']);

// Overlays and marks that must not be downscaled; they are already small and
// are composited at print resolution inside PDFs.
const NO_RESIZE = new Set(['signature.png', 'stamp1.png']);

const MAX_WIDTH = 1920;
const QUALITY = 80;

const kb = (n) => `${(n / 1024).toFixed(0)} KB`;

const run = async () => {
  if (!existsSync(SRC)) {
    console.error(`Missing ${SRC}. Copy your source images there first.`);
    process.exit(1);
  }

  const files = (await readdir(SRC)).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
  let before = 0;
  let after = 0;
  const rows = [];

  for (const file of files) {
    const from = path.join(SRC, file);
    const originalSize = (await stat(from)).size;
    before += originalSize;

    const image = sharp(from);
    const meta = await image.metadata();
    const resize = !NO_RESIZE.has(file) && meta.width > MAX_WIDTH;
    if (resize) image.resize({ width: MAX_WIDTH, withoutEnlargement: true });

    let outName;
    if (KEEP_FORMAT.has(file)) {
      // Re-encode in place, same extension, so backend paths keep working.
      outName = file;
      if (/\.png$/i.test(file)) {
        // No palette quantization: on images with soft alpha it can inflate
        // the file well past the original.
        image.png({ compressionLevel: 9, effort: 10 });
      } else {
        // progressive:false is required — pdfkit embeds these into PDFs, and
        // PDF's DCTDecode filter only handles baseline JPEG. mozjpeg turns
        // progressive on by default, so it must be switched back off.
        // Baseline only — pdfkit embeds these into PDFs, and PDF's DCTDecode
        // filter cannot decode progressive JPEG. The mozjpeg preset forces
        // progressive on and ignores progressive:false, so it is not used here.
        image.jpeg({
          quality: 85,
          progressive: false,
          optimiseCoding: true,
          trellisQuantisation: true,
          overshootDeringing: true,
        });
      }
    } else {
      outName = file.replace(/\.(png|jpe?g|webp)$/i, '.webp');
      image.webp({ quality: QUALITY, effort: 6 });
    }

    const to = path.join(OUT, outName);
    await image.toFile(to + '.tmp');

    // Never ship a file bigger than what we started with. Some already-optimized
    // sources cannot be beaten, so fall back to the original bytes.
    const candidate = (await stat(to + '.tmp')).size;
    if (candidate >= originalSize && KEEP_FORMAT.has(file)) {
      await copyFile(from, to);
    } else {
      await copyFile(to + '.tmp', to);
    }
    await unlink(to + '.tmp');

    const newSize = (await stat(to)).size;
    after += newSize;
    const saved = originalSize === 0 ? 0 : (1 - newSize / originalSize) * 100;
    rows.push({ file, outName, originalSize, newSize, saved, resize });
  }

  rows.sort((a, b) => b.originalSize - a.originalSize);
  for (const r of rows) {
    const arrow = r.file === r.outName ? '(in place)' : `-> ${r.outName}`;
    console.log(
      `${r.file.padEnd(32)} ${kb(r.originalSize).padStart(9)} -> ${kb(r.newSize).padStart(9)}` +
        `  ${`${r.saved.toFixed(0)}%`.padStart(4)}  ${arrow}`
    );
  }

  console.log(
    `\n${rows.length} images: ${(before / 1024 / 1024).toFixed(2)} MB -> ` +
      `${(after / 1024 / 1024).toFixed(2)} MB ` +
      `(${((1 - after / before) * 100).toFixed(1)}% smaller)`
  );
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
