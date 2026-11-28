"use client";

import { MapPin } from "@phosphor-icons/react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import type { PointerEvent } from "react";

import { profile } from "@/content/profile";
import { TechIcon } from "./TechIcon";

const spring = { stiffness: 150, damping: 20, mass: 0.6 };

/**
 * The hero's ID card. It swings in on load, tilts toward the pointer in 3D, the photo
 * drifts against the tilt for depth, and a soft glare follows the cursor.
 */
export function IdCard() {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);

  const rotateY = useTransform(sx, [0, 1], [-9, 9]);
  const rotateX = useTransform(sy, [0, 1], [7, -7]);
  const photoX = useTransform(sx, [0, 1], [10, -10]);
  const photoY = useTransform(sy, [0, 1], [8, -8]);
  const glareX = useTransform(sx, (v) => `${v * 100}%`);
  const glareY = useTransform(sy, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(480px circle at ${glareX} ${glareY}, rgb(255 255 255 / 0.22), transparent 45%)`;

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }

  function onLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <div className="relative mx-auto w-full max-w-[380px] [perspective:1400px] lg:mr-0">
      <motion.div
        initial={{ opacity: 0, y: 70, rotateX: 24, rotateZ: -6, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, rotateX: 0, rotateZ: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 55, damping: 13, delay: 0.5 }}
        className="[transform-style:preserve-3d]"
      >
        <motion.div
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative rounded-[28px] border border-line bg-surface p-2.5 shadow-[0_50px_90px_-40px_rgb(var(--shadow-tint)/0.55)]"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-elevated">
            <motion.div style={{ x: photoX, y: photoY, scale: 1.1 }} className="absolute inset-0">
              <Image
                src={profile.photo}
                alt={profile.photoAlt}
                fill
                priority
                sizes="(min-width: 1024px) 380px, 90vw"
                className="object-cover object-[50%_28%]"
              />
            </motion.div>
            <motion.div aria-hidden style={{ background: glare }} className="pointer-events-none absolute inset-0 mix-blend-soft-light" />
          </div>

          <div className="flex items-start justify-between gap-4 px-3 pb-1 pt-4" style={{ transform: "translateZ(24px)" }}>
            <div>
              <p className="text-lg font-semibold tracking-tight">{profile.name}</p>
              <p className="text-sm text-muted">{profile.title}</p>
            </div>
            <div className="flex -space-x-1.5 pt-1" aria-label="Main stack: Next.js, React, Laravel">
              {(["next", "react", "laravel"] as const).map((id) => (
                <span key={id} className="grid size-8 place-items-center rounded-full border border-line bg-elevated text-ink">
                  <TechIcon id={id} label={false} className="size-4" />
                </span>
              ))}
            </div>
          </div>

          <div className="mx-3 mt-3 flex items-center justify-between gap-3 border-t border-line pb-2 pt-3 text-sm">
            {profile.openToWork ? (
              <span className="inline-flex items-center gap-2 font-medium text-ink">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                {profile.availability}
              </span>
            ) : (
              <span />
            )}
            <span className="inline-flex items-center gap-1 text-muted">
              <MapPin className="size-4" />
              Madurai
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
