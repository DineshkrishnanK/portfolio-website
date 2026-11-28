"use client";

import { ArrowUpRight, ChartLineUp, MusicNotes } from "@phosphor-icons/react";
import { motion, useMotionValue, useScroll, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { profile, type Project } from "@/content/profile";
import { Reveal } from "./Reveal";

/**
 * Selected work. On large screens the section pins and vertical scrolling pans the
 * projects sideways, one at a time. On phones, tablets and with reduced motion it is a
 * plain vertical list.
 */
export function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [distance, setDistance] = useState(0);
  const distanceMv = useMotionValue(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const query = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");

    const measure = () => {
      const on = query.matches;
      const d = on ? Math.max(0, track.scrollWidth - window.innerWidth) : 0;
      setPinned(on);
      setDistance(d);
      distanceMv.set(d);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    query.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      query.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, [distanceMv]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform([scrollYProgress, distanceMv], ([p, d]: number[]) => -p * d);
  const imageShift = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative !scroll-mt-0"
      style={pinned ? { height: `calc(100dvh + ${distance}px)` } : undefined}
    >
      <div className={pinned ? "sticky top-0 flex h-[100dvh] items-center overflow-hidden" : "py-24 md:py-32"}>
        <motion.div
          ref={trackRef}
          style={{ x: pinned ? x : 0 }}
          className={
            pinned
              ? "flex w-max items-start gap-10 pl-[max(1.5rem,calc((100vw-1400px)/2+1.5rem))] pr-[10vw]"
              : "mx-auto flex max-w-[1400px] flex-col gap-20 px-4 md:px-6"
          }
        >
          <div className="w-full shrink-0 lg:w-[min(28rem,32vw)] lg:self-center">
            <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.04em] md:text-7xl">{profile.work.heading}</h2>
            <p className="mt-6 max-w-[32ch] text-lg text-muted">{profile.work.lead}</p>
          </div>

          {profile.work.projects.map((project) =>
            pinned ? (
              <ProjectCard key={project.title} project={project} imageShift={imageShift} />
            ) : (
              <Reveal key={project.title}>
                <ProjectCard project={project} />
              </Reveal>
            ),
          )}
        </motion.div>

        {pinned && (
          <motion.div
            aria-hidden
            style={{ scaleX: scrollYProgress }}
            className="absolute bottom-10 left-[max(1.5rem,calc((100vw-1400px)/2+1.5rem))] h-px w-48 origin-left bg-[linear-gradient(90deg,var(--accent),var(--accent-2))]"
          />
        )}
      </div>
    </section>
  );
}

function ProjectCard({ project, imageShift }: { project: Project; imageShift?: MotionValue<string> }) {
  return (
    <article className="group w-full shrink-0 lg:w-[min(62vw,900px,calc((100dvh-17rem)*1.6))]">
      <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-line bg-elevated shadow-[0_40px_70px_-40px_rgb(var(--shadow-tint)/0.45)]">
        {project.image ? (
          <motion.div style={{ x: imageShift ?? 0 }} className="absolute inset-y-0 -inset-x-[6%]">
            <Image
              src={project.image}
              alt={project.imageAlt ?? ""}
              fill
              sizes="(min-width: 1024px) 62vw, 100vw"
              className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
            />
          </motion.div>
        ) : (
          <VisualPanel kind={project.visual} />
        )}
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-[1fr_auto] md:items-start md:gap-10">
        <div>
          <p className="text-sm text-faint">{project.kind}</p>
          <h3 className="mt-1.5 text-2xl font-semibold tracking-tight md:text-3xl">{project.title}</h3>
          <p className="mt-3 max-w-[58ch] leading-relaxed text-muted">{project.description}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                {t}
              </li>
            ))}
          </ul>
        </div>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-fit items-center gap-2 whitespace-nowrap rounded-full border border-line-strong px-5 text-sm font-medium transition-colors duration-300 hover:bg-ink hover:text-bg"
          >
            {project.linkLabel ?? "Open project"}
            <ArrowUpRight className="size-4" />
          </a>
        )}
      </div>
    </article>
  );
}

function VisualPanel({ kind }: { kind?: Project["visual"] }) {
  const PanelIcon = kind === "music" ? MusicNotes : ChartLineUp;
  return (
    <div className="dot-grid absolute inset-0 grid place-items-center">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(55%_60%_at_50%_50%,color-mix(in_oklab,var(--accent)_18%,transparent),transparent_70%)]"
      />
      <div className="relative grid size-36 place-items-center rounded-3xl border border-line bg-surface shadow-[0_30px_60px_-30px_rgb(var(--shadow-tint)/0.5)] transition-transform duration-700 ease-out-expo group-hover:-rotate-6 group-hover:scale-105 md:size-44">
        <PanelIcon weight="duotone" className="size-16 text-accent md:size-20" />
      </div>
    </div>
  );
}
