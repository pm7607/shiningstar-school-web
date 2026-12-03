import { academicLevels, higherSecondary } from "@/data/content";
import { site } from "@/data/site";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, Accent } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";

const TONES = {
  gold: "bg-gold text-ink",
  sky: "bg-sky text-white",
  leaf: "bg-leaf text-white",
  royal: "bg-royal text-white",
};

/** Courses presented as ascending steps – the student's journey through the school. */
export function Courses() {
  return (
    <section aria-labelledby="courses-title" className="section-y relative overflow-hidden bg-sky-50">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Courses & sections"
            title={
              <span id="courses-title">
                One journey, <Accent className="text-royal">step by step.</Accent>
              </span>
            }
            intro={`Three sections from Standard 1 to 10, in English and Gujarati medium, following the ${site.board} curriculum.`}
          />
          <Reveal className="flex flex-wrap gap-2 lg:mb-2 lg:justify-end">
            {site.mediums.map((m) => (
              <span key={m} className="rounded-full border border-royal/20 bg-white px-4 py-2 text-sm font-bold text-royal">{m}</span>
            ))}
            <span className="rounded-full bg-royal px-4 py-2 text-sm font-bold text-white">GSEB</span>
          </Reveal>
        </div>

        <ol className="mt-16 grid items-end gap-6 md:grid-cols-3">
          {academicLevels.map((l, i) => (
            <Reveal as="li" key={l.key} delay={i * 0.12} className="group">
              <div className="relative z-10 overflow-hidden rounded-[2rem] bg-white shadow-[0_1px_2px_rgba(13,27,75,0.05),0_10px_24px_-14px_rgba(13,27,75,0.22)] ring-1 ring-ink/5 transition-shadow duration-500 hover:shadow-[0_2px_4px_rgba(13,27,75,0.06),0_18px_36px_-16px_rgba(13,27,75,0.3)]">
                <Photo image={l.image} sizes="(min-width:768px) 30vw, 100vw" className="aspect-[4/3]" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                <div className="p-7">
                  <div className="flex items-center justify-between">
                    <span className={`rounded-full px-3 py-1 text-xs font-bold tracking-wider uppercase ${TONES[l.tone]}`}>{l.standards}</span>
                    <span className="font-display text-5xl font-bold tracking-tighter text-ink/10">
                      {l.range[0]}–{l.range[1]}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight">{l.name}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{l.text}</p>
                </div>
              </div>
              {/* step block that grows with each section – tucked under the card so the card stands on it */}
              <div
                aria-hidden="true"
                className="-mt-8 hidden rounded-b-[2rem] bg-gradient-to-b from-royal/12 to-royal/[0.05] ring-1 ring-royal/10 ring-inset md:block"
                style={{ height: `${(i + 1) * 1.6 + 2}rem` }}
              />
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-10 flex flex-col gap-6 rounded-[2rem] border border-royal/15 bg-white/70 p-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow text-royal">{higherSecondary.standards}</p>
            <p className="mt-2 font-display text-xl font-semibold">{higherSecondary.name}</p>
            <p className="mt-1 text-ink-soft">{higherSecondary.text}</p>
          </div>
          <ButtonLink href="/academics" className="shrink-0">Academics</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
