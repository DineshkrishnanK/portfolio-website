"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

const format = (n: number, suffix: string) => `${Math.round(n).toLocaleString("en-IN")}${suffix}`;

/**
 * Counts up to `value` the first time it scrolls into view. The server renders the final
 * number, so it reads correctly without JavaScript and for screen readers.
 */
export function CountUp({ value, suffix = "", className = "" }: { value: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduce = useReducedMotion();

  // Park at zero until it is seen, so the count is the first thing a visitor watches.
  useEffect(() => {
    if (!reduce && ref.current && !inView) ref.current.textContent = format(0, suffix);
  }, [reduce, inView, suffix]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (reduce) {
      el.textContent = format(value, suffix);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = format(v, suffix);
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, suffix]);

  return (
    <>
      <span className="sr-only">{format(value, suffix)}</span>
      <span ref={ref} aria-hidden className={`tabular ${className}`}>
        {format(value, suffix)}
      </span>
    </>
  );
}
