import { GraduationCap, SealCheck, Translate } from "@phosphor-icons/react/ssr";

import { profile } from "@/content/profile";
import { Reveal } from "./Reveal";

export function Credentials() {
  const { credentials: c } = profile;

  return (
    <section id="credentials" className="mx-auto max-w-[1400px] px-4 py-24 md:px-6 md:py-32">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.04em] md:text-7xl">{c.heading}</h2>
          </Reveal>

          <Reveal delay={0.08} className="mt-12">
            <p className="flex items-center gap-2 text-sm text-faint">
              <GraduationCap className="size-5" />
              <span className="tabular">{c.education.years}</span>
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight">{c.education.degree}</h3>
            <p className="mt-1 text-ink">{c.education.school}</p>
            <p className="mt-4 max-w-[46ch] leading-relaxed text-muted">{c.education.body}</p>
          </Reveal>

          <Reveal delay={0.14}>
            <ul className="mt-10 flex flex-wrap gap-3" aria-label="Languages">
              {c.languages.map((l) => (
                <li key={l.name} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm">
                  <Translate className="size-4 text-faint" />
                  {l.name}
                  <span className="text-faint">{l.level}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <ul className="divide-y divide-line lg:col-span-7 lg:pt-2" aria-label="Certifications">
          {c.certifications.map((cert, i) => (
            <Reveal as="li" key={cert.name} delay={i * 0.06}>
              <div className="group flex items-center justify-between gap-6 py-7">
                <div className="flex items-center gap-5 transition-transform duration-500 ease-out-expo group-hover:translate-x-2">
                  <SealCheck weight="duotone" className="size-9 shrink-0 text-accent transition-transform duration-500 ease-out-expo group-hover:rotate-12" />
                  <div>
                    <p className="text-2xl font-medium tracking-tight md:text-3xl">{cert.name}</p>
                    <p className="mt-1 text-sm text-faint">{cert.issuer}</p>
                  </div>
                </div>
                <span className="hidden text-sm text-faint sm:block">Certified</span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
