"use client";

import { HandGrabbing } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useRef } from "react";

import { tech, type TechKey } from "@/content/profile";
import { TechIcon } from "./TechIcon";

const chips: { id: TechKey; left: string; top: string; rotate: number }[] = [
  { id: "next", left: "6%", top: "14%", rotate: -6 },
  { id: "react", left: "36%", top: "50%", rotate: 4 },
  { id: "typescript", left: "58%", top: "12%", rotate: -3 },
  { id: "laravel", left: "68%", top: "60%", rotate: 6 },
  { id: "tailwind", left: "10%", top: "62%", rotate: 3 },
  { id: "postgres", left: "32%", top: "8%", rotate: -2 },
];

/** A live demo of drag physics: chips can be thrown around inside the box and bounce off its edges. */
export function ChipPlayground({ className = "" }: { className?: string }) {
  const area = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={area}
      className={`relative overflow-hidden rounded-2xl border border-dashed border-line-strong bg-bg/60 ${className}`}
    >
      {chips.map((chip) => (
        <motion.div
          key={chip.id}
          drag
          dragConstraints={area}
          dragElastic={0.18}
          dragTransition={{ bounceStiffness: 380, bounceDamping: 16, power: 0.35 }}
          initial={{ rotate: chip.rotate }}
          whileHover={{ scale: 1.05 }}
          whileDrag={{ scale: 1.1, rotate: 0, zIndex: 10 }}
          style={{ left: chip.left, top: chip.top }}
          className="absolute inline-flex cursor-grab touch-none select-none items-center gap-2 rounded-full border border-line bg-elevated px-4 py-2.5 text-sm font-medium shadow-[0_10px_24px_-12px_rgb(var(--shadow-tint)/0.45)] active:cursor-grabbing"
        >
          <TechIcon id={chip.id} label={false} className="size-4" />
          {tech[chip.id].name}
        </motion.div>
      ))}
      <p className="pointer-events-none absolute bottom-3 right-4 inline-flex items-center gap-1.5 text-xs text-faint">
        <HandGrabbing className="size-4" />
        Drag the chips
      </p>
    </div>
  );
}
