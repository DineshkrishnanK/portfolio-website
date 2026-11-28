"use client";

import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useRef } from "react";

import { profile, tech, type TechKey } from "@/content/profile";
import { TechIcon } from "./TechIcon";

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

/**
 * The tech strip under the hero. It drifts on its own, speeds up with scroll speed and
 * flips direction when you scroll back up. Slows down under the pointer.
 */
export function StackMarquee() {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, { damping: 50, stiffness: 400 });
  const boost = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(-1);
  const hovering = useRef(false);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef);

  useAnimationFrame((_, delta) => {
    if (reduce || !inView) return;
    const b = boost.get();
    if (b < 0) direction.current = 1;
    else if (b > 0) direction.current = -1;
    let move = direction.current * 1.4 * (Math.min(delta, 64) / 1000) * (hovering.current ? 0.2 : 1);
    move += move * Math.abs(b);
    baseX.set(baseX.get() + move);
  });

  const items = profile.marquee;

  return (
    <section ref={sectionRef} aria-label="Technologies I work with" className="border-y border-line py-7">
      {/* Reduced motion: a still, wrapped row instead of the moving strip. */}
      <ul className="mx-auto hidden max-w-[1400px] flex-wrap justify-center gap-x-10 gap-y-5 px-4 motion-reduce:flex">
        {items.map((id) => (
          <Item key={id} id={id} />
        ))}
      </ul>

      <div
        className="marquee-mask overflow-hidden motion-reduce:hidden"
        onPointerEnter={() => (hovering.current = true)}
        onPointerLeave={() => (hovering.current = false)}
      >
        <motion.div style={{ x }} className="flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0 items-center gap-12 pr-12 md:gap-16 md:pr-16">
              {items.map((id) => (
                <Item key={id} id={id} />
              ))}
            </ul>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Item({ id }: { id: TechKey }) {
  return (
    <li className="flex items-center gap-3 text-faint transition-colors duration-300 hover:text-ink">
      <TechIcon id={id} label={false} className="size-7" />
      <span className="whitespace-nowrap text-lg font-medium tracking-tight md:text-xl">{tech[id].name}</span>
    </li>
  );
}
