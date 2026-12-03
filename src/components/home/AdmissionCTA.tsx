import { Clock, MapPin, Phone } from "lucide-react";
import { about, mapsLinks, site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { Accent } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function AdmissionCTA() {
  return (
    <section aria-labelledby="admission-title" className="bg-ivory pb-24 sm:pb-32">
      <div className="container-x">
        <Reveal className="grain relative overflow-hidden rounded-[2.5rem] bg-gold px-7 py-14 sm:px-14 sm:py-20">
          <div aria-hidden="true" className="absolute -top-24 -right-24 size-80 rounded-full bg-white/30 blur-2xl" />
          <svg aria-hidden="true" viewBox="0 0 24 24" className="absolute -right-10 -bottom-16 size-72 fill-royal/10">
            <path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7.3L12 17.8 5.7 21.5l1.7-7.3L2 9.5l7.1-.6z" />
          </svg>
          <div className="relative grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-5 text-royal-900">Admissions</p>
              <h2 id="admission-title" className="display-lg text-ink">
                Begin your child&apos;s <Accent>journey</Accent> with us.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">{about.admission}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href={site.contact.phones[0].href} icon={<Phone className="size-4" />}>Call {site.contact.phones[0].display}</ButtonLink>
                <ButtonLink href="/contact" variant="ghost" className="border-ink/25">Contact details</ButtonLink>
              </div>
            </div>
            <dl className="space-y-6 self-end rounded-[1.75rem] bg-white/60 p-7 backdrop-blur lg:col-span-5">
              {/* Each <div> holds only <dt>/<dd>, so the definition list stays well-formed. */}
              <div className="relative pl-9">
                <dt className="eyebrow text-ink-soft">
                  <Clock className="absolute top-0.5 left-0 size-5 text-royal" aria-hidden="true" />
                  School timing
                </dt>
                <dd className="mt-1 font-display text-xl font-semibold">{site.timing}</dd>
              </div>
              <div className="relative pl-9">
                <dt className="eyebrow text-ink-soft">
                  <MapPin className="absolute top-0.5 left-0 size-5 text-royal" aria-hidden="true" />
                  Visit the school office
                </dt>
                <dd className="mt-1 font-semibold">{site.contact.address.lines.join(" ")}</dd>
                <dd>
                  <a href={mapsLinks.directions} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-bold text-royal underline-offset-4 hover:underline">
                    Get directions →
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
