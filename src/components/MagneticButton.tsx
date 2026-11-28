"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  download?: string;
  external?: boolean;
  className?: string;
};

const variants = {
  primary: "accent-button text-accent-ink hover:brightness-110",
  ghost: "border border-line-strong bg-surface/60 text-ink backdrop-blur hover:bg-elevated",
};

const spring = { stiffness: 260, damping: 18, mass: 0.5 };

/** A pill link that leans toward the pointer; the label travels a little further than the pill. */
export function MagneticButton({ href, children, variant = "primary", download, external, className = "" }: Props) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);
  const labelX = useTransform(sx, (v) => v * 0.45);
  const labelY = useTransform(sy, (v) => v * 0.45);

  function onMove(e: PointerEvent<HTMLAnchorElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.45);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      href={href}
      download={download}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.96 }}
      className={`group relative inline-flex h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-full px-6 text-[15px] font-medium transition-[background-color,filter] duration-300 ${variants[variant]} ${className}`}
    >
      <motion.span style={{ x: labelX, y: labelY }} className="relative flex items-center gap-2">
        {children}
      </motion.span>
    </motion.a>
  );
}
