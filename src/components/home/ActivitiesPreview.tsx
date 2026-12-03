import { img } from "@/data/assets";
import { celebrations } from "@/data/content";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading, Accent } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function ActivitiesPreview() {
  return (
    <section aria-labelledby="activities-title" className="section-y overflow-hidden bg-leaf-100/60">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="Activities & events"
            title={
              <span id="activities-title">
                Beyond the <Accent className="text-leaf">classroom.</Accent>
              </span>
            }
            intro="Providing opportunities for students to participate and develop new skills – on the field, on stage and in competitions."
          />
          <Reveal delay={0.1}>
            <ul className="mt-8 flex flex-wrap gap-2">
              {["Karate", "Archery", "Volleyball", ...celebrations].map((t) => (
                <li key={t} className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-soft">{t}</li>
              ))}
            </ul>
            <ButtonLink href="/activities" className="mt-10">Activities &amp; events</ButtonLink>
          </Reveal>
        </div>

        <div className="grid grid-cols-6 grid-rows-[repeat(6,minmax(3.2rem,auto))] gap-3 sm:gap-4 lg:col-span-8">
          <Reveal className="col-span-6 row-span-3 sm:col-span-4">
            <Photo image={img("activities/karate-team")} sizes="(min-width:1024px) 40vw, 100vw" className="h-full min-h-56 rounded-[1.75rem]" />
          </Reveal>
          <Reveal delay={0.1} className="col-span-3 row-span-3 sm:col-span-2 sm:row-span-4">
            <Photo image={img("activities/archery")} sizes="(min-width:1024px) 20vw, 50vw" className="h-full min-h-56 rounded-[1.75rem]" />
          </Reveal>
          <Reveal delay={0.15} className="col-span-3 row-span-3 sm:col-span-2">
            <Photo image={img("activities/award-ceremony")} sizes="(min-width:1024px) 20vw, 50vw" className="h-full min-h-56 rounded-[1.75rem]" imgClassName="object-top" />
          </Reveal>
          <Reveal delay={0.2} className="col-span-6 row-span-2 sm:col-span-2 sm:row-span-3">
            <Photo image={img("activities/volleyball-team")} sizes="(min-width:1024px) 20vw, 100vw" className="h-full min-h-48 rounded-[1.75rem]" />
          </Reveal>
          <Reveal delay={0.25} className="col-span-6 row-span-2 hidden sm:col-span-2 sm:block">
            <Photo image={img("activities/girls-team")} sizes="20vw" className="h-full min-h-40 rounded-[1.75rem]" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
