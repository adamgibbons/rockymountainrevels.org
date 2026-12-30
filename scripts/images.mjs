/**
 * Makes the site's photos from the originals. The photos are not in git: they live in images/,
 * which mirrors the images/ folder in S3.
 *
 *   npm run images          make missing or out-of-date sizes
 *   npm run images:check    change nothing; fail if a photo the site uses is missing
 *
 *   images/originals/2026/young-players.jpg      the original, never published
 *   images/photos/2026/young-players-768.webp    one size, served at the same path on the site
 */
import { existsSync } from 'node:fs';
import { mkdir, readdir, stat } from 'node:fs/promises';
import { dirname, extname, join } from 'node:path';
import sharp from 'sharp';
import { photos } from '../src/data/photos.ts';
import { photoFile, photoWidths } from '../src/lib/photo-widths.ts';

process.chdir(join(import.meta.dirname, '..'));
const ORIGINALS = 'images/originals';
const PHOTOS = 'images/photos';
const problems = [];

if (process.argv.includes('--check')) {
  for (const [name, { width }] of Object.entries(photos)) {
    for (const w of photoWidths(width)) {
      const file = join(PHOTOS, photoFile(name, w));
      if (!existsSync(file)) problems.push(`Missing ${file}`);
    }
  }
} else {
  const files = await readdir(ORIGINALS, { recursive: true }).catch(() => []);
  const originals = new Map(
    files
      .filter((file) => /\.(jpe?g|png|tiff?|webp)$/i.test(file))
      .map((file) => [file.slice(0, -extname(file).length), join(ORIGINALS, file)]),
  );

  for (const name of Object.keys(photos)) {
    if (!originals.has(name)) problems.push(`No original for ${name} in ${ORIGINALS}/`);
  }

  let made = 0;
  for (const [name, original] of originals) {
    // autoOrient: the size as seen, after any rotation the camera recorded.
    const { width, height } = (await sharp(original).metadata()).autoOrient;
    const entry = photos[name];
    if (!entry) {
      problems.push(`Not in src/data/photos.ts. Add it, with alt text:\n  '${name}': {\n    width: ${width},\n    height: ${height},\n    alt: '',\n  },`);
      continue;
    }
    if (entry.width !== width || entry.height !== height) {
      problems.push(`${name} is ${width}×${height}, but src/data/photos.ts says ${entry.width}×${entry.height}`);
      continue;
    }
    const { mtimeMs } = await stat(original);
    for (const w of photoWidths(width)) {
      const file = join(PHOTOS, photoFile(name, w));
      const existing = await stat(file).catch(() => null);
      if (existing && existing.mtimeMs >= mtimeMs) continue;
      await mkdir(dirname(file), { recursive: true });
      // sharp drops camera metadata, such as location, unless told to keep it.
      await sharp(original).autoOrient().resize(w).webp({ quality: 80 }).toFile(file);
      made++;
    }
  }
  console.log(`Made ${made} file(s) in ${PHOTOS}/`);
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
if (process.argv.includes('--check')) console.log('Every photo is in place.');
