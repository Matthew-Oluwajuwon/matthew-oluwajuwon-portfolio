/**
 * Generates the social preview image (public/og.jpg) and the favicons made from your photo.
 * Run with `npm run og` after changing your name, title or photo. Text comes from src/data/site.ts. The output is committed, so builds stay fast.
 */
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { site } from '../src/data/site.ts';

const out = new URL('../public/', import.meta.url);
const file = (name) => new URL(name, out).pathname;

const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";

/** Your photo, and a square crop of it framed tightly on your face for the small icons. */
const PHOTO = new URL('../src/assets/profile.jpg', import.meta.url).pathname;
const FACE = { left: 68, top: 55, width: 656, height: 656 }; // adjust if you replace the photo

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

const esc = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The title, split onto two lines at " & " so a long one still fits beside the photo. */
const roleLines = site.role.split(/ (?=& )/);
const [firstName, ...lastNames] = site.name.split(' ');

/*
 * Social preview (1200 × 630): details on the left, your photo on the right in the same ring as the hero,
 * over a faint grid. Saved as JPEG because a photo makes PNGs large, and chat apps drop big preview images.
 */
const PHOTO_SIZE = 340;
const CX = 930; // photo centre
const CY = 270;
const R = PHOTO_SIZE / 2;
const RING = R + 14; // ring radius: a gap, then the ring
const ringLength = 2 * Math.PI * RING;
const HEAD = (135 * Math.PI) / 180; // where the arc's dot sits: lower left, as in the hero's still state
const headX = CX + RING * Math.cos(HEAD);
const headY = CY + RING * Math.sin(HEAD);

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="${CX}" cy="${CY}" r="420" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#0c6b4f" stop-opacity="0.45"/>
      <stop offset="1" stop-color="#0c6b4f" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse">
      <path d="M44 0H0V44" fill="none" stroke="#ffffff" stroke-opacity="0.07" stroke-width="1"/>
    </pattern>
    <radialGradient id="gridFade" cx="${CX}" cy="${CY}" r="520" gradientUnits="userSpaceOnUse">
      <stop offset="0.15" stop-color="#fff" stop-opacity="1"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
    <mask id="gridMask"><rect width="1200" height="630" fill="url(#gridFade)"/></mask>
    <linearGradient id="arc" gradientUnits="userSpaceOnUse" x1="${CX + RING}" y1="${CY - 40}" x2="${headX}" y2="${headY}">
      <stop offset="0" stop-color="#2e9470" stop-opacity="0"/>
      <stop offset="1" stop-color="#2e9470" stop-opacity="1"/>
    </linearGradient>
    <filter id="soft" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="6"/></filter>
  </defs>

  <rect width="1200" height="630" fill="#0c0e0f"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect width="1200" height="630" fill="url(#grid)" mask="url(#gridMask)"/>

  <!-- Ring: faint full circle, a green arc fading in towards a glowing dot. -->
  <circle cx="${CX}" cy="${CY}" r="${R + 1}" fill="#0c0e0f" stroke="#24282b" stroke-width="2"/>
  <circle cx="${CX}" cy="${CY}" r="${RING}" fill="none" stroke="#ffffff" stroke-opacity="0.12" stroke-width="4"/>
  <circle cx="${CX}" cy="${CY}" r="${RING}" fill="none" stroke="url(#arc)" stroke-width="4" stroke-linecap="round"
    stroke-dasharray="${(ringLength * 0.4).toFixed(1)} ${ringLength.toFixed(1)}" transform="rotate(-9 ${CX} ${CY})"/>
  <circle cx="${headX.toFixed(1)}" cy="${headY.toFixed(1)}" r="14" fill="#2e9470" opacity="0.55" filter="url(#soft)"/>
  <circle cx="${headX.toFixed(1)}" cy="${headY.toFixed(1)}" r="7" fill="#2e9470"/>

  <!-- Details -->
  <rect x="80" y="86" width="372" height="44" rx="22" fill="#ffffff" fill-opacity="0.04" stroke="#24282b" stroke-width="2"/>
  <circle cx="106" cy="108" r="6" fill="#2e9470"/>
  <text x="124" y="115" font-family="${font}" font-size="20" fill="#a3a8ae">${esc(site.openTo)}</text>
  <text x="80" y="232" font-family="${font}" font-size="82" font-weight="700" fill="#ecedee" letter-spacing="-2.5">${esc(firstName)}</text>
  <text x="80" y="318" font-family="${font}" font-size="82" font-weight="700" fill="#ecedee" letter-spacing="-2.5">${esc(lastNames.join(' '))}</text>
  ${roleLines
    .map(
      (line, i) =>
        `<text x="80" y="${382 + i * 48}" font-family="${font}" font-size="38" font-weight="500" fill="#2e9470" letter-spacing="-0.5">${esc(line)}</text>`,
    )
    .join('\n  ')}
  <line x1="80" y1="510" x2="1120" y2="510" stroke="#24282b" stroke-width="2"/>
  <text x="80" y="560" font-family="${font}" font-size="24" fill="#8a9096">Lagos, Nigeria · Remote or relocation · ${esc(site.engagement)}</text>
</svg>`;

/** Your photo as a circle, for the preview. */
const roundPhoto = await sharp(PHOTO)
  .resize(PHOTO_SIZE, PHOTO_SIZE)
  .composite([{ input: circleMask(PHOTO_SIZE), blend: 'dest-in' }])
  .png()
  .toBuffer();

// Browser tab icon: 16, 32 and 48px in one file.
const icoSizes = [16, 32, 48];
const icoImages = await Promise.all(icoSizes.map(async (size) => ({ size, data: await roundFace(size) })));
await writeFile(file('favicon.ico'), toIco(icoImages));

// Larger icon for high-density screens, Android and Google search results.
await writeFile(file('icon-192.png'), await roundFace(192));

// iOS home-screen icon: square and opaque (iOS rounds the corners itself).
await sharp(PHOTO).extract(FACE).resize(180, 180).png({ palette: true, quality: 90, effort: 10 }).toFile(file('apple-touch-icon.png'));

await sharp(Buffer.from(ogSvg))
  .composite([{ input: roundPhoto, left: CX - R, top: CY - R }])
  .flatten({ background: '#0c0e0f' })
  .jpeg({ quality: 86, chromaSubsampling: '4:4:4', mozjpeg: true })
  .toFile(file('og.jpg'));

console.log('Generated public/og.jpg, favicon.ico, icon-192.png and apple-touch-icon.png');
