import { about, site } from "@/data/site";
import { img } from "@/data/assets";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Accent } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";

const FACTS = [
  { k: "Established", v: String(site.established) },
  { k: "Board", v: "GSEB" },
  { k: "Mediums", v: "English & Gujarati" },
  { k: "Standards", v: "1 to 10" },
];

export function Welcome() {
  return (
    <section id="welcome" aria-labelledby="welcome-title" className="section-y relative overflow-hidden bg-ivory">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow mb-5 flex items-center gap-3 text-royal">
              <span className="inline-block h-px w-8 bg-royal" aria-hidden="true" />
              Welcome to Shining Star School
            </p>
            <h2 id="welcome-title" className="display-lg text-ink">
              A school where every child gets the <Accent className="text-royal">opportunity to shine.</Accent>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:pt-12">
            <p className="text-lg leading-relaxed text-ink-soft">{about.intro}</p>
            <p className="mt-5 leading-relaxed text-ink-soft">{about.commitment}</p>
            <ButtonLink href="/about" variant="ghost" className="mt-8">Our story</ButtonLink>
          </Reveal>
        </div>

        {/* Editorial photo composition */}
        <div className="relative mt-16 grid gap-5 sm:mt-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <Photo
              image={img("school/building-entrance")}
              sizes="(min-width:1024px) 62vw, 100vw"
              className="aspect-[16/10] rounded-[2rem] shadow-lift"
              imgClassName="transition-transform duration-[1.6s] ease-out hover:scale-[1.03]"
            />
          </Reveal>
          <div className="flex flex-col gap-5 lg:col-span-4">
            <Reveal delay={0.12} className="relative flex-1">
              <Photo image={img("facilities/classroom-primary")} sizes="(min-width:1024px) 30vw, 100vw" className="aspect-[4/3] h-full rounded-[2rem] lg:aspect-auto" />
            </Reveal>
            <Reveal delay={0.2} className="rounded-[2rem] bg-royal p-7 text-white">
              <dl className="grid grid-cols-2 gap-x-4 gap-y-6">
                {FACTS.map((f) => (
                  <div key={f.k}>
                    <dt className="eyebrow text-[0.65rem] text-white/55">{f.k}</dt>
                    <dd className="mt-1 font-display text-xl font-semibold leading-tight sm:text-2xl">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Rotating seal */}
          <div aria-hidden="true" className="pointer-events-none absolute -top-14 left-[58%] hidden size-32 lg:block">
            <svg viewBox="0 0 100 100" className="size-full animate-[spin_24s_linear_infinite] motion-reduce:animate-none">
              <defs>
                <path id="seal" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <circle cx="50" cy="50" r="49" fill="#f2b134" />
              <text fontSize="9.4" fontWeight="700" letterSpacing="2.6" fill="#0e1a3d">
                <textPath href="#seal">SHINING STAR SCHOOL · SINCE 2014 ·</textPath>
              </text>
            </svg>
            <svg viewBox="0 0 24 24" className="absolute inset-0 m-auto size-9 fill-star"><path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7.3L12 17.8 5.7 21.5l1.7-7.3L2 9.5l7.1-.6z" /></svg>
          </div>
        </div>
      </div>
    </section>
  );
}
