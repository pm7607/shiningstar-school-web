import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { facilities } from "@/data/content";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { FacilityIcon } from "@/components/ui/FacilityIcon";
import { SectionHeading, Accent } from "@/components/ui/SectionHeading";

/** Bento layout: facilities with real photographs get large tiles, the rest are typographic tiles. */
const LAYOUT: Record<string, string> = {
  "smart-classrooms": "md:col-span-4 md:row-span-2",
  "computer-lab": "md:col-span-2",
  library: "md:col-span-2",
  playground: "md:col-span-3 md:row-span-2",
  transport: "md:col-span-3 md:row-span-2",
  cctv: "md:col-span-6",
};

export function FacilitiesPreview() {
  return (
    <section aria-labelledby="facilities-title" className="section-y bg-ivory">
      <div className="container-x">
        <SectionHeading
          eyebrow="School facilities"
          title={
            <span id="facilities-title">
              Modern facilities, <Accent className="text-royal">thoughtfully</Accent> provided.
            </span>
          }
          intro="Everything a student needs to learn effectively, stay safe and grow – inside one campus at Sarvaniya."
        />

        <ul className="mt-14 grid auto-rows-[minmax(11rem,auto)] gap-4 md:grid-cols-6">
          {facilities.map((f, i) => (
            <Reveal as="li" key={f.key} delay={(i % 3) * 0.08} className={LAYOUT[f.key]}>
              <Link
                href={`/facilities#${f.key}`}
                className={`group relative flex h-full min-h-[13rem] flex-col justify-end overflow-hidden rounded-[1.75rem] p-6 transition-shadow duration-500 hover:shadow-lift sm:p-7 ${
                  f.image ? "text-white" : f.key === "cctv" ? "bg-royal text-white" : "bg-white text-ink ring-1 ring-line"
                }`}
              >
                {f.image && (
                  <>
                    <Photo image={f.image} sizes="(min-width:768px) 50vw, 100vw" className="!absolute inset-0" imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-royal-900/85 via-royal-900/25 to-transparent" />
                  </>
                )}
                <div className="relative flex items-end justify-between gap-4">
                  <div>
                    <span className={`mb-4 grid size-12 place-items-center rounded-2xl ${f.image ? "bg-white/15 backdrop-blur" : f.key === "cctv" ? "bg-white/10" : "bg-sky-100"}`}>
                      <FacilityIcon name={f.icon} className={`size-6 ${f.image || f.key === "cctv" ? "text-gold" : "text-royal"}`} />
                    </span>
                    <h3 className="font-display text-2xl font-semibold tracking-tight">{f.name}</h3>
                    <p className={`mt-2 max-w-md text-[0.95rem] leading-relaxed ${f.image || f.key === "cctv" ? "text-white/80" : "text-ink-soft"}`}>{f.text}</p>
                  </div>
                  <ArrowUpRight className="size-6 shrink-0 opacity-60 transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" aria-hidden="true" />
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
