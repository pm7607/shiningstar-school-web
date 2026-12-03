import { pillars } from "@/data/site";
import { img } from "@/data/assets";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, Accent } from "@/components/ui/SectionHeading";

export function WhyChoose() {
  return (
    <section aria-labelledby="why-title" className="grain section-y relative overflow-hidden bg-royal-900 text-white">
      <div aria-hidden="true" className="absolute -right-40 -bottom-40 size-[40rem] rounded-full bg-royal blur-[140px]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <SectionHeading
            tone="dark"
            eyebrow="Why choose Shining Star"
            title={
              <span id="why-title">
                Built on three <Accent className="text-gold">promises</Accent> to every family.
              </span>
            }
          />
          <Reveal delay={0.15} className="relative mt-12 hidden lg:block">
            <Photo image={img("facilities/classroom-secondary")} sizes="35vw" className="mask-blob aspect-square w-[88%]" />
            <div aria-hidden="true" className="mask-blob absolute -right-2 -bottom-6 size-28 bg-gold" />
          </Reveal>
        </div>

        <ol className="lg:col-span-7">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.08} className="group grid grid-cols-[auto_1fr] gap-6 border-t border-white/15 py-10 sm:gap-10 sm:py-12">
              <span className="font-display text-6xl leading-none font-bold text-transparent [-webkit-text-stroke:1.5px_rgba(242,177,52,0.9)] transition-colors duration-500 group-hover:text-gold sm:text-8xl">
                0{i + 1}
              </span>
              <div className="pt-1 sm:pt-3">
                <h3 className="display-md">{p.title}</h3>
                <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/70">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
