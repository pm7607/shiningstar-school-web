import type { Metadata } from "next";
import { gallery, galleryCategories } from "@/data/assets";
import { getUploadedPhotos } from "@/data/uploaded-photos";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { Reveal } from "@/components/ui/Reveal";
import { Accent } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Gallery – Campus, Classrooms, Sports & Achievements",
  description: "Photographs of Shining Star School, Sarvaniya: the campus, classrooms, sports and activities, and student achievements.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  // New uploads (public/photos/<category>/) first, then the curated set.
  const uploaded = await getUploadedPhotos();
  const items = [...uploaded, ...gallery];
  const categories = [...galleryCategories, ...new Set(uploaded.map((u) => u.category))].filter((c, i, all) => all.indexOf(c) === i);
  return (
    <>
      <header className="relative overflow-hidden bg-ivory pt-32 pb-10 sm:pt-40">
        <div aria-hidden="true" className="absolute -top-40 -right-40 size-[36rem] rounded-full bg-sky-100 blur-3xl" />
        <Reveal className="container-x relative">
          <p className="eyebrow mb-5 flex items-center gap-3 text-royal">
            <span className="inline-block h-px w-8 bg-royal" aria-hidden="true" />
            Gallery
          </p>
          <h1 className="display-xl max-w-4xl">
            Life at <Accent className="text-royal">Shining Star.</Accent>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink-soft">
            Real moments from our campus – classrooms, sports, competitions and the achievements of our students.
          </p>
        </Reveal>
      </header>
      <section aria-label="Photo gallery" className="bg-ivory pb-24 sm:pb-32">
        <div className="container-x">
          <GalleryGrid items={items} categories={categories} />
        </div>
      </section>
    </>
  );
}
