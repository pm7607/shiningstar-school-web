/**
 * Asset pipeline for the Shining Star School website.
 *
 * Reads the ORIGINAL school photographs from `images,videos/` and `logo/`
 * (never modified, renamed or deleted) and writes web-optimised WebP copies
 * into `public/images/<category>/`, plus a manifest with dimensions and blur
 * placeholders at `src/data/images.generated.json`.
 *
 * Run with: npm run assets
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "images,videos");
const LOGO = path.join(ROOT, "logo");
const OUT = path.join(ROOT, "public", "images");
const MANIFEST = path.join(ROOT, "src", "data", "images.generated.json");

/** crop: fraction of the image to trim from the bottom (removes camera date watermarks). */
const PHOTOS = [
  // School / campus
  ["school/building-front", "file_0000000042cc71fab252f1bdf7fc4338.png"],
  ["school/building-entrance", "file_0000000078d871fabfc1b2cd2f539a42.png"],
  ["school/campus-lawn", "IMG_20260323_092712.jpg", { cropBottom: 0.08 }],
  ["school/school-buses", "IMG-20260311-WA0016.jpg", { cropBottom: 0.14 }],
  // Facilities / classrooms
  ["facilities/classroom-primary", "IMG_20260323_093556.jpg", { cropBottom: 0.08 }],
  ["facilities/classroom-primary-2", "IMG_20260323_093557.jpg", { cropBottom: 0.08 }],
  ["facilities/classroom-middle", "IMG_20260323_094423.jpg", { cropBottom: 0.08 }],
  ["facilities/classroom-middle-2", "IMG_20260323_094423_1.jpg", { cropBottom: 0.08 }],
  ["facilities/classroom-upper", "IMG_20260323_094845.jpg", { cropBottom: 0.08 }],
  ["facilities/classroom-upper-2", "IMG_20260323_094906.jpg", { cropBottom: 0.08 }],
  ["facilities/classroom-secondary", "IMG_20260323_095256.jpg", { cropBottom: 0.08 }],
  ["facilities/classroom-secondary-2", "IMG_20260323_095414.jpg", { cropBottom: 0.08 }],
  ["facilities/smart-classroom", "IMG_20260323_120041.jpg", { cropBottom: 0.08 }],
  // Activities & sports
  ["activities/archery", "IMG-20260325-WA0012.jpg"],
  ["activities/archery-karate", "IMG-20260325-WA0016.jpg"],
  ["activities/karate-team", "IMG-20260325-WA0024.jpg"],
  ["activities/karate-practice", "IMG-20260325-WA0026.jpg"],
  ["activities/karate-stance", "IMG-20260325-WA0028.jpg"],
  ["activities/volleyball-team", "IMG-20260325-WA0182.jpg"],
  ["activities/volleyball-team-2", "IMG-20260325-WA0183.jpg"],
  ["activities/sports-group", "IMG-20260325-WA0229.jpg"],
  ["activities/girls-team", "IMG-20260325-WA0232.jpg"],
  ["activities/boys-team", "IMG-20260325-WA0233.jpg"],
  ["activities/award-ceremony", "IMG-20260325-WA0064.jpg"],
  // Achievements (school-published posters & press)
  ["achievements/dlss-group", "IMG-20260325-WA0079.jpg"],
  ["achievements/elocution-first-prize", "IMG-20260924-WA0003.jpg"],
  ["achievements/science-press-1", "IMG-20260923-WA0000.jpg"],
  ["achievements/science-press-2", "IMG-20260922-WA0007.jpg"],
  ["achievements/dlss-poster-01", "IMG-20260325-WA0045.jpg"],
  ["achievements/dlss-poster-02", "IMG-20260325-WA0046.jpg"],
  ["achievements/dlss-poster-03", "IMG-20260325-WA0047.jpg"],
  ["achievements/dlss-poster-04", "IMG-20260325-WA0048.jpg"],
  ["achievements/dlss-poster-05", "IMG-20260325-WA0049.jpg"],
  ["achievements/dlss-poster-06", "IMG-20260325-WA0050.jpg"],
  ["achievements/dlss-poster-07", "IMG-20260325-WA0052.jpg"],
  ["achievements/dlss-poster-08", "IMG-20260325-WA0053.jpg"],
  ["achievements/dlss-poster-09", "IMG-20260325-WA0054.jpg"],
  ["achievements/dlss-poster-10", "IMG-20260325-WA0055.jpg"],
  ["achievements/dlss-poster-11", "IMG-20260325-WA0059.jpg"],
];

