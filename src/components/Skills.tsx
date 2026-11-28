"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";

import { profile, tech } from "@/content/profile";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "./SpotlightCard";
import { TechIcon } from "./TechIcon";

const groups = profile.skills.groups;

/** Tabbed skills. The active-tab pill glides between tabs and each grid staggers in. */
export function Skills() {
  const [active, setActive] = useState(groups[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const group = groups.find((g) => g.id === active) ?? groups[0];

  // Arrow keys move between tabs, as the ARIA tabs pattern expects.
  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const current = groups.findIndex((g) => g.id === active);
    const next = (current + (e.key === "ArrowRight" ? 1 : -1) + groups.length) % groups.length;
    setActive(groups[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <section id="skills" className="mx-auto max-w-[1400px] px-4 py-24 md:px-6 md:py-36">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.04em] md:text-7xl">{profile.skills.heading}</h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div
            role="tablist"
            aria-label="Skill groups"
            onKeyDown={onKeyDown}
            className="flex w-fit max-w-full overflow-x-auto rounded-full border border-line bg-surface p-1"
          >
            {groups.map((g, i) => {
              const selected = g.id === active;
              return (
                <button
                  key={g.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${g.id}`}
                  type="button"
                  aria-selected={selected}
                  aria-controls="skills-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(g.id)}
                  className="relative h-10 shrink-0 rounded-full px-4 text-sm font-medium"
                >
                  {selected && (
                    <motion.span
                      layoutId="skills-tab"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className={`relative transition-colors duration-300 ${selected ? "text-bg" : "text-muted hover:text-ink"}`}>
                    {g.label} <span className="tabular opacity-60">{g.items.length}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>

      <div id="skills-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-12 min-h-[22rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={active}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
            initial="hidden"
            animate="show"
            exit="exit"
            variants={{
              show: { transition: { staggerChildren: 0.04 } },
              exit: { opacity: 0, y: -8, transition: { duration: 0.16 } },
            }}
          >
            {group.items.map((item) => (
              <motion.li
                key={item.key}
                variants={{
                  hidden: { opacity: 0, y: 18, scale: 0.98 },
                  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 320, damping: 28 } },
                }}
              >
                <SpotlightCard className="group flex h-full items-center gap-4 border border-line bg-surface p-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-line bg-elevated text-ink transition-transform duration-500 ease-out-expo group-hover:-rotate-6 group-hover:scale-105">
                    <TechIcon id={item.key} label={false} className="size-6" />
                  </span>
                  <span>
                    <span className="block font-medium">{tech[item.key].name}</span>
                    <span className="block text-sm text-faint">{item.note}</span>
                  </span>
                </SpotlightCard>
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </section>
  );
}
