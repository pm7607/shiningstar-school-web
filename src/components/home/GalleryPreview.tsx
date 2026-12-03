import Link from "next/link";
import { img, type ImageId } from "@/data/assets";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading, Accent } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";

const ROW: ImageId[] = [
  "school/building-front",
  "facilities/classroom-upper",
  "activities/karate-practice",
  "school/school-buses",
  "activities/boys-team",
  "facilities/classroom-middle",
  "activities/archery-karate",
  "achievements/dlss-group",
];

/** A slow, pausable marquee of real school photographs. */
export function GalleryPreview() {
  const items = ROW.map(img);
  return (
    <section aria-labelledby="gallery-title" className="section-y overflow-hidden bg-ivory">
      <div className="container-x flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Gallery"
          title={
            <span id="gallery-title">
              Moments from <Accent className="text-royal">our campus.</Accent>
            </span>
          }
        />
        <ButtonLink href="/gallery" variant="ghost" className="shrink-0">View full gallery</ButtonLink>
      </div>
      <div className="group mt-14 flex w-max gap-4 [--gap:1rem] motion-safe:animate-[marquee_60s_linear_infinite] hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
        {[...items, ...items].map((im, i) => (
          <Link
            key={`${im.id}-${i}`}
            href="/gallery"
            aria-hidden={i >= items.length ? true : undefined}
            tabIndex={i >= items.length ? -1 : undefined}
            className="block shrink-0"
          >
            <Photo
              image={im}
              sizes="(min-width:768px) 28vw, 70vw"
              className={`rounded-[1.5rem] ${im.height > im.width ? "aspect-[3/4] w-[44vw] sm:w-[19vw]" : "aspect-[4/3] w-[70vw] sm:w-[30vw]"} h-[16rem] sm:h-[22rem]`}
              imgClassName={`transition duration-700 hover:scale-105 ${im.height > im.width ? "object-top" : ""}`}
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
