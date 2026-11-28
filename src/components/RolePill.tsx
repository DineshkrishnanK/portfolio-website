"use client";

import { Code } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

/** Cycles through Dinesh's roles; the pill resizes smoothly to each one. */
export function RolePill({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % roles.length), 2600);
    return () => window.clearInterval(timer);
  }, [reduce, roles.length]);

  return (
    <div className="fade-up" style={{ "--d": "40ms" } as React.CSSProperties}>
      <motion.p
        layout
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="inline-flex h-10 items-center gap-2.5 overflow-hidden rounded-full border border-line bg-surface/70 pl-1.5 pr-4 text-sm backdrop-blur"
      >
        <motion.span layout="position" className="grid size-7 place-items-center rounded-full bg-accent text-accent-ink">
          <Code weight="bold" className="size-3.5" />
        </motion.span>
        <span className="sr-only">{roles.join(", ")}</span>
        <span aria-hidden className="relative grid h-5 overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={roles[index]}
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-110%", opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="whitespace-nowrap font-medium leading-5 text-ink"
            >
              {roles[index]}
            </motion.span>
          </AnimatePresence>
        </span>
      </motion.p>
    </div>
  );
}
