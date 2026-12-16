"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function ParallaxImage({
  src,
  alt,
  label,
}: {
  src: string;
  alt: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? ["0%", "0%"] : ["-7%", "7%"]
  );

  return (
    <figure ref={ref} className="group">
      <div className="media-round media-zoom relative aspect-[4/5] w-full overflow-hidden bg-surface">
        <motion.div className="absolute inset-x-0 -inset-y-[8%]" style={{ y }}>
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover"
          />
        </motion.div>
      </div>
      <figcaption className="mt-5 flex items-baseline justify-between border-b border-foreground/10 pb-3">
        <span className="font-anton text-lg uppercase">{label}</span>
        <span className="text-mono-xs text-muted">↗</span>
      </figcaption>
    </figure>
  );
}