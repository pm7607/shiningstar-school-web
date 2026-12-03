"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { navigation } from "@/data/content";
import { site } from "@/data/site";
import { Logo } from "./Logo";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation and lock body scroll while open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-bold focus:text-royal">
        Skip to content
      </a>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={`mx-auto flex max-w-[84rem] items-center justify-between gap-4 rounded-[1.6rem] py-2 pr-2 pl-3 transition-all sm:py-3 sm:pl-4 duration-500 ${
            overHero ? "bg-transparent" : "bg-white/80 shadow-soft ring-1 ring-ink/5 backdrop-blur-xl"
          }`}
        >
          <Logo size={80} heightClass="h-[58px] sm:h-[74px]" variant={overHero ? "light" : "color"} />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navigation.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative rounded-full px-4 py-2 text-[0.92rem] font-semibold transition-colors ${
                        overHero ? "text-white hover:bg-white/15" : "text-ink hover:bg-ink/5"
                      } ${active ? (overHero ? "bg-white/20" : "bg-royal/8 text-royal") : ""}`}
                    >
                      {item.label}
                      {active && <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gold" aria-hidden="true" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.contact.phones[0].href}
              className="hidden items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-bold whitespace-nowrap text-ink transition hover:bg-royal hover:text-white sm:inline-flex"
            >
              <Phone className="size-4" aria-hidden="true" />
              <span className="lg:hidden xl:inline">{site.contact.phones[0].display}</span>
              <span className="hidden lg:inline xl:hidden">Call us</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className={`grid size-12 place-items-center rounded-full lg:hidden ${overHero ? "bg-white/20 text-white backdrop-blur" : "bg-ink text-white"}`}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls={open ? "mobile-menu" : undefined}
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] flex flex-col bg-royal-900 text-white lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 2.6rem) 2.6rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.6rem) 2.6rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.6rem) 2.6rem)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between px-3 pt-3 sm:px-5 sm:pt-4">
              <div className="pl-3 pt-1"><Logo size={60} variant="light" /></div>
              <button type="button" onClick={() => setOpen(false)} className="mt-2 mr-2 grid size-12 place-items-center rounded-full bg-white/10" aria-label="Close menu" autoFocus>
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile" className="container-x mt-10 flex-1 overflow-y-auto">
              <ul className="space-y-1">
                {navigation.map((item, i) => (
                  <motion.li key={item.href} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + i * 0.05, duration: 0.5 }}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`flex items-baseline gap-4 py-2.5 font-display text-4xl font-semibold tracking-tight ${isActive(item.href) ? "text-gold" : "text-white"}`}
                    >
                      <span className="text-xs font-bold tracking-widest text-white/40">0{i + 1}</span>
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="container-x space-y-2 pb-10 text-white/80">
              {site.contact.phones.map((p) => (
                <a key={p.href} href={p.href} className="flex items-center gap-3 py-1 text-lg font-semibold">
                  <Phone className="size-4 text-gold" aria-hidden="true" /> {p.display}
                </a>
              ))}
              <a href={`mailto:${site.contact.email}`} className="block py-1 text-lg">{site.contact.email}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
