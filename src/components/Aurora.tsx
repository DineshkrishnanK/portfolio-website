"use client";

import { useInView } from "motion/react";
import { useRef } from "react";

/** Slow-drifting ambient light (styles in globals.css, .aurora). Pauses while off screen to save battery. */
export function Aurora({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  return (
    <div
      ref={ref}
      aria-hidden
      data-paused={!inView}
      className={`aurora pointer-events-none absolute inset-0 -z-10 ${className}`}
    />
  );
}
