"use client";

import { useRef, type PointerEvent } from "react";

/** A card whose border and surface light up under the pointer. Styles live in globals.css (.spotlight). */
export function SpotlightCard({ className = "", children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <div ref={ref} onPointerMove={onMove} className={`spotlight overflow-hidden rounded-3xl ${className}`}>
      {children}
    </div>
  );
}
