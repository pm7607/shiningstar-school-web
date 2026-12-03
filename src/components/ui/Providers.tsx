"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";

/**
 * Clicking a link to the page you are already on (e.g. the logo or "Home"
 * while on the home page) scrolls back to the top instead of doing nothing.
 */
function useSamePageLinksScrollTop() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.origin !== location.origin) return;
      if (a.pathname === location.pathname && !a.hash) {
        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
}

export function Providers({ children }: { children: React.ReactNode }) {
  useSamePageLinksScrollTop();
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