const MAX = 2000;
const manifest = {};

async function processPhoto(id, file, opts = {}) {
  const input = path.join(SRC, file);
  if (!fs.existsSync(input)) {
    console.warn("missing", file);
    return;
  }
  const outFile = path.join(OUT, `${id}.webp`);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });

  let img = sharp(input, { limitInputPixels: false }).rotate();
  const meta = await sharp(await img.clone().toBuffer()).metadata();
  if (opts.cropBottom) {
    img = img.extract({
      left: 0,
      top: 0,
      width: meta.width,
      height: Math.round(meta.height * (1 - opts.cropBottom)),
    });
  }
  const buf = await img
    .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
    .toBuffer();
  const info = await sharp(buf).webp({ quality: 82, effort: 5 }).toFile(outFile);
  const blur = await sharp(buf).resize(16, 16, { fit: "inside" }).webp({ quality: 40 }).toBuffer();
  manifest[id] = {
    src: `/images/${id}.webp`,
    width: info.width,
    height: info.height,
    blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
  };
  console.log("✓", id, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)}KB`);
}

async function processLogo() {
  const src = path.join(LOGO, "newlogo.png");
  const dir = path.join(OUT, "logo");
  fs.mkdirSync(dir, { recursive: true });
  const trimmed = await sharp(src).trim().toBuffer();
  const t = await sharp(trimmed).png({ compressionLevel: 9 }).toFile(path.join(dir, "logo.png"));
  await sharp(trimmed).webp({ quality: 92, alphaQuality: 100 }).toFile(path.join(dir, "logo.webp"));
  manifest["logo/logo"] = { src: "/images/logo/logo.webp", width: t.width, height: t.height, blurDataURL: "" };

  // Light variant for dark backgrounds (navbar over the hero, footer, mobile menu):
  // the navy wordmark and star outline are recoloured to white.
  const { data, info } = await sharp(trimmed).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const light = Buffer.from(data);
  for (let i = 0; i < light.length; i += 4) {
    const [r, g, b, a] = [light[i], light[i + 1], light[i + 2], light[i + 3]];
    if (a && b > r + 25 && b >= g && Math.max(r, g, b) < 200) light[i] = light[i + 1] = light[i + 2] = 255;
  }
  await sharp(light, { raw: info }).webp({ quality: 92, alphaQuality: 100 }).toFile(path.join(dir, "logo-light.webp"));

  // App icons: full mark on a white rounded tile.
  const appDir = path.join(ROOT, "src", "app");
  for (const [name, size] of [["icon.png", 512], ["apple-icon.png", 180]]) {
    const pad = Math.round(size * 0.08);
    const mark = await sharp(trimmed)
      .resize(size - pad * 2, size - pad * 2, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .toBuffer();
    await sharp({ create: { width: size, height: size, channels: 4, background: "#ffffff" } })
      .composite([{ input: mark, gravity: "center" }])
      .png()
      .toFile(path.join(appDir, name));
  }
  console.log("✓ logo + icons");
}

async function processOgImage() {
  // 1200x630 social preview from the school building photograph.
  const out = path.join(ROOT, "src", "app", "opengraph-image.jpg");
  await sharp(path.join(SRC, "file_0000000042cc71fab252f1bdf7fc4338.png"))
    .resize(1200, 630, { fit: "cover", position: "centre" })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(out);
  console.log("✓ opengraph image");
}

fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
fs.mkdirSync(path.join(ROOT, "src", "app"), { recursive: true });
for (const [id, file, opts] of PHOTOS) await processPhoto(id, file, opts);
await processLogo();
await processOgImage();

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(`Wrote ${Object.keys(manifest).length} entries`);
