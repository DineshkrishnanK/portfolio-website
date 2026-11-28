"use client";

import {
  ArrowUpRight,
  BellRinging,
  ClipboardText,
  DeviceMobileCamera,
  FileMagnifyingGlass,
  ShieldCheck,
  SquaresFour,
  Storefront,
  TestTube,
  Translate,
  type Icon,
} from "@phosphor-icons/react";
import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

import { profile, tech, type ContributionIcon } from "@/content/profile";
import { Reveal } from "./Reveal";
import { TechIcon } from "./TechIcon";

const icons: Record<ContributionIcon, Icon> = {
  rfq: ClipboardText,
  seller: Storefront,
  fileSearch: FileMagnifyingGlass,
  languages: Translate,
  security: ShieldCheck,
  admin: SquaresFour,
  mobile: DeviceMobileCamera,
  reach: BellRinging,
  quality: TestTube,
};

export function Experience() {
  const exp = profile.experience;
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.75", "end 0.65"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <section id="experience" className="mx-auto max-w-[1400px] px-4 py-24 md:px-6 md:py-36">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        {/* The role stays in view while its contributions scroll past. */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.04em] md:text-7xl">{exp.heading}</h2>
            </Reveal>

            <Reveal delay={0.08}>
              <article className="mt-10 rounded-3xl border border-line bg-surface p-6 md:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center rounded-full bg-accent/12 px-3 py-1 text-xs font-medium text-accent">
                    Current role
                  </span>
                  <span className="tabular text-sm text-faint">{exp.period}</span>
                </div>

                <h3 className="mt-5 text-2xl font-semibold tracking-tight">{exp.role}</h3>
                <p className="mt-1 text-ink">{exp.company}</p>
                <p className="mt-1 text-sm text-faint">{exp.meta}</p>
                <p className="mt-5 leading-relaxed text-muted">{exp.summary}</p>

                <a
                  href={exp.product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-6 inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium transition-colors duration-300 hover:bg-ink hover:text-bg"
                >
                  {exp.product.name}
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>

                <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-6" aria-label="Stack at LeadAtoZ">
                  {exp.stack.map((id) => (
                    <li key={id} title={tech[id].name} className="grid size-9 place-items-center rounded-full border border-line bg-elevated text-muted">
                      <TechIcon id={id} className="size-4" />
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
        </div>

        <div ref={listRef} className="relative lg:col-span-7 lg:pl-14">
          <div aria-hidden className="absolute inset-y-0 left-0 hidden w-px bg-line lg:block" />
          <motion.div
            aria-hidden
            style={{ scaleY: lineScale }}
            className="absolute inset-y-0 left-0 hidden w-px origin-top bg-[linear-gradient(to_bottom,var(--accent-2),var(--accent))] motion-reduce:![transform:none] lg:block"
          />

          <Reveal>
            <h3 className="text-lg font-medium text-muted">
              What I built at <span className="text-ink">{exp.product.name}</span>
            </h3>
          </Reveal>

          <ul className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {exp.contributions.map((item, i) => {
              const ItemIcon = icons[item.icon];
              return (
                <Reveal as="li" key={item.title} delay={(i % 2) * 0.08} className={item.wide ? "sm:col-span-2" : undefined}>
                  <div className={`group ${item.wide ? "flex flex-col gap-5 border-t border-line pt-10 sm:flex-row sm:items-start sm:gap-6" : ""}`}>
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-line bg-surface text-accent transition-transform duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:-rotate-6">
                      <ItemIcon weight="duotone" className="size-6" />
                    </span>
                    <div>
                      <h4 className={`text-xl font-semibold tracking-tight ${item.wide ? "" : "mt-5"}`}>{item.title}</h4>
                      <p className="mt-2 max-w-[60ch] leading-relaxed text-muted">{item.body}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
