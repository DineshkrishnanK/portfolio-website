import { ArrowUp, ArrowUpRight, GithubLogo, LinkedinLogo } from "@phosphor-icons/react/ssr";

import { profile } from "@/content/profile";
import { Aurora } from "./Aurora";
import { CopyEmail } from "./CopyEmail";
import { MagneticButton } from "./MagneticButton";
import { Reveal } from "./Reveal";
import { WordReveal } from "./WordReveal";

const social = [
  { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedinLogo },
  { href: profile.links.github, label: "GitHub", Icon: GithubLogo },
];

export function Contact() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative isolate overflow-hidden border-t border-line">
      <Aurora className="-scale-x-100" />

      <div className="mx-auto max-w-[1400px] px-4 pb-10 pt-24 md:px-6 md:pt-36">
        <WordReveal
          text={profile.contact.heading}
          className="max-w-[14ch] text-[clamp(3rem,8.5vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-5">
            <p className="max-w-[42ch] text-lg leading-relaxed text-muted">{profile.contact.body}</p>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-wrap items-center gap-3 lg:col-span-7 lg:justify-end">
            <MagneticButton href={`mailto:${profile.email}`}>
              Get in touch
              <ArrowUpRight weight="bold" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </MagneticButton>
            <CopyEmail email={profile.email} />
            {social.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid size-12 place-items-center rounded-full border border-line-strong text-ink transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-ink hover:text-bg"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </Reveal>
        </div>

        <div className="mt-24 flex flex-col gap-4 border-t border-line pt-8 text-sm text-faint md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {profile.name}. Designed and built in Madurai.
          </p>
          <div className="flex items-center gap-6">
            <a href={profile.resume} download="Dinesh_K_Resume.pdf" className="transition-colors hover:text-ink">
              Download resume
            </a>
            <a href="#top" className="group inline-flex items-center gap-1.5 transition-colors hover:text-ink">
              Back to top
              <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
