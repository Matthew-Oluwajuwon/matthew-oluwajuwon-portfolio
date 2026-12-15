/**
 * Generates the social preview image (public/og.png) and the favicons made from your photo.
 * Run with `npm run og` after changing your name, title or photo. The output is committed, so builds stay fast.
 */
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const out = new URL('../public/', import.meta.url);
const file = (name) => new URL(name, out).pathname;

const ACCENT = '#064e3b';
const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";

/** Your photo, and a square crop of it framed tightly on your face for the small icons. */
const PHOTO = new URL('../src/assets/profile.jpg', import.meta.url).pathname;
const FACE = { left: 68, top: 55, width: 656, height: 656 }; // adjust if you replace the photo

/** "MO" monogram drawn with paths so it looks the same everywhere. */
const monogram = (stroke = '#fff') => `
  <path d="M6.6 22V10.2l4.4 6.6 4.4-6.6V22" fill="none" stroke="${stroke}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="22.6" cy="16.1" r="4.9" fill="none" stroke="${stroke}" stroke-width="2.6"/>`;

const circleMask = (size) =>
  Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}"/></svg>`);

/** Your face, cropped to a circle with transparent corners. */
const roundFace = (size) =>
  sharp(PHOTO)
    .extract(FACE)
    .resize(size, size)
    .composite([{ input: circleMask(size), blend: 'dest-in' }])
    .png({ palette: true, quality: 90, effort: 10 })
    .toBuffer();

/** Packs PNG images into one .ico file (supported by every current browser). */
function toIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + 16 * images.length;
  const entries = images.map(({ size, data }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0); // width
    entry.writeUInt8(size >= 256 ? 0 : size, 1); // height
    entry.writeUInt8(0, 2); // palette colours
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // colour planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...images.map((image) => image.data)]);
}

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="0.85" cy="0" r="0.9">
      <stop offset="0" stop-color="#0c6b4f" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#0c6b4f" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0c0e0f"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <g transform="translate(80 80) scale(2.5)">
    <rect width="34" height="32" rx="8" fill="${ACCENT}"/>${monogram()}
  </g>
  <text x="80" y="300" font-family="${font}" font-size="76" font-weight="700" fill="#ecedee" letter-spacing="-2">Matthew Oluwajuwon</text>
  <text x="80" y="366" font-family="${font}" font-size="40" font-weight="500" fill="#2e9470" letter-spacing="-0.5">Senior Full-Stack Engineer</text>
  <text x="80" y="430" font-family="${font}" font-size="28" fill="#a3a8ae">Fintech · AI Products · React / Node.js</text>
  <line x1="80" y1="510" x2="1120" y2="510" stroke="#24282b" stroke-width="2"/>
  <text x="80" y="560" font-family="${font}" font-size="24" fill="#8a9096">Lagos, Nigeria · Open to remote &amp; relocation · Contract or full-time</text>
</svg>`;

// Browser tab icon: 16, 32 and 48px in one file.
const icoSizes = [16, 32, 48];
const icoImages = await Promise.all(icoSizes.map(async (size) => ({ size, data: await roundFace(size) })));
await writeFile(file('favicon.ico'), toIco(icoImages));

// Larger icon for high-density screens, Android and Google search results.
await writeFile(file('icon-192.png'), await roundFace(192));

// iOS home-screen icon: square and opaque (iOS rounds the corners itself).
await sharp(PHOTO).extract(FACE).resize(180, 180).png({ palette: true, quality: 90, effort: 10 }).toFile(file('apple-touch-icon.png'));

await sharp(Buffer.from(ogSvg)).png({ compressionLevel: 9 }).toFile(file('og.png'));

console.log('Generated public/og.png, favicon.ico, icon-192.png and apple-touch-icon.png');
