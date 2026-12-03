import type { Metadata } from "next";
import { facilities } from "@/data/content";
import { img } from "@/data/assets";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { FacilityIcon } from "@/components/ui/FacilityIcon";
import { Accent } from "@/components/ui/SectionHeading";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";

export const metadata: Metadata = {
  title: "Facilities – Smart Classrooms, Computer Lab, Library, Playground, Transport & CCTV",
  description:
    "Facilities at Shining Star School, Sarvaniya: smart classrooms, computer laboratory, library, playground, school bus transportation and CCTV security.",
  alternates: { canonical: "/facilities" },
};

/** Extra real photographs shown alongside a facility. */
const EXTRA = {
  "smart-classrooms": [img("facilities/classroom-primary-2"), img("facilities/classroom-middle")],
  playground: [img("activities/volleyball-team-2"), img("activities/karate-practice")],
  transport: [],
} as const;

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Facilities"
        title={
          <>
            Spaces designed for <Accent className="text-royal">learning and growing.</Accent>
          </>
        }
        intro="Smart classrooms, a computer lab, library, playground and safe transportation support effective learning and overall student development – with CCTV security across a caring campus."
        image={img("school/building-entrance")}
      />

      {/* Quick index */}
      <nav aria-label="Facilities" className="sticky top-[5.75rem] z-30 sm:top-[7.5rem] border-y border-line bg-ivory/85 backdrop-blur-lg">
        <ul className="container-x no-scrollbar flex gap-2 overflow-x-auto py-3">
          {facilities.map((f) => (
            <li key={f.key} className="shrink-0">
              <a href={`#${f.key}`} className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-ink-soft transition hover:bg-white hover:text-royal">
                <FacilityIcon name={f.icon} className="size-4" /> {f.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="bg-ivory">
        {facilities.map((f, i) => {
          const extra = (EXTRA as Record<string, readonly ReturnType<typeof img>[]>)[f.key] ?? [];
          return (
            <section key={f.key} id={f.key} aria-labelledby={`${f.key}-title`} className="section-y scroll-mt-20 border-b sm:scroll-mt-28 border-line last:border-0">
              <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
                <Reveal className={`lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
                  <span className="font-display text-sm font-bold tracking-widest text-royal">0{i + 1} / 0{facilities.length}</span>
                  <div className="mt-6 grid size-16 place-items-center rounded-2xl bg-royal text-gold">
                    <FacilityIcon name={f.icon} className="size-8" />
                  </div>
                  <h2 id={`${f.key}-title`} className="display-md mt-6">{f.name}</h2>
                  <p className="mt-5 text-lg leading-relaxed text-ink-soft">{f.text}</p>
                </Reveal>

                <Reveal delay={0.1} className="lg:col-span-7">
                  {f.image ? (
                    <div className="grid grid-cols-2 gap-4">
                      <Photo
                        image={f.image}
                        sizes="(min-width:1024px) 55vw, 100vw"
                        className="col-span-2 aspect-[16/10] rounded-[2rem] shadow-lift"
                        imgClassName="transition-transform duration-[1.2s] hover:scale-105"
                      />
                      {extra.map((e) => (
                        <Photo key={e.id} image={e} sizes="(min-width:1024px) 27vw, 50vw" className="aspect-[4/3] rounded-[1.5rem]" />
                      ))}
                    </div>
                  ) : (
                    <FacilityPanel icon={f.icon} name={f.name} />
                  )}
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <AdmissionCTA />
    </>
  );
}

/** Typographic panel for facilities without a photograph yet (no stock or fake images). */
function FacilityPanel({ icon, name }: { icon: Parameters<typeof FacilityIcon>[0]["name"]; name: string }) {
  return (
    <div className="grain relative grid aspect-[16/10] place-items-center overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_25%_15%,#2c4fb8,#0d1b4b_70%)]">
      <div aria-hidden="true" className="absolute inset-0 opacity-15 [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:48px_48px]" />
      <div aria-hidden="true" className="absolute -right-16 -bottom-16 size-72 rounded-full bg-gold/25 blur-3xl" />
      <div className="relative flex flex-col items-center gap-6 text-center">
        <div className="grid size-36 place-items-center rounded-[2.25rem] bg-white/10 ring-1 ring-white/20 backdrop-blur sm:size-44">
          <FacilityIcon name={icon} className="size-16 text-gold sm:size-20" strokeWidth={1.3} />
        </div>
        <p className="font-display text-2xl font-semibold text-white sm:text-3xl">{name}</p>
      </div>
    </div>
  );
}
