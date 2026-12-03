"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { GalleryCategory, SchoolImage } from "@/data/assets";

type Item = SchoolImage & { category: GalleryCategory };

export function GalleryGrid({ items, categories }: { items: Item[]; categories: GalleryCategory[] }) {
  const [filter, setFilter] = useState<GalleryCategory | "All">("All");
  const [index, setIndex] = useState<number | null>(null);
  const visible = useMemo(() => (filter === "All" ? items : items.filter((i) => i.category === filter)), [filter, items]);
  const columnCount = useColumnCount();
  // Balanced masonry: each photo goes into the currently shortest column (keeps reading order left→right).
  const columns = useMemo(() => {
    const cols: { item: Item; index: number }[][] = Array.from({ length: columnCount }, () => []);
    const heights = new Array(columnCount).fill(0);
    visible.forEach((item, index) => {
      const c = heights.indexOf(Math.min(...heights));
      cols[c].push({ item, index });
      heights[c] += item.height / item.width;
    });
    return cols;
  }, [visible, columnCount]);

  return (
    <>
      <div role="group" aria-label="Filter photos by category" className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
        {(["All", ...categories] as const).map((c) => {
          const count = c === "All" ? items.length : items.filter((i) => i.category === c).length;
          const on = filter === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(c)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition ${on ? "bg-royal text-white" : "bg-white text-ink ring-1 ring-line hover:ring-royal/40"}`}
            >
              {c}
              <span className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${on ? "bg-white/20" : "bg-ivory-200"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} photos{filter !== "All" ? ` in ${filter}` : ""}.
      </p>

      <div className="mt-10 grid gap-4" style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }}>
        {columns.map((col, ci) => (
          <ul key={ci} className="flex flex-col gap-4">
            <AnimatePresence initial={false}>
              {col.map(({ item: im, index: i }) => (
                <motion.li
                  key={im.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    className="group relative block w-full overflow-hidden rounded-[1.5rem] bg-ivory-200 text-left"
                    aria-label={`Open photo: ${im.alt}`}
                  >
                    <Image
                      src={im.src}
                      alt={im.alt}
                      width={im.width}
                      height={im.height}
                      sizes="(min-width:1024px) 31vw, (min-width:640px) 48vw, 100vw"
                      placeholder={im.blurDataURL ? "blur" : "empty"}
                      blurDataURL={im.blurDataURL}
                      loading="lazy"
                      className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute inset-0 flex items-end justify-between gap-3 bg-gradient-to-t from-royal-900/75 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <span className="text-sm font-semibold text-white">{im.category}</span>
                      <span className="grid size-10 place-items-center rounded-full bg-white/90 text-royal">
                        <Expand className="size-4" aria-hidden="true" />
                      </span>
                    </span>
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        ))}
      </div>

      <Lightbox items={visible} index={index} onIndex={setIndex} />
    </>
  );
}

function useColumnCount() {
  const [n, setN] = useState(3);
  useEffect(() => {
    const lg = window.matchMedia("(min-width: 1024px)");
    const sm = window.matchMedia("(min-width: 640px)");
    const update = () => setN(lg.matches ? 3 : sm.matches ? 2 : 1);
    update();
    lg.addEventListener("change", update);
    sm.addEventListener("change", update);
    return () => {
      lg.removeEventListener("change", update);
      sm.removeEventListener("change", update);
    };
  }, []);
  return n;
}

function Lightbox({ items, index, onIndex }: { items: Item[]; index: number | null; onIndex: (i: number | null) => void }) {
  const open = index !== null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const [dir, setDir] = useState(0);

  const go = useCallback(
    (d: number) => {
      if (index === null) return;
      setDir(d);
      onIndex((index + d + items.length) % items.length);
    },
    [index, items.length, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onIndex(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lastFocus.current?.focus();
    };
  }, [open, go, onIndex]);

  const im = index !== null ? items[index] : null;

  return (
    <AnimatePresence>
      {im && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-[80] flex flex-col bg-royal-900/95 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onIndex(null)}
        >
          <div className="flex items-center justify-between p-4 text-white sm:p-6">
            <p className="text-sm font-semibold tabular-nums text-white/70">
              {index! + 1} / {items.length} · {im.category}
            </p>
            <button ref={closeRef} type="button" onClick={() => onIndex(null)} className="grid size-12 place-items-center rounded-full bg-white/10 transition hover:bg-white/20" aria-label="Close photo viewer">
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-20" onClick={(e) => e.stopPropagation()}>
            <AnimatePresence mode="popLayout" custom={dir} initial={false}>
              <motion.div
                key={im.id}
                custom={dir}
                initial={{ opacity: 0, x: dir * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -60 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-full max-h-[78vh] w-full"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(1);
                  else if (info.offset.x > 60) go(-1);
                }}
              >
                <Image src={im.src} alt={im.alt} fill sizes="100vw" className="object-contain" placeholder={im.blurDataURL ? "blur" : "empty"} blurDataURL={im.blurDataURL} />
              </motion.div>
            </AnimatePresence>
            <button type="button" onClick={() => go(-1)} className="absolute top-1/2 left-3 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/25 sm:grid" aria-label="Previous photo">
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(1)} className="absolute top-1/2 right-3 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/25 sm:grid" aria-label="Next photo">
              <ChevronRight className="size-6" aria-hidden="true" />
            </button>
          </div>
          <p className="px-6 pb-6 text-center text-sm text-white/75" onClick={(e) => e.stopPropagation()}>{im.alt}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
