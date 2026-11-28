import { ArrowDown, DownloadSimple } from "@phosphor-icons/react/ssr";
import type { CSSProperties } from "react";

import { profile } from "@/content/profile";
import { Aurora } from "./Aurora";
import { IdCard } from "./IdCard";
import { MagneticButton } from "./MagneticButton";
import { RolePill } from "./RolePill";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  const letters = [...profile.name];

  return (
    <section id="top" className="relative isolate">
      <Aurora />

      <div className="mx-auto grid min-h-[100dvh] max-w-[1400px] grid-cols-1 items-center gap-14 px-4 pb-16 pt-28 md:px-6 lg:grid-cols-[1.3fr_0.7fr] lg:gap-10 lg:pb-12 lg:pt-24">
        <div>
          <RolePill roles={profile.roles} />

          {/* Letters rise one after another; pure CSS so it plays before hydration. */}
          <h1
            aria-label={profile.name}
            className="mt-7 font-semibold leading-[0.9] tracking-[-0.055em] text-[clamp(4.5rem,14vw,10.5rem)]"
          >
            <span aria-hidden className="block overflow-hidden pb-[0.08em] pr-[0.05em]">
              {letters.map((ch, i) =>
                ch === " " ? (
                  <span key={i} className="inline-block w-[0.24em]" />
                ) : (
                  <span key={i} className="letter" style={{ "--i": i } as CSSProperties}>
                    {ch}
                  </span>
                ),
              )}
              <span className="letter text-accent" style={{ "--i": letters.length } as CSSProperties}>
                .
              </span>
            </span>
          </h1>

          <p className="fade-up mt-6 max-w-[38ch] text-lg leading-relaxed text-muted md:text-xl" style={delay(560)}>
            {profile.intro}
          </p>

          <div className="fade-up mt-9 flex flex-wrap items-center gap-3" style={delay(720)}>
            <MagneticButton href="#work">
              View work
              <ArrowDown weight="bold" className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </MagneticButton>
            <MagneticButton href={profile.resume} variant="ghost" download="Dinesh_K_Resume.pdf">
              Download resume
              <DownloadSimple className="size-4" />
            </MagneticButton>
          </div>
        </div>

        <IdCard />
      </div>
    </section>
  );
}
