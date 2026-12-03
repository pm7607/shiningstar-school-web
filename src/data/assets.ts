/**
 * Centralised asset configuration.
 * Image files are generated from the original photographs by `npm run assets`
 * (see scripts/optimize-assets.mjs). Originals stay untouched in `images,videos/` and `logo/`.
 */
import generated from "./images.generated.json";

export type ImageId = keyof typeof generated;

export type SchoolImage = {
  id: ImageId;
  src: string;
  width: number;
  height: number;
  blurDataURL?: string;
  alt: string;
};

/** Built-in categories; folders in public/photos/ can add more (see uploaded-photos.ts). */
export type GalleryCategory = "Campus" | "Classrooms" | "Sports & Activities" | "Achievements" | (string & {});

export type GalleryItem = Omit<SchoolImage, "id"> & { id: string; category: GalleryCategory };

const ALT: Record<ImageId, string> = {
  "school/building-front": "Front view of the Shining Star School building with the school logo above the entrance",
  "school/building-entrance": "Shining Star School building facade and main entrance on a sunny day",
  "school/campus-lawn": "Green campus lawn lined with palm trees at Shining Star School",
  "school/school-buses": "Shining Star School buses parked on campus at sunrise",
  "facilities/classroom-primary": "Primary students in orange uniforms in a colourful classroom with a painted mural",
  "facilities/classroom-primary-2": "Young students seated at their desks in a bright primary classroom",
  "facilities/classroom-middle": "Students writing in their notebooks in a classroom with red desks",
  "facilities/classroom-middle-2": "Students attentively studying in a spacious classroom",
  "facilities/classroom-upper": "Upper primary students learning in a well-lit classroom",
  "facilities/classroom-upper-2": "Upper primary students at their desks during a lesson",
  "facilities/classroom-secondary": "Secondary students in green uniforms attending a class",
  "facilities/classroom-secondary-2": "Secondary section students focused on their studies",
  "facilities/smart-classroom": "Students watching a projected lesson in the smart classroom",
  "activities/archery": "Students practising archery on the school ground",
  "activities/archery-karate": "Students in karate uniforms practising archery outdoors",
  "activities/karate-team": "Karate students in white uniforms with yellow belts on the school field",
  "activities/karate-practice": "Two karate students practising on the school field",
  "activities/karate-stance": "A karate student aiming during an archery practice session",
  "activities/volleyball-team": "Shining Star School volleyball team with a volleyball on the court",
  "activities/volleyball-team-2": "Volleyball players and coaches on the outdoor court",
  "activities/sports-group": "Student athletes with their teachers under palm trees",
  "activities/girls-team": "Girls' sports team in school sportswear",
  "activities/boys-team": "Boys' sports team in school sportswear",
  "activities/award-ceremony": "Students receiving certificates and trophies at an award ceremony",
  "achievements/dlss-group": "Shining Star School students selected for the District Level Sport School (DLSS), Jamnagar",
  "achievements/elocution-first-prize": "Poster congratulating student Doga Vaidehi on first place in a cluster-level elocution competition",
  "achievements/science-press-1": "Newspaper clipping: Shining Star School student first in the district-level National Science Seminar",
  "achievements/science-press-2": "Newspaper report on the school's success at the district-level National Science Seminar",
  "achievements/dlss-poster-01": "Poster celebrating a student selected for DLSS, Jamnagar",
  "achievements/dlss-poster-02": "Poster celebrating a student selected for DLSS, Jamnagar",
  "achievements/dlss-poster-03": "Poster celebrating a student selected for DLSS, Jamnagar",
  "achievements/dlss-poster-04": "Poster celebrating a student selected for DLSS, Jamnagar",
  "achievements/dlss-poster-05": "Poster celebrating a student selected for DLSS, Jamnagar",
  "achievements/dlss-poster-06": "Poster celebrating a student selected for DLSS, Jamnagar",
  "achievements/dlss-poster-07": "Poster celebrating a student selected for DLSS, Jamnagar",
  "achievements/dlss-poster-08": "Poster celebrating a student selected for DLSS, Jamnagar",
  "achievements/dlss-poster-09": "Poster celebrating a student selected for DLSS, Jamnagar",
  "achievements/dlss-poster-10": "Poster celebrating a student selected for DLSS, Jamnagar",
  "achievements/dlss-poster-11": "Poster celebrating a student selected for DLSS, Jamnagar",
  "logo/logo": "Shining Star School logo",
};

export function img(id: ImageId): SchoolImage {
  const g = generated[id];
  return { id, ...g, blurDataURL: g.blurDataURL || undefined, alt: ALT[id] };
}

export const logo = img("logo/logo");

/** Ordered gallery with categories that the real photographs support. */
const GALLERY: [ImageId, GalleryCategory][] = [
  ["school/building-front", "Campus"],
  ["activities/karate-team", "Sports & Activities"],
  ["facilities/classroom-primary", "Classrooms"],
  ["achievements/dlss-group", "Achievements"],
  ["school/campus-lawn", "Campus"],
  ["activities/archery", "Sports & Activities"],
  ["facilities/smart-classroom", "Classrooms"],
  ["activities/volleyball-team", "Sports & Activities"],
  ["achievements/science-press-1", "Achievements"],
  ["facilities/classroom-secondary", "Classrooms"],
  ["school/school-buses", "Campus"],
  ["activities/award-ceremony", "Sports & Activities"],
  ["activities/girls-team", "Sports & Activities"],
  ["facilities/classroom-middle", "Classrooms"],
  ["achievements/elocution-first-prize", "Achievements"],
  ["activities/karate-practice", "Sports & Activities"],
  ["school/building-entrance", "Campus"],
  ["activities/boys-team", "Sports & Activities"],
  ["facilities/classroom-upper", "Classrooms"],
  ["activities/sports-group", "Sports & Activities"],
  ["achievements/science-press-2", "Achievements"],
  ["facilities/classroom-primary-2", "Classrooms"],
  ["activities/archery-karate", "Sports & Activities"],
  ["activities/volleyball-team-2", "Sports & Activities"],
  ["facilities/classroom-secondary-2", "Classrooms"],
  ["activities/karate-stance", "Sports & Activities"],
  ["facilities/classroom-upper-2", "Classrooms"],
  ["facilities/classroom-middle-2", "Classrooms"],
];

/** DLSS posters are spread through the gallery instead of being grouped at the end. */
const POSTERS = Array.from({ length: 11 }, (_, i) => `achievements/dlss-poster-${String(i + 1).padStart(2, "0")}` as ImageId);
const MIXED: [ImageId, GalleryCategory][] = [];
GALLERY.forEach((entry, i) => {
  MIXED.push(entry);
  if (i % 3 === 2 && POSTERS.length) MIXED.push([POSTERS.shift()!, "Achievements"]);
});
POSTERS.forEach((id) => MIXED.push([id, "Achievements"]));

export const gallery: GalleryItem[] = MIXED.map(([id, category]) => ({ ...img(id), category }));
export const galleryCategories: GalleryCategory[] = ["Campus", "Classrooms", "Sports & Activities", "Achievements"];

export const dlssPosters = Array.from({ length: 11 }, (_, i) =>
  img(`achievements/dlss-poster-${String(i + 1).padStart(2, "0")}` as ImageId),
);
