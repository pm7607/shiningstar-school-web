import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { navigation, facilities } from "@/data/content";
import { mapsLinks, site } from "@/data/site";
import { Logo } from "./Logo";
import { YouTubeIcon } from "@/components/ui/YouTubeIcon";

export function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-royal-900 text-white">
      <div aria-hidden="true" className="absolute -top-32 left-1/3 size-[30rem] rounded-full bg-royal blur-[120px]" />
      <div className="container-x relative pt-12 pb-6 sm:pt-20 sm:pb-10">
        <div className="grid gap-8 border-b border-white/10 pb-8 sm:gap-12 sm:pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo size={96} variant="light" heightClass="h-16 sm:h-24" />
            <p className="mt-7 hidden max-w-md text-white/70 sm:block">
              Established in {site.established}, Shining Star School is committed to providing quality education in a safe and disciplined environment – focusing on academic excellence, moral values and the overall development of every student.
            </p>
            <p className="mt-4 font-serif text-lg italic text-gold sm:mt-6 sm:text-2xl">“Every child deserves the opportunity to shine.”</p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="eyebrow mb-3 text-white/50 sm:mb-5">Explore</h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3 lg:grid-cols-1 lg:gap-y-2.5">
              {navigation.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-white/85 transition hover:text-gold">{n.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden lg:col-span-2 lg:block">
            <h2 className="eyebrow mb-5 text-white/50">Facilities</h2>
            <ul className="space-y-2.5 text-white/85">
              {facilities.map((f) => (
                <li key={f.key}>
                  <Link href={`/facilities#${f.key}`} className="transition hover:text-gold">{f.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="eyebrow mb-3 text-white/50 sm:mb-5">Contact</h2>
            <address className="space-y-2.5 text-sm not-italic text-white/85 sm:space-y-4 sm:text-base">
              <a href={mapsLinks.search} target="_blank" rel="noopener noreferrer" className="flex gap-3 transition hover:text-gold">
                <MapPin className="mt-1 size-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{site.contact.address.lines.join(" ")}</span>
              </a>
              {site.contact.phones.map((p) => (
                <a key={p.href} href={p.href} className="flex items-center gap-3 transition hover:text-gold">
                  <Phone className="size-4 shrink-0 text-gold" aria-hidden="true" />
                  {p.display}
                </a>
              ))}
              <a href={`mailto:${site.contact.email}`} className="flex items-center gap-3 break-all transition hover:text-gold">
                <Mail className="size-4 shrink-0 text-gold" aria-hidden="true" />
                {site.contact.email}
              </a>
            </address>
            {site.social.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full sm:mt-6 bg-white/10 px-4 py-2 text-sm font-semibold transition hover:bg-white/20">
                <YouTubeIcon className="size-4 text-[#ff4d4d]" /> {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-3 py-5 text-xs text-white/60 sm:gap-6 sm:py-8 sm:text-sm md:grid-cols-2">
          <div>
            <h2 className="eyebrow mb-2 text-white/50 sm:mb-3">Registration details</h2>
            <ul className="space-y-1">
              {site.registration.map((r) => (
                <li key={r.value}>
                  {r.label}: <span className="font-semibold text-white/90 tabular-nums">{r.value}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:text-right">
            <p>{site.board}</p>
            <p className="mt-1">School timing: {site.timing}</p>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 pt-5 text-xs text-white/50 sm:flex-row sm:justify-between sm:pt-8 sm:text-sm">
          <p>© {new Date().getFullYear()} {site.name}, Sarvaniya. All rights reserved.</p>
          <p className="hidden sm:block">Sarvaniya · Kalavad (Shitla) · Jamnagar · Gujarat</p>
        </div>
      </div>
    </footer>
  );
}
