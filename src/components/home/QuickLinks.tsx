import Link from "next/link";
import { ArrowUpRight, BookOpen, Building2, GraduationCap, Images, Phone } from "lucide-react";
import { site } from "@/data/site";

const LINKS = [
  { href: site.contact.phones[0].href, icon: Phone, title: "Admissions", text: "Offline at the school office – call us for guidance" },
  { href: "/academics", icon: GraduationCap, title: "Academics", text: "Std. 1 to 10 · English & Gujarati medium" },
  { href: "/facilities", icon: Building2, title: "Facilities", text: "Smart classes, computer lab, library & more" },
  { href: "/activities", icon: BookOpen, title: "Activities", text: "Sports, competitions & achievements" },
  { href: "/gallery", icon: Images, title: "Gallery", text: "Photos from our campus" },
];

/** Quick links for parents, directly below the hero. */
export function QuickLinks() {
  return (
    <section aria-label="Quick links for parents" className="relative z-10 bg-ivory">
      <div className="container-x -mt-px">
        <ul className="grid gap-px overflow-hidden rounded-b-[2rem] bg-line shadow-soft sm:grid-cols-2 lg:grid-cols-5">
          {LINKS.map((l) => {
            const external = l.href.startsWith("tel:");
            const inner = (
              <>
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sky-100 text-royal transition-colors group-hover:bg-gold group-hover:text-ink">
                  <l.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1 font-display text-lg font-semibold">
                    {l.title}
                    <ArrowUpRight className="size-4 opacity-40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" aria-hidden="true" />
                  </span>
                  <span className="mt-0.5 block text-sm leading-snug text-ink-soft">{l.text}</span>
                </span>
              </>
            );
            const cls = "group flex h-full items-start gap-4 bg-white p-6 transition-colors hover:bg-ivory";
            return (
              <li key={l.title}>
                {external ? <a href={l.href} className={cls}>{inner}</a> : <Link href={l.href} className={cls}>{inner}</Link>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
