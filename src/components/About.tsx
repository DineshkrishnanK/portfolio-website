import { profile } from "@/content/profile";
import { CountUp } from "./CountUp";
import { Reveal } from "./Reveal";
import { ScrollRevealText } from "./ScrollRevealText";

export function About() {
  const { about } = profile;

  return (
    <section id="about" className="mx-auto max-w-[1400px] px-4 py-24 md:px-6 md:py-36">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Reveal>
            <h2 className="max-w-[14ch] text-3xl font-semibold leading-[1.05] tracking-tight md:text-4xl">{about.heading}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="mt-10 grid gap-6">
              {about.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-sm text-faint">{fact.label}</dt>
                  <dd className="mt-1 text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <ScrollRevealText
            text={about.statement}
            className="text-[clamp(1.75rem,3.5vw,3.25rem)] font-medium leading-[1.16] tracking-[-0.025em]"
          />
        </div>
      </div>

      <ul className="mt-20 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-line pt-12 md:mt-28 lg:grid-cols-4">
        {about.stats.map((stat, i) => (
          <Reveal as="li" key={stat.label} delay={i * 0.08}>
            <p className="text-6xl font-semibold tracking-[-0.05em] md:text-7xl">
              <CountUp value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-3 max-w-[24ch] text-muted">{stat.label}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
