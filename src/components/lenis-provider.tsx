"use client";

import Lenis from "lenis";
import { MotionConfig } from "framer-motion";
import { useEffect, type ReactNode } from "react";
import { SCROLL_TOP_EVENT, type ScrollTopDetail } from "@/lib/scroll";

export function LenisProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true, duration: 1.2 });

    const onScrollTop = (event: Event) => {
      const detail = (event as CustomEvent<ScrollTopDetail>).detail;
      if (detail) detail.handled = true;
      lenis.scrollTo(0, { immediate: true, force: true });
    };

    window.addEventListener(SCROLL_TOP_EVENT, onScrollTop);

    let raf: number;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener(SCROLL_TOP_EVENT, onScrollTop);
      lenis.destroy();
    };
  }, []);

  // MotionConfig reducedMotion="user" makes every framer-motion transform
  // animation in the app respect prefers-reduced-motion automatically.
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
