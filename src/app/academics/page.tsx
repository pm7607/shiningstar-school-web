import type { Metadata } from "next";
import { BookOpen, ClipboardCheck, Languages } from "lucide-react";
import { academicLevels, higherSecondary } from "@/data/content";
import { about, site } from "@/data/site";
import { img } from "@/data/assets";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, Accent } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Academics – Standards 1 to 10, English & Gujarati Medium",
  description:
    "Primary (Std. 1–5), Upper Primary (Std. 6–8) and Secondary (Std. 9–10) education in English and Gujarati medium, following the GSEB curriculum at Shining Star School, Kalavad.",
  alternates: { canonical: "/academics" },
};

const ACCENT = { gold: "text-gold", sky: "text-sky", leaf: "text-leaf", royal: "text-royal" };
const BG = { gold: "bg-gold-100", sky: "bg-sky-100", leaf: "bg-leaf-100", royal: "bg-sky-100" };

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Academics"
        title={
          <>
            From first letters to the <Accent className="text-royal">Board exam.</Accent>
          </>
        }
        intro={`A clear path from Standard 1 to Standard 10 in English and Gujarati medium – both following the ${site.board} curriculum.`}
        image={img("facilities/classroom-upper-2")}
      >
        <ButtonLink href="#sections">View sections</ButtonLink>
        <ButtonLink href="/contact" variant="ghost">Admission enquiries</ButtonLink>
      </PageHero>

      {/* Standards ruler */}
      <section aria-label="Standards overview" className="bg-ivory pb-10">
        <div className="container-x">
          <Reveal>
            <ol className="grid grid-cols-10 overflow-hidden rounded-2xl text-center font-display text-lg font-bold sm:text-2xl">
              {Array.from({ length: 10 }, (_, i) => {
                const n = i + 1;
                const lvl = academicLevels.find((l) => n >= l.range[0] && n <= l.range[1])!;
                return (
                  <li key={n} className={`${BG[lvl.tone]} border-r border-white py-4 last:border-r-0 sm:py-6`}>
                    <span className="sr-only">Standard </span>
                    {n}
                  </li>
                );
              })}
            </ol>
            <div className="mt-3 grid grid-cols-10 text-[0.7rem] font-bold tracking-wider text-ink-soft uppercase sm:text-xs">
              <span className="col-span-5">Primary</span>
              <span className="col-span-3">Upper Primary</span>
              <span className="col-span-2">Secondary</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sections */}
      <section id="sections" aria-label="School sections" className="section-y bg-ivory">
        <div className="container-x space-y-24 sm:space-y-32">
          {academicLevels.map((l, i) => (
            <article key={l.key} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <Reveal className={`lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}>
                <Photo image={l.image} sizes="(min-width:1024px) 45vw, 100vw" className="aspect-[4/3] rounded-[2rem] shadow-lift" />
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-6">
                <p aria-hidden="true" className={`font-display text-7xl leading-none font-bold tracking-tighter sm:text-8xl ${ACCENT[l.tone]}`}>
                  {l.range[0]}–{l.range[1]}
                </p>
                <p className={`eyebrow mt-6 ${ACCENT[l.tone]}`}>{l.standards}</p>
                <h2 className="display-md mt-3">{l.name}</h2>
                <p className="mt-5 text-lg leading-relaxed text-ink-soft">{l.text}</p>
                <ul className="mt-7 flex flex-wrap gap-2">
                  {l.focus.map((f) => (
                    <li key={f} className={`rounded-full px-4 py-2 text-sm font-semibold ${BG[l.tone]}`}>{f}</li>
                  ))}
                </ul>
                <p className="mt-7 text-sm font-semibold text-ink-soft">Available in English Medium and Gujarati Medium · GSEB curriculum</p>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      {/* Mediums & board */}
      <section aria-labelledby="mediums-title" className="grain section-y relative overflow-hidden bg-royal-900 text-white">
        <div className="container-x relative">
          <SectionHeading
            tone="dark"
            eyebrow="Mediums & board"
            title={
              <span id="mediums-title">
                Two mediums. <Accent className="text-gold">One standard of quality.</Accent>
              </span>
            }
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              { icon: Languages, title: "English Medium", text: "Complete schooling from Standard 1 to 10 in English, following the GSEB curriculum.", reg: site.registration[1] },
              { icon: BookOpen, title: "Gujarati Medium", text: "Complete schooling from Standard 1 to 10 in Gujarati, following the GSEB curriculum.", reg: site.registration[0] },
              { icon: ClipboardCheck, title: "GSEB Affiliated", text: `Affiliated with the ${site.board}. Secondary students are prepared for the GSEB Board Examination.` },
            ].map((m, i) => (
              <Reveal key={m.title} delay={i * 0.08} className="rounded-[2rem] bg-white/6 p-8 ring-1 ring-white/12">
                <m.icon className="size-9 text-gold" aria-hidden="true" />
                <h3 className="mt-6 font-display text-2xl font-semibold">{m.title}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{m.text}</p>
                {"reg" in m && m.reg && (
                  <p className="mt-6 border-t border-white/10 pt-4 text-sm text-white/60">
                    Registration No. <span className="font-bold text-white tabular-nums">{m.reg.value}</span>
                  </p>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Higher secondary + admission */}
      <section aria-labelledby="hs-title" className="section-y bg-ivory">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <Reveal className="rounded-[2rem] bg-white p-9 shadow-soft sm:p-12">
            <p className="eyebrow text-royal">{higherSecondary.standards}</p>
            <h2 id="hs-title" className="display-md mt-3">{higherSecondary.name}</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{higherSecondary.text}</p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-[2rem] bg-gold p-9 sm:p-12">
            <p className="eyebrow text-ink/70">Admission process · Offline</p>
            <h2 className="display-md mt-3">Visit the school office</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/80">{about.admission}</p>
            <p className="mt-4 font-semibold">School timing: {site.timing}</p>
            <ButtonLink href="/contact" className="mt-8">Contact the school</ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
