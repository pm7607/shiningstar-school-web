/**
 * Auto-discovered gallery photos.
 *
 * Drop photos into `public/photos/<folder>/` and they appear on the Gallery page
 * automatically – no code changes needed. Each folder becomes a filter category:
 *
 *   public/photos/campus/            → "Campus"
 *   public/photos/classrooms/        → "Classrooms"
 *   public/photos/sports-activities/ → "Sports & Activities"
 *   public/photos/achievements/      → "Achievements"
 *   public/photos/annual-day-2026/   → "Annual Day 2026"   (any new folder = new category)
 *
 * Supported: .jpg .jpeg .png .webp .avif. Newest file names are shown first.
 * A descriptive file name (e.g. `annual-day-dance.jpg`) becomes the photo's caption.
 *
 * Runs on the server only: in `npm run dev` the folder is re-read on every page
 * refresh; in production it is read during `npm run build`.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import type { GalleryItem } from "./assets";

const ROOT = path.join(process.cwd(), "public", "photos");
const EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

/** Folder names that map to the site's existing category labels. */
const KNOWN: Record<string, string> = {
  campus: "Campus",
  school: "Campus",
  classrooms: "Classrooms",
  classroom: "Classrooms",
  facilities: "Classrooms",
  "sports-activities": "Sports & Activities",
  sports: "Sports & Activities",
  activities: "Sports & Activities",
  achievements: "Achievements",
};

function categoryFor(folder: string) {
  const key = folder.toLowerCase().trim();
  if (KNOWN[key]) return KNOWN[key];
  return key
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}

/** Camera / WhatsApp names like IMG-20260325-WA0012 say nothing useful. */
function altFor(file: string, category: string) {
  const name = path.parse(file).name;
  const words = name
    .replace(/\(\d+\)/g, "")
    .replace(/\b(img|dsc|dscn|pxl|vid|wa\d*|screenshot|whatsapp|image|photo)\b/gi, "")
    .replace(/[\d_\-.]+/g, " ")
    .trim();
  if (/[a-z]{3,}/i.test(words)) return words[0].toUpperCase() + words.slice(1).toLowerCase();
  return `${category} – photo from Shining Star School`;
}

async function describe(folder: string, file: string): Promise<GalleryItem | null> {
  const full = path.join(ROOT, folder, file);
  try {
    const meta = await sharp(full).metadata();
    if (!meta.width || !meta.height) return null;
    // Phone photos often store rotation in EXIF (orientation 5–8 = rotated 90°).
    const rotated = (meta.orientation ?? 1) >= 5;
    const blur = await sharp(full).rotate().resize(16, 16, { fit: "inside" }).webp({ quality: 40 }).toBuffer();
    const category = categoryFor(folder);
    return {
      id: `photos/${folder}/${file}`,
      src: `/photos/${encodeURIComponent(folder)}/${encodeURIComponent(file)}`,
      width: rotated ? meta.height : meta.width,
      height: rotated ? meta.width : meta.height,
      blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
      alt: altFor(file, category),
      category,
    };
  } catch (err) {
    console.warn(`[gallery] skipped unreadable photo ${folder}/${file}:`, (err as Error).message);
    return null;
  }
}

export async function getUploadedPhotos(): Promise<GalleryItem[]> {
  if (!fs.existsSync(ROOT)) return [];
  const folders = fs
    .readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith("."))
    .map((d) => d.name);

  const jobs = folders.flatMap((folder) =>
    fs
      .readdirSync(path.join(ROOT, folder))
      .filter((f) => EXT.has(path.extname(f).toLowerCase()) && !f.startsWith("."))
      .map((file) => describe(folder, file)),
  );
  const items = (await Promise.all(jobs)).filter((x): x is GalleryItem => x !== null);
  // Camera/WhatsApp names contain the date, so reverse name order ≈ newest first.
  return items.sort((a, b) => b.id.split("/").pop()!.localeCompare(a.id.split("/").pop()!, undefined, { numeric: true }));
}
