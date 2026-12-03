import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, Navigation, Phone, School } from "lucide-react";
import { about, mapsLinks, site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { Accent } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CopyButton } from "@/components/ui/CopyButton";
import { YouTubeIcon } from "@/components/ui/YouTubeIcon";

export const metadata: Metadata = {
  title: "Contact Us – Phone, Email & Address",
  description:
    "Contact Shining Star School, At. Sarvaniya, Tal. Kalavad (Shitla), Dist. Jamnagar, Gujarat – 361160. Call +91 98254 26444 or +91 83206 95840, or email ssschool07@gmail.com.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const address = site.contact.address.lines.join(" ");
  return (
    <>
      <header className="relative overflow-hidden bg-ivory pt-32 pb-14 sm:pt-40 sm:pb-20">
        <div aria-hidden="true" className="absolute -top-40 -right-40 size-[38rem] rounded-full bg-gold-100 blur-3xl" />
        <div aria-hidden="true" className="absolute top-40 -left-48 size-[28rem] rounded-full bg-sky-100 blur-3xl" />
        <Reveal className="container-x relative">
          <p className="eyebrow mb-5 flex items-center gap-3 text-royal">
            <span className="inline-block h-px w-8 bg-royal" aria-hidden="true" />
            Contact us
          </p>
          <h1 className="display-xl max-w-4xl">
            We&apos;d love to <Accent className="text-royal">hear from you.</Accent>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
            We welcome parents and students to contact Shining Star School for admission enquiries, academic information or any assistance. Call, email or visit us – our staff is always ready to help.
          </p>
        </Reveal>
      </header>

      <section aria-label="Contact details" className="bg-ivory pb-20">
        <div className="container-x grid gap-5 lg:grid-cols-12">
          {/* Call */}
          <Reveal className="grain relative overflow-hidden rounded-[2rem] bg-royal p-8 text-white sm:p-10 lg:col-span-7">
            <div aria-hidden="true" className="absolute -right-20 -bottom-24 size-80 rounded-full bg-sky/30 blur-3xl" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="grid size-12 place-items-center rounded-2xl bg-white/10"><Phone className="size-5 text-gold" aria-hidden="true" /></span>
                <h2 className="eyebrow text-white/70">Call the school</h2>
              </div>
              <ul className="mt-8 space-y-3">
                {site.contact.phones.map((p) => (
                  <li key={p.href}>
                    <a href={p.href} className="group flex items-center justify-between gap-4 rounded-2xl bg-white/5 px-5 py-4 ring-1 ring-white/10 transition hover:bg-white/12">
                      <span className="font-display text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">{p.display}</span>
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold text-ink transition-transform group-hover:rotate-12" aria-hidden="true">
                        <Phone className="size-4" />
                      </span>
                      <span className="sr-only">Tap to call</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex items-center gap-2 text-white/70">
                <Clock className="size-4 text-gold" aria-hidden="true" /> School timing: <span className="font-semibold text-white">{site.timing}</span>
              </p>
            </div>
          </Reveal>

          {/* Email + timing */}
          <div className="grid gap-5 lg:col-span-5">
            <Reveal delay={0.08} className="rounded-[2rem] bg-white p-8 shadow-soft sm:p-10">
              <div className="flex items-center gap-3">
                <span className="grid size-12 place-items-center rounded-2xl bg-sky-100"><Mail className="size-5 text-royal" aria-hidden="true" /></span>
                <h2 className="eyebrow text-ink-soft">Email</h2>
              </div>
              <a href={`mailto:${site.contact.email}`} className="mt-6 block font-display text-2xl font-semibold tracking-tight break-all text-ink transition hover:text-royal sm:text-3xl">
                {site.contact.email}
              </a>
              <div className="mt-6 flex flex-wrap gap-2">
                <ButtonLink href={`mailto:${site.contact.email}`} variant="primary" icon={<ArrowUpRight className="size-4" />}>Write an email</ButtonLink>
                <CopyButton text={site.contact.email} label="Copy email address" />
              </div>
            </Reveal>
            <Reveal delay={0.14} className="rounded-[2rem] bg-gold p-8 sm:p-10">
              <div className="flex items-center gap-3">
                <span className="grid size-12 place-items-center rounded-2xl bg-white/50"><School className="size-5 text-royal" aria-hidden="true" /></span>
                <h2 className="eyebrow text-ink/70">Admission process · Offline</h2>
              </div>
              <p className="mt-5 leading-relaxed text-ink/85">{about.admission}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Address + map */}
      <section aria-labelledby="visit-title" className="bg-ivory pb-24 sm:pb-32">
        <div className="container-x">
          <Reveal className="overflow-hidden rounded-[2.5rem] bg-white shadow-lift">
            <div className="grid lg:grid-cols-12">
              <div className="flex flex-col justify-between gap-10 p-8 sm:p-12 lg:col-span-5">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="grid size-12 place-items-center rounded-2xl bg-leaf-100"><MapPin className="size-5 text-leaf" aria-hidden="true" /></span>
                    <h2 id="visit-title" className="eyebrow text-ink-soft">Visit the school</h2>
                  </div>
                  <address className="mt-8 font-display text-3xl leading-tight font-semibold tracking-tight not-italic sm:text-4xl">
                    <span className="block text-royal">{site.name}</span>
                    {site.contact.address.lines.map((l) => (
                      <span key={l} className="block">{l}</span>
                    ))}
                  </address>
                </div>
                <div className="flex flex-wrap gap-2">
                  <ButtonLink href={mapsLinks.directions} icon={<Navigation className="size-4" />}>Get directions</ButtonLink>
                  <ButtonLink href={mapsLinks.search} variant="ghost">Open in Google Maps</ButtonLink>
                  <CopyButton text={`${site.name}, ${address}`} label="Copy school address" />
                </div>
              </div>
              <div className="relative min-h-[22rem] bg-sky-100 lg:col-span-7">
                <iframe
                  title={`Map showing the location of ${site.name}, Sarvaniya, Kalavad, Jamnagar`}
                  src={mapsLinks.embed}
                  className="absolute inset-0 size-full border-0 grayscale-[0.2]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </Reveal>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <Reveal className="rounded-[2rem] bg-white p-8 shadow-soft">
              <h2 className="eyebrow text-ink-soft">Registration details</h2>
              <dl className="mt-5 space-y-3">
                {site.registration.map((r) => (
                  <div key={r.value} className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                    <dt className="text-ink-soft">{r.label}</dt>
                    <dd className="font-display text-xl font-bold text-royal tabular-nums">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.08} className="flex flex-col justify-between gap-6 rounded-[2rem] bg-royal-900 p-8 text-white">
              <div>
                <h2 className="eyebrow text-white/60">Follow the school</h2>
                <p className="mt-3 text-white/80">Watch school events and activities on our YouTube channel.</p>
              </div>
              {site.social.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit items-center gap-3 rounded-full bg-white px-5 py-3 font-bold text-ink transition hover:bg-gold">
                  <YouTubeIcon className="size-5 text-[#e62117]" /> {s.label}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              ))}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
