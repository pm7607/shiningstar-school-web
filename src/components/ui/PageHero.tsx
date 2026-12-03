import type { SchoolImage } from "@/data/assets";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  image?: SchoolImage;
  children?: React.ReactNode;
};

/** Editorial header for internal pages: big type on the left, a framed photograph on the right. */
export function PageHero({ eyebrow, title, intro, image, children }: Props) {
  return (
    <header className="relative overflow-hidden bg-ivory pt-32 pb-16 sm:pt-40 sm:pb-24">
      <div aria-hidden="true" className="absolute -top-40 -right-40 size-[38rem] rounded-full bg-sky-100 blur-3xl" />
      <div aria-hidden="true" className="absolute top-60 -left-40 size-[26rem] rounded-full bg-gold-100/70 blur-3xl" />
      <div className="container-x relative grid items-end gap-12 lg:grid-cols-12">
        <Reveal className={image ? "lg:col-span-7" : "lg:col-span-10"}>
          <p className="eyebrow mb-5 flex items-center gap-3 text-royal">
            <span className="inline-block h-px w-8 bg-royal" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="display-xl text-ink">{title}</h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">{intro}</p>
          {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
        {image && (
          <Reveal delay={0.15} className="lg:col-span-5">
            <div className="relative">
              <div aria-hidden="true" className="absolute -inset-3 rotate-2 rounded-[2.4rem] bg-gold/30" />
              <Photo image={image} priority sizes="(min-width:1024px) 40vw, 100vw" className="relative aspect-[4/3] rounded-[2rem] shadow-lift" />
            </div>
          </Reveal>
        )}
      </div>
    </header>
  );
}
