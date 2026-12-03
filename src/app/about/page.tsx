import type { Metadata } from "next";
import { Compass, Heart, ShieldCheck, Sprout, Target } from "lucide-react";
import { about, site } from "@/data/site";
import { img } from "@/data/assets";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, Accent } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { AdmissionCTA } from "@/components/home/AdmissionCTA";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Established in 2014 at Sarvaniya, Kalavad (Shitla), Jamnagar, Shining Star School is a GSEB-affiliated school offering English and Gujarati medium education. Our vision, mission and journey.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={`About us · Since ${site.established}`}
        title={
          <>
            Shaping responsible citizens and <Accent className="text-royal">future leaders.</Accent>
          </>
        }
        intro={about.intro}
        image={img("school/building-front")}
      />

      {/* Philosophy statement */}
      <section aria-labelledby="philosophy-title" className="section-y bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow flex items-center gap-3 text-royal">
              <span className="inline-block h-px w-8 bg-royal" aria-hidden="true" />
              Our educational philosophy
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-8">
            <h2 id="philosophy-title" className="display-md text-ink">
              “We believe that education is the key to success, and every child deserves the <Accent className="text-royal">opportunity to shine.</Accent>”
            </h2>
            <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ink-soft">{about.philosophy}</p>
          </Reveal>
        </div>
      </section>

      {/* Vision & mission */}
      <section aria-label="Vision and mission" className="bg-white pb-24">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Reveal className="grain relative overflow-hidden rounded-[2rem] bg-royal p-9 text-white sm:p-12">
            <Compass className="size-10 text-gold" aria-hidden="true" />
            <h2 className="mt-8 eyebrow text-white/60">Our vision</h2>
            <p className="mt-4 font-display text-2xl leading-snug font-medium tracking-tight sm:text-3xl">{about.vision}</p>
          </Reveal>
          <Reveal delay={0.1} className="relative overflow-hidden rounded-[2rem] bg-gold p-9 text-ink sm:p-12">
            <Target className="size-10 text-royal" aria-hidden="true" />
            <h2 className="mt-8 eyebrow text-ink/60">Our mission</h2>
            <p className="mt-4 font-display text-2xl leading-snug font-medium tracking-tight sm:text-3xl">{about.mission}</p>
          </Reveal>
        </div>
      </section>

      {/* Approach: academics, development, environment */}
      <section aria-labelledby="approach-title" className="section-y bg-ivory">
        <div className="container-x">
          <SectionHeading
            eyebrow="How we teach and care"
            title={
              <span id="approach-title">
                Academic approach, development <Accent className="text-royal">&amp; environment.</Accent>
              </span>
            }
          />
          <div className="mt-16 grid gap-y-16 lg:grid-cols-12 lg:gap-x-16">
            <Reveal className="lg:col-span-6">
              <Photo image={img("facilities/classroom-secondary")} sizes="(min-width:1024px) 45vw, 100vw" className="aspect-[4/3] rounded-[2rem] shadow-lift" />
            </Reveal>
            <div className="space-y-12 lg:col-span-6 lg:pt-6">
              {[
                { icon: Sprout, title: "Academic approach", text: `${about.teachers} ${about.commitment.split(". ")[0]}.` },
                { icon: Heart, title: "Student development", text: about.development },
                { icon: ShieldCheck, title: "School environment", text: about.environment },
              ].map((b, i) => (
                <Reveal key={b.title} delay={i * 0.08} className="flex gap-6">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-sky-100">
                    <b.icon className="size-6 text-royal" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight">{b.title}</h3>
                    <p className="mt-3 text-lg leading-relaxed text-ink-soft">{b.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Journey timeline */}
      <section aria-labelledby="journey-title" className="grain section-y relative overflow-hidden bg-royal-900 text-white">
        <div className="container-x relative">
          <SectionHeading
            tone="dark"
            eyebrow="Our journey"
            title={
              <span id="journey-title">
                Growing with education <Accent className="text-gold">since 2014.</Accent>
              </span>
            }
            intro="From a humble beginning in 2014, Shining Star School has continuously progressed in providing quality education, modern facilities, and a safe learning environment for students."
          />
          <div className="relative mt-16">
          <div aria-hidden="true" className="absolute top-7 right-0 left-0 hidden h-px bg-gradient-to-r from-gold via-white/30 to-transparent md:block" />
          <ol className="relative grid gap-10 md:grid-cols-3">
            {about.journey.map((j, i) => (
              <Reveal as="li" key={j.year} delay={i * 0.12} className="relative">
                <span className="relative z-10 grid size-14 place-items-center rounded-full bg-gold font-display font-bold text-ink">{i + 1}</span>
                <p className="mt-6 font-display text-5xl font-bold tracking-tight text-gold">{j.year}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold">{j.title}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{j.text}</p>
              </Reveal>
            ))}
          </ol>
          </div>
        </div>
      </section>

      {/* Registration */}
      <section aria-labelledby="registration-title" className="section-y bg-ivory">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Affiliation & registration"
              title={
                <span id="registration-title">
                  Recognised and <Accent className="text-royal">GSEB affiliated.</Accent>
                </span>
              }
              intro={`Shining Star School is affiliated with the ${site.board} and teaches in both English and Gujarati medium.`}
            />
            <Reveal delay={0.1}>
              <ButtonLink href="/academics" className="mt-8">Explore academics</ButtonLink>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-6">
            <dl className="divide-y divide-line overflow-hidden rounded-[2rem] bg-white shadow-soft">
              {site.registration.map((r) => (
                <div key={r.value} className="flex flex-col gap-1 p-7 sm:flex-row sm:items-center sm:justify-between">
                  <dt className="font-semibold text-ink-soft">{r.label}</dt>
                  <dd className="font-display text-2xl font-bold tracking-wide text-royal tabular-nums">{r.value}</dd>
                </div>
              ))}
              <div className="flex flex-col gap-1 p-7 sm:flex-row sm:items-center sm:justify-between">
                <dt className="font-semibold text-ink-soft">Established</dt>
                <dd className="font-display text-2xl font-bold text-royal">{site.established}</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      <AdmissionCTA />
    </>
  );
}
