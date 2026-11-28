"use client";

import { motion } from "motion/react";

const bars = [0.38, 0.62, 0.48, 0.82, 0.58, 0.94, 0.74];

/** A small decorative bar chart that grows in when it enters the viewport. */
export function DataBars({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`flex h-28 items-end gap-2 ${className}`}>
      {bars.map((h, i) => (
        <motion.span
          key={i}
          className="flex-1 origin-bottom rounded-t-md bg-[linear-gradient(to_top,var(--accent),var(--accent-2))]"
          style={{ height: `${h * 100}%`, opacity: 0.35 + h * 0.65 }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ type: "spring", stiffness: 110, damping: 15, delay: 0.1 + i * 0.07 }}
        />
      ))}
    </div>
  );
}
