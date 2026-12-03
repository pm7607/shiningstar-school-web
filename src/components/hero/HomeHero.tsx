"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { img } from "@/data/assets";
import { site } from "@/data/site";

const SLIDES = [
  { image: img("school/building-entrance"), label: "Our campus", caption: "Shining Star School, Sarvaniya", position: "50% 40%" },
  { image: img("facilities/classroom-primary"), label: "Classrooms", caption: "Primary section · Std. 1 to 5", position: "50% 55%" },
  { image: img("activities/karate-team"), label: "Sports", caption: "Karate training on the school ground", position: "50% 45%" },
  { image: img("facilities/classroom-secondary"), label: "Secondary", caption: "Secondary section · Std. 9 to 10", position: "50% 55%" },
  { image: img("activities/volleyball-team"), label: "Teams", caption: "Our volleyball team", position: "50% 45%" },
];
const DURATION = 6500;

const FACTS = [
  { k: "Since", v: String(site.established) },
  { k: "Board", v: "GSEB" },
  { k: "Medium", v: "English & Gujarati" },
  { k: "Standards", v: "1 to 10" },
];

export function HomeHero() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % SLIDES.length), DURATION);
    return () => clearTimeout(id);
  }, [index, paused, reduce]);

  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const slide = SLIDES[index];

  return (
    <section aria-label="Welcome to Shining Star School" className="relative isolate flex min-h-svh flex-col overflow-hidden bg-royal-900 text-white">
      {/* Photo slideshow (real school photographs) */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            className="absolute inset-0 sm:left-[22%]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: reduce ? 1 : 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: (DURATION + 1400) / 1000, ease: "linear" }}
            >
              <Image
                src={slide.image.src}
                alt=""
                fill
                priority={index === 0}
                sizes="100vw"
                placeholder="blur"
                blurDataURL={slide.image.blurDataURL}
                className="object-cover"
                style={{ objectPosition: slide.position }}
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        {/* Mobile: even shade for legibility */}
        <div className="absolute inset-0 bg-royal-900/72 sm:hidden" />
        {/* Desktop: shade only behind the text, photo stays bright on the right */}
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,#0d1b4b_0%,#0d1b4b_22%,rgba(13,27,75,0.75)_36%,rgba(13,27,75,0.15)_60%,rgba(13,27,75,0)_78%)] sm:block" />
        <div className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-royal-900/95 via-royal-900/45 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-royal-900/60 to-transparent" />
      </div>

      <div className="container-x flex flex-1 flex-col justify-center pt-32 pb-10 sm:pt-36">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-bold tracking-wider text-white uppercase ring-1 ring-white/20 backdrop-blur-md sm:text-sm">
            <span className="size-2 rounded-full bg-gold" aria-hidden="true" />
            GSEB affiliated · English &amp; Gujarati medium
          </p>
          <h1 className="mt-7 font-display text-[clamp(3rem,8.5vw,7rem)] leading-[0.92] font-bold tracking-[-0.04em]">
            Shining Star
            <br />
            School
          </h1>
          <p className="mt-5 font-serif text-[clamp(1.6rem,3.4vw,2.6rem)] leading-tight text-gold italic">Every great journey begins with a dream.</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            Quality education from Standard 1 to 10 in a safe and disciplined environment at Sarvaniya, Kalavad (Shitla), Jamnagar – since {site.established}.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={site.contact.phones[0].href} aria-label={`Admission enquiry – call ${site.contact.phones[0].display}`} className="group inline-flex items-center gap-3 rounded-full bg-gold px-6 py-4 font-bold text-ink shadow-lift transition hover:bg-white">
              <Phone className="size-5" aria-hidden="true" />
              Admission enquiry
            </a>
            <Link href="/about" className="group inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-4 font-bold text-white backdrop-blur-sm transition hover:bg-white/10">
              Explore the school <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-white/70">
            <MapPin className="size-4 text-gold" aria-hidden="true" /> Admissions at the school office · School timing {site.timing}
          </p>
        </motion.div>
      </div>

      {/* Facts + slide controls */}
      <div className="container-x relative pb-8">
        <div className="grid gap-6 border-t border-white/15 pt-6 lg:grid-cols-12 lg:items-end">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 lg:col-span-6">
            {FACTS.map((f) => (
              <div key={f.k}>
                <dt className="text-[0.68rem] font-bold tracking-[0.2em] text-white/55 uppercase">{f.k}</dt>
                <dd className="mt-1 font-display text-xl font-semibold sm:text-2xl">{f.v}</dd>
              </div>
            ))}
          </dl>
          <div className="lg:col-span-6" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <p className="mb-3 text-sm text-white/75 lg:text-right" aria-live="polite">{slide.caption}</p>
            <div role="group" aria-label="Choose a school photo" className="grid grid-cols-5 gap-2">
              {SLIDES.map((s, i) => (
                <button
                  key={s.label}
                  type="button"
                  aria-current={i === index ? "true" : undefined}
                  aria-label={`Show photo ${i + 1} of ${SLIDES.length}: ${s.caption}`}
                  onClick={() => setIndex(i)}
                  className="group text-left"
                >
                  <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/25">
                    {i === index && (
                      <motion.span
                        key={`${index}-${paused}`}
                        className="absolute inset-y-0 left-0 bg-gold"
                        initial={{ width: reduce || paused ? "100%" : "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: reduce || paused ? 0 : DURATION / 1000, ease: "linear" }}
                      />
                    )}
                    {i < index && <span className="absolute inset-0 bg-white/70" />}
                  </span>
                  <span className={`mt-2 hidden text-xs font-semibold transition-colors sm:block ${i === index ? "text-white" : "text-white/50 group-hover:text-white/80"}`}>{s.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
