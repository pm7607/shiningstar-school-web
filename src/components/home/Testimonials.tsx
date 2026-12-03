import { Quote } from "lucide-react";
import { testimonials } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, Accent } from "@/components/ui/SectionHeading";

export function Testimonials() {
  const [first, ...rest] = testimonials;
  return (
    <section aria-labelledby="testimonials-title" className="section-y bg-sky-50">
      <div className="container-x">
        <SectionHeading
          eyebrow="Parent voices"
          align="center"
          title={
            <span id="testimonials-title">
              What our <Accent className="text-royal">parents</Accent> say.
            </span>
          }
        />
        <div className="mt-16 grid gap-6 lg:grid-cols-12">
          <Reveal as="article" className="relative overflow-hidden rounded-[2rem] bg-royal p-9 text-white sm:p-12 lg:col-span-7">
            <Quote className="absolute -top-4 -right-4 size-44 text-white/8" aria-hidden="true" />
            <figure className="relative flex h-full flex-col justify-between gap-10">
              <blockquote className="font-display text-3xl leading-[1.2] font-medium tracking-tight sm:text-4xl">“{first.quote}”</blockquote>
              <figcaption className="flex items-center gap-4">
                <span className="grid size-12 place-items-center rounded-full bg-gold font-display text-lg font-bold text-ink" aria-hidden="true">{first.name[0]}</span>
                <span>
                  <span className="block font-bold">{first.name}</span>
                  <span className="text-sm text-white/65">{first.role}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
          <div className="grid gap-6 lg:col-span-5">
            {rest.map((t, i) => (
              <Reveal as="article" key={t.name} delay={0.1 + i * 0.1} className="rounded-[2rem] bg-white p-8 shadow-soft">
                <figure>
                  <Quote className="size-8 text-gold" aria-hidden="true" />
                  <blockquote className="mt-4 text-lg leading-relaxed text-ink">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-sky-100 font-bold text-royal" aria-hidden="true">{t.name[0]}</span>
                    <span className="font-bold">{t.name}</span>
                    <span className="text-sm text-ink-soft">· {t.role}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
