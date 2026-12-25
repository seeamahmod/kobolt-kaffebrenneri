// node scripts/prepare-images.mjs <originals folder>
// Turns the original photos into WebP in src/assets/img (full size plus a phone size) and writes the size manifest.
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const from = process.argv[2];
if (!from) throw new Error("Pass the folder with the original photos");
const out = fileURLToPath(new URL("../src/assets/img/", import.meta.url));
const PHONE = 860;

/** Outline of the bag in each photo, on an 800 px wide canvas, a few pixels generous. */
const outline = {
  white: "265,174 513,181 517,232 527,280 548,375 544,700 440,738 313,742 233,718 234,400 244,320 266,208",
  pale: "164,240 409,221 419,283 427,330 443,405 443,722 208,764 144,713 144,395 166,300 162,285",
};

/** True when a pixel inside the generous outline is bag paper and not background or beans. */
const isPaper = {
  white: (r, g, b) => r - b < 14 && b - r < 38,
  pale: (r, g, b) => b - r > 3,
};

/** Dyes the paper of a photographed bag. Beans and mug keep their own colour. */
async function dyeBag(file, shape, dye) {
  const img = sharp(file).removeAlpha();
  const { width, height } = await img.metadata();
  const px = await img.raw().toBuffer();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="${width}" height="${height}"><rect width="800" height="1000"/><polygon points="${outline[shape]}" fill="#fff"/></svg>`;
  const area = await sharp(Buffer.from(svg)).toColourspace("b-w").raw().toBuffer();
  const paper = Buffer.alloc(area.length);
  for (let i = 0, p = 0; i < area.length; i++, p += 3) paper[i] = area[i] > 128 && isPaper[shape](px[p], px[p + 1], px[p + 2]) ? 255 : 0;
  // The median closes pinholes in the paper, the small blur softens the edge.
  const mask = await sharp(paper, { raw: { width, height, channels: 1 } }).median(5).blur(0.8).toColourspace("b-w").raw().toBuffer();
  const lift = shape === "pale" ? 1.12 : 1.02;
  for (let i = 0, p = 0; i < mask.length; i++, p += 3) {
    const a = mask[i] / 255;
    if (!a) continue;
    const light = (0.3 * px[p] + 0.59 * px[p + 1] + 0.11 * px[p + 2]) * lift;
    dye.forEach((c, k) => {
      px[p + k] = Math.min(255, px[p + k] * (1 - a) + light * c * a);
    });
  }
  return sharp(px, { raw: { width, height, channels: 3 } });
}

const ramp = (v, from, to) => Math.min(1, Math.max(0, (v - from) / (to - from)));

/** Lettering on props, as [left, top, width, height]. It is painted over with the surface around it. */
function eraseLettering(px, width, [left, top, w, h], reach, darker) {
  const copy = Buffer.from(px);
  const lum = (p) => 0.3 * copy[p] + 0.59 * copy[p + 1] + 0.11 * copy[p + 2];
  for (let y = top; y < top + h; y++)
    for (let x = left; x < left + w; x++) {
      const near = [];
      for (let dy = -reach; dy <= reach; dy += 4) for (let dx = -reach; dx <= reach; dx += 4) near.push(((y + dy) * width + x + dx) * 3);
      near.sort((m, n) => lum(m) - lum(n));
      const pick = near.slice(Math.floor(near.length * (darker ? 0.6 : 0.2)), Math.floor(near.length * (darker ? 0.85 : 0.45)));
      const edge = Math.min(x - left, left + w - x, y - top, top + h - y);
      const a = Math.min(1, edge / 14);
      for (let k = 0; k < 3; k++) px[(y * width + x) * 3 + k] = copy[(y * width + x) * 3 + k] * (1 - a) + (pick.reduce((t, p) => t + copy[p + k], 0) / pick.length) * a;
    }
}

/** Turns orange ceramics cobalt so extra photos share the brand's colour. */
async function orangeToCobalt(file, inside, lettering = []) {
  const img = sharp(file).removeAlpha();
  const { width, height } = await img.metadata();
  const px = await img.raw().toBuffer();
  for (let i = 0, p = 0; p < px.length; i++, p += 3) {
    const [r, g, b] = [px[p], px[p + 1], px[p + 2]];
    if (r <= g || r <= b || !inside(i % width, Math.floor(i / width))) continue;
    const low = Math.min(g, b);
    const spread = r - low;
    const hue = (g - b) / spread;
    const a = ramp(spread / r, 0.13, 0.32) * (1 - ramp(hue, 0.62, 0.74));
    if (!a) continue;
    [0.1, 0.24, 0.72].forEach((c, k) => {
      px[p + k] = px[p + k] * (1 - a) + (low + spread * c) * a;
    });
  }
  lettering.forEach(([box, reach, darker]) => eraseLettering(px, width, box, reach, darker));
  return sharp(px, { raw: { width, height, channels: 3 } });
}

const moka = (name) => orangeToCobalt(name, (x) => x > 2800);
const kit = (name) =>
  orangeToCobalt(name, (x, y) => (y > 2560 && x > 1450) || x > 2920, [
    [[1920, 3780, 430, 180], 44, true],
    [[1120, 2900, 340, 150], 44, true],
    [[80, 3670, 350, 180], 44, false],
  ]);

const at = (name) => join(from, name);
const photo = (name) => async () => sharp(at(name));
const crop = (name, left, top, size) => async () => sharp(at(name)).extract({ left, top, width: size, height: size });
const square = (open, left, top, size) => async () => (await open()).extract({ left, top, width: size, height: size });

const jobs = {
  hero: [photo("roaster.png"), 1536],
  // The original is 1536 wide. It fills the whole window, so it is enlarged once here instead of in the browser.
  cafe: [photo("cafe.png"), 2560],
  barista: [photo("barista.png"), 1024],
  hands: [photo("hands.png"), 1024],
  portrait: [photo("portrait.png"), 1024],
  aeropress: [photo("aeropress.png"), 1280],
  "french-press": [photo("french-press.png"), 1280],
  espresso: [photo("espresso.png"), 1280],
  "bag-white": [photo("bag-white.png"), 1024],
  "bag-pale": [photo("bag-pale.png"), 1024],
  "bag-black": [photo("bag-black.png"), 1024],
  "bag-cobalt": [() => dyeBag(at("bag-white.png"), "white", [0.27, 0.38, 0.76]), 1024],
  "bag-clay": [() => dyeBag(at("bag-white.png"), "white", [0.84, 0.6, 0.49]), 1024],
  "bag-sage": [() => dyeBag(at("bag-white.png"), "white", [0.66, 0.74, 0.63]), 1024],
  "bag-sand": [() => dyeBag(at("bag-pale.png"), "pale", [1, 0.9, 0.72]), 1024],
  "bag-rose": [() => dyeBag(at("bag-pale.png"), "pale", [0.98, 0.78, 0.76]), 1024],
  "bag-lilac": [() => dyeBag(at("bag-pale.png"), "pale", [0.8, 0.76, 0.95]), 1024],
  "gear-press": [crop("aeropress.png", 120, 10, 560), 860],
  "gear-server": [crop("aeropress.png", 690, 60, 560), 860],
  "gear-scale": [crop("aeropress.png", 360, 464, 560), 860],
  "gear-french-press": [crop("french-press.png", 10, 210, 620), 860],
  "gear-mug": [crop("bag-pale.png", 440, 620, 584), 860],
  "gear-kettle": [crop("barista.png", 0, 560, 540), 860],
  "gear-moka": [square(() => moka(at("moka.jpg")), 900, 100, 2900), 1000],
  "gear-dripper": [square(() => kit(at("v60-kit.jpg")), 1372, 2500, 1700), 1000],
  "gear-grinder": [square(() => kit(at("v60-kit.jpg")), 750, 1250, 2000), 1000],
  moka: [() => moka(at("moka.jpg")), 1400],
  "v60-kit": [async () => (await kit(at("v60-kit.jpg"))).extract({ left: 0, top: 1200, width: 3072, height: 3000 }), 1400],
  iced: [photo("iced.jpg"), 1400],
  cups: [photo("cups.jpg"), 1400],
  cortado: [photo("cortado.jpg"), 1400],
  portafilters: [photo("portafilters.jpg"), 1400],
  "origin-hands": [photo("origin-hands.png"), 1400],
  "barista-bar": [photo("barista-bar.png"), 1400],
};

await mkdir(out, { recursive: true });
const manifest = {};
for (const [name, [open, width]] of Object.entries(jobs)) {
  const full = await (await open()).resize({ width, kernel: "lanczos3" }).sharpen(name === "cafe" ? { sigma: 0.8 } : { sigma: 0.4 }).png().toBuffer();
  const info = await sharp(full).webp({ quality: 80 }).toFile(join(out, `${name}.webp`));
  if (width > PHONE) await sharp(full).resize({ width: PHONE }).webp({ quality: 76 }).toFile(join(out, `${name}-phone.webp`));
  manifest[name] = { width: info.width, height: info.height };
  console.log(name, info.width, info.height, Math.round(info.size / 1024) + " kB");
}
await writeFile(fileURLToPath(new URL("../src/data/image-manifest.json", import.meta.url)), JSON.stringify(manifest, null, 2) + "\n");
