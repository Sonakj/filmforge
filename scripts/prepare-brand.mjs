// Generates web-optimised crops from the ORIGINAL FILMFORGE logo.
// Nothing is redrawn — only cropped, resized and re-encoded.
// Run: npm run brand   (after replacing brand-source/filmforge-logo-original.png)
import sharp from 'sharp';

const SRC = 'brand-source/filmforge-logo-original.png';
const OUT = 'public/brand';
const meta = await sharp(SRC).metadata();
// Regions are expressed as fractions of the 1672x941 master, so a
// higher-resolution export of the same artwork still crops correctly.
const r = (x, y, w, h) => ({
  left: Math.round(x * meta.width), top: Math.round(y * meta.height),
  width: Math.round(w * meta.width), height: Math.round(h * meta.height),
});

const emblem = r(470 / 1672, 92 / 941, 735 / 1672, 445 / 941);   // F + film ring
const icon   = r(612 / 1672, 66 / 941, 468 / 1672, 468 / 941);   // square F mark
const word   = r(120 / 1672, 530 / 941, 1432 / 1672, 262 / 941); // wordmark + tagline (padded)

await sharp(SRC).webp({ quality: 88 }).toFile(`${OUT}/filmforge-logo.webp`);
await sharp(SRC).resize({ width: 1200 }).jpeg({ quality: 86, mozjpeg: true }).toFile(`${OUT}/og-image.jpg`);
await sharp(SRC).extract(emblem).resize({ width: 900 }).webp({ quality: 90 }).toFile(`${OUT}/filmforge-emblem.webp`);
await sharp(SRC).extract(word).resize({ width: 1200 }).webp({ quality: 90 }).toFile(`${OUT}/filmforge-wordmark.webp`);
for (const s of [32, 180, 512]) {
  await sharp(SRC).extract(icon).resize(s, s).png().toFile(`${OUT}/icon-${s}.png`);
}
console.log('Brand assets written to', OUT, `(source ${meta.width}x${meta.height})`);
