"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { img, type SchoolImage } from "@/data/assets";
import { Photo } from "@/components/ui/Photo";
import { FacilityIcon } from "@/components/ui/FacilityIcon";
import type { FacilityIcon as IconKey } from "@/data/content";
import { SectionHeading, Accent } from "@/components/ui/SectionHeading";

type Space = { key: string; name: string; text: string; href: string; icon: IconKey | "activities"; image?: SchoolImage };

const SPACES: Space[] = [
  {
    key: "smart",
    name: "Smart Classrooms",
    text: "Projector-equipped classrooms where lessons come alive on screen – visual, engaging and easy to understand.",
    href: "/facilities#smart-classrooms",
    icon: "presentation",
    image: img("facilities/smart-classroom"),
  },
  {
    key: "classrooms",
    name: "Bright Classrooms",
    text: "Spacious, well-lit classrooms for every section – from colourful primary rooms to focused secondary classes.",
    href: "/academics",
    icon: "presentation",
    image: img("facilities/classroom-primary"),
  },
  {
    key: "computer",
    name: "Computer Laboratory",
    text: "A dedicated computer lab where students build digital skills and confidence with technology.",
    href: "/facilities#computer-lab",
    icon: "monitor",
  },
  {
    key: "library",
    name: "Library",
    text: "A school library that encourages reading habits, curiosity and independent learning.",
    href: "/facilities#library",
    icon: "library",
  },
  {
    key: "playground",
    name: "Playground",
    text: "Open green grounds lined with palm trees, where students practise sports and play every day.",
    href: "/facilities#playground",
    icon: "trees",
    image: img("school/campus-lawn"),
  },
  {
    key: "activities",
    name: "Student Activities",
    text: "Karate, archery, volleyball and more – activities that build discipline, teamwork and confidence.",
    href: "/activities",
    icon: "activities",
    image: img("activities/karate-team"),
  },
];

export function InsideSchool() {
  const [active, setActive] = useState(0);
  const space = SPACES[active];

  return (
    <section id="inside" aria-labelledby="inside-title" className="section-y bg-ivory-200/60">
      <div className="container-x">
        <SectionHeading
          eyebrow="Inside the school"
          title={
            <span id="inside-title">
              Spaces where children <Accent className="text-royal">learn and grow.</Accent>
            </span>
          }
          intro="Smart classrooms, a computer laboratory, a library, open playgrounds and plenty of activities – the spaces where curiosity turns into knowledge."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <ul className="lg:col-span-5" role="list">
            {SPACES.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.key} className="border-b border-line first:border-t">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    aria-pressed={on}
                    className="group flex w-full items-center gap-5 py-5 text-left"
                  >
                    <span className={`text-xs font-bold tabular-nums tracking-widest transition-colors ${on ? "text-royal" : "text-ink-soft"}`}>0{i + 1}</span>
                    <span className={`flex-1 font-display text-2xl font-semibold tracking-tight transition-colors sm:text-3xl ${on ? "text-ink" : "text-ink-soft group-hover:text-ink"}`}>
                      {s.name}
                    </span>
                    <span className={`grid size-10 place-items-center rounded-full transition-all duration-500 ${on ? "bg-gold text-ink" : "bg-transparent text-ink/30"}`}>
                      <ArrowUpRight className={`size-4 transition-transform duration-500 ${on ? "rotate-45" : ""}`} aria-hidden="true" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-royal-900 shadow-lift">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={space.key}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  {space.image ? (
                    <Photo image={space.image} sizes="(min-width:1024px) 55vw, 100vw" className="absolute inset-0" />
                  ) : (
                    <div className="grain absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#2c4fb8,#0d1b4b_70%)]">
                      <div aria-hidden="true" className="absolute inset-0 opacity-20 [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:44px_44px]" />
                      <div className="relative grid size-40 place-items-center rounded-[2.5rem] bg-white/10 ring-1 ring-white/20 backdrop-blur sm:size-48">
                        {space.icon === "activities" ? <Sparkles className="size-20 text-gold" /> : <FacilityIcon name={space.icon} className="size-20 text-gold" strokeWidth={1.4} />}
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-royal-900/90 via-royal-900/50 to-transparent p-6 pt-24 text-white sm:p-9 sm:pt-28">
                    <p className="max-w-lg text-base leading-relaxed text-white/90 sm:text-lg">{space.text}</p>
                    <Link href={space.href} className="mt-4 inline-flex items-center gap-2 font-bold text-gold hover:underline">
                      Explore {space.name.toLowerCase()} <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
