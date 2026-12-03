import { about } from "@/data/site";
import { achievements } from "@/data/content";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, Accent } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function AcademicExcellence() {
  return (
    <section aria-labelledby="excellence-title" className="section-y bg-ivory">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12">
          <SectionHeading
            className="lg:col-span-7"
            eyebrow="Academic excellence"
            title={
              <span id="excellence-title">
                Personal attention. <Accent className="text-royal">Proud results.</Accent>
              </span>
            }
          />
          <Reveal delay={0.1} className="lg:col-span-5 lg:pt-10">
            <p className="text-lg leading-relaxed text-ink-soft">{about.teachers}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {achievements.map((a, i) => (
            <Reveal as="article" key={a.key} delay={i * 0.1} className="group flex flex-col">
              <div className="relative overflow-hidden rounded-[1.75rem] bg-ivory-200 p-5">
                <span className="absolute top-5 left-5 z-10 rounded-full bg-white px-3 py-1 text-xs font-bold tracking-wider text-royal uppercase shadow-soft">{a.label}</span>
                <Photo
                  image={a.image}
                  sizes="(min-width:768px) 30vw, 100vw"
                  className="aspect-[4/5] rounded-2xl"
                  imgClassName="object-top transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold leading-snug tracking-tight">{a.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{a.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12">
          <ButtonLink href="/activities" variant="ghost">See activities &amp; achievements</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
