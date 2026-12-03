import type { Metadata } from "next";
import { Trophy } from "lucide-react";
import { achievements, celebrations, sports } from "@/data/content";
import { dlssPosters, img } from "@/data/assets";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, Accent } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Activities & Events – Sports, Competitions & Achievements",
  description:
    "Karate, archery, volleyball, competitions and celebrations at Shining Star School, Kalavad – including district-level science and elocution achievements and DLSS selections.",
  alternates: { canonical: "/activities" },
};

export default function ActivitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Activities & events"
        title={
          <>
            Where confidence is <Accent className="text-leaf">built by doing.</Accent>
          </>
        }
        intro="The school focuses not only on academics but also on sports and cultural activities – giving students opportunities to participate and develop new skills."
        image={img("activities/sports-group")}
      />

      {/* Sports – editorial rows */}
      <section aria-labelledby="sports-title" className="section-y bg-ivory pt-8">
        <div className="container-x">
          <SectionHeading
            eyebrow="Sports & training"
            title={
              <span id="sports-title">
                On the field, <Accent className="text-royal">every day.</Accent>
              </span>
            }
          />
          <div className="mt-16 space-y-20">
            {sports.map((s, i) => (
              <article key={s.name} className="grid items-end gap-6 lg:grid-cols-12">
                <Reveal className={`lg:col-span-4 ${i % 2 ? "lg:order-3" : ""}`}>
                  <span className="font-display text-sm font-bold tracking-widest text-royal">0{i + 1}</span>
                  <h3 className="display-md mt-3">{s.name}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-ink-soft">{s.text}</p>
                </Reveal>
                <Reveal delay={0.08} className="lg:col-span-5">
                  <Photo image={s.images[0]} sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/3] rounded-[2rem] shadow-soft" imgClassName="transition-transform duration-700 hover:scale-105" />
                </Reveal>
                <Reveal delay={0.16} className={`lg:col-span-3 ${i % 2 ? "lg:order-first" : ""}`}>
                  <Photo image={s.images[1]} sizes="(min-width:1024px) 25vw, 100vw" className="aspect-[3/4] rounded-[2rem] shadow-soft" imgClassName="object-top transition-transform duration-700 hover:scale-105" />
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Competitions & achievements */}
      <section aria-labelledby="achievements-title" className="grain section-y relative overflow-hidden bg-royal-900 text-white">
        <div className="container-x relative">
          <SectionHeading
            tone="dark"
            eyebrow="Competitions & achievements"
            title={
              <span id="achievements-title">
                Proud moments for our <Accent className="text-gold">students.</Accent>
              </span>
            }
            intro="Recognition earned by our students, as celebrated in the school's announcements and local newspaper coverage."
          />
          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {achievements.map((a, i) => (
              <Reveal as="article" key={a.key} delay={i * 0.1} className="flex flex-col overflow-hidden rounded-[2rem] bg-white/6 ring-1 ring-white/12">
                <Photo image={a.image} sizes="(min-width:1024px) 30vw, 100vw" className="aspect-[4/5] bg-white" imgClassName="object-top" />
                <div className="p-7">
                  <span className="inline-flex items-center gap-2 rounded-full bg-gold px-3 py-1 text-xs font-bold tracking-wider text-ink uppercase">
                    <Trophy className="size-3.5" aria-hidden="true" /> {a.label}
                  </span>
                  <h3 className="mt-5 font-display text-2xl leading-snug font-semibold">{a.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/70">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DLSS wall */}
      <section aria-labelledby="dlss-title" className="section-y overflow-hidden bg-ivory">
        <div className="container-x">
          <SectionHeading
            eyebrow="DLSS selections"
            title={
              <span id="dlss-title">
                Selected for the District Level <Accent className="text-royal">Sport School.</Accent>
              </span>
            }
            intro="Posters published by the school celebrating students selected for the DLSS in Jamnagar district – each one the pride of their family and village."
          />
        </div>
        <ul className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[max(1.25rem,calc((100vw-82rem)/2+3rem))] pb-4" aria-label="DLSS selection posters" tabIndex={0}>
          {[img("achievements/dlss-group"), ...dlssPosters].map((p, i) => (
            <li key={p.id} className="w-[62vw] shrink-0 snap-start sm:w-[22rem]">
              <Reveal delay={Math.min(i, 4) * 0.05}>
                <Photo image={p} sizes="(min-width:640px) 22rem, 62vw" className="aspect-[2/3] rounded-[1.5rem] bg-white shadow-soft" imgClassName="object-top" />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Celebrations */}
      <section aria-labelledby="celebrations-title" className="bg-ivory pb-24 sm:pb-32">
        <div className="container-x">
          <Reveal className="rounded-[2.5rem] bg-leaf-100 p-9 sm:p-14">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="eyebrow text-leaf">Celebrations</p>
                <h2 id="celebrations-title" className="display-md mt-3">Celebrating together as one school family.</h2>
              </div>
              <ul className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
                {celebrations.map((c) => (
                  <li key={c} className="rounded-2xl bg-white p-6 font-display text-xl font-semibold shadow-soft">{c}</li>
                ))}
              </ul>
            </div>
            <ButtonLink href="/gallery" variant="ghost" className="mt-10">Browse the gallery</ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
