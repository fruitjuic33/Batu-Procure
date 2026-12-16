"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ReactNode, RefObject } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  onLoad?: boolean;
};

/**
 * Shared reveal state with three safety nets:
 *  - `onLoad` reveals immediately once mounted (hero / above-the-fold content)
 *  - an IntersectionObserver reveals on scroll
 *  - a timeout forces content visible so a missed observer can never hide it
 * Reduced-motion users skip animation entirely.
 */
function useRevealState<T extends HTMLElement>(onLoad: boolean, margin: string) {
  const ref = useRef<T | null>(null);
  const inView = useInView(ref as RefObject<Element | null>, {
    once: true,
    margin: margin as never,
  });
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const reduced = useReducedMotion();
  const [forced, setForced] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(() => setForced(true), 2500);
    return () => clearTimeout(t);
  }, [reduced]);

  return {
    ref: ref as RefObject<T | null>,
    shown: Boolean(reduced) || (onLoad ? mounted : inView) || forced,
    reduced: Boolean(reduced),
  };
}

/** Text/heading reveal: slides up from behind a clip mask. */
export function MaskReveal({
  children,
  className = "",
  delay = 0,
  onLoad = false,
  y = "110%",
}: RevealProps & { y?: string }) {
  const { ref, shown, reduced } = useRevealState<HTMLSpanElement>(
    onLoad,
    "-8% 0px -8% 0px"
  );

  return (
    <span
      ref={ref}
      className={`block overflow-hidden ${onLoad ? "glitch-once " : ""}${className}`}
    >
      <motion.span
        className="block"
        initial={{ y }}
        animate={shown ? { y: "0%" } : { y }}
        transition={{ duration: reduced ? 0 : 0.9, ease, delay: reduced ? 0 : delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Block fade + rise. */
export function FadeUp({
  children,
  className = "",
  delay = 0,
  onLoad = false,
  y = 28,
}: RevealProps & { y?: number }) {
  const { ref, shown, reduced } = useRevealState<HTMLDivElement>(
    onLoad,
    "-10% 0px -10% 0px"
  );

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ y, opacity: 0 }}
      animate={shown ? { y: 0, opacity: 1 } : { y, opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.8, ease, delay: reduced ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Image reveal: clip-path wipe up.
 * The observer lives on an unclipped outer wrapper so native lazy loading can
 * see the element; only the inner layer is clipped during the animation.
 */
export function ImageReveal({
  children,
  className = "",
  ratio = "4/5",
  delay = 0,
  onLoad = false,
}: {
  children: ReactNode;
  className?: string;
  ratio?: string;
  delay?: number;
  onLoad?: boolean;
}) {
  const { ref, shown, reduced } = useRevealState<HTMLDivElement>(
    onLoad,
    "-12% 0px -12% 0px"
  );

  return (
    <div ref={ref} className="relative w-full" style={{ aspectRatio: ratio }}>
      <motion.div
        className={`media-round media-zoom absolute inset-0 overflow-hidden ${className}`}
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        animate={shown ? { clipPath: "inset(0 0 0% 0)" } : { clipPath: "inset(0 0 100% 0)" }}
        transition={{ duration: reduced ? 0 : 1.1, ease, delay: reduced ? 0 : delay }}
      >
        {children}
      </motion.div>
    </div>
  );
}
