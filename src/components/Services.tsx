import { profile, type TechKey } from "@/content/profile";
import { ChipPlayground } from "./ChipPlayground";
import { DataBars } from "./DataBars";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "./SpotlightCard";
import { TechIcon } from "./TechIcon";

type Item = { title: string; body: string; stack: TechKey[] };

function ServiceText({ item, tone = "default" }: { item: Item; tone?: "default" | "accent" }) {
  const onAccent = tone === "accent";
  return (
    <div>
      <ul className="flex gap-2" aria-label={`Tools: ${item.stack.join(", ")}`}>
        {item.stack.map((id) => (
          <li
            key={id}
            className={`grid size-10 place-items-center rounded-full border ${
              onAccent ? "border-accent-ink/20 text-accent-ink" : "border-line bg-elevated text-ink"
            }`}
          >
            <TechIcon id={id} className="size-[18px]" />
          </li>
        ))}
      </ul>
      <h3 className="mt-8 text-2xl font-semibold tracking-tight md:text-3xl">{item.title}</h3>
      <p className={`mt-3 max-w-[46ch] leading-relaxed ${onAccent ? "text-accent-ink" : "text-muted"}`}>{item.body}</p>
    </div>
  );
}

export function Services() {
  const { services } = profile;
  const [web, api, data] = services.items;

  return (
    <section id="services" className="mx-auto max-w-[1400px] px-4 py-24 md:px-6 md:py-32">
      <Reveal>
        <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.04em] md:text-7xl">{services.heading}</h2>
      </Reveal>
      <Reveal delay={0.06}>
        <p className="mt-5 max-w-[48ch] text-lg text-muted">{services.lead}</p>
      </Reveal>

      {/* Bento: one tall interactive cell beside two stacked cells. One column on phones. */}
      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        <Reveal className="md:col-span-2 lg:col-span-4 lg:row-span-2">
          <SpotlightCard className="flex h-full flex-col border border-line bg-surface p-7 md:p-9">
            <ServiceText item={web} />
            <ChipPlayground className="mt-9 min-h-60 flex-1" />
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-2">
          <SpotlightCard className="accent-fill h-full p-7 text-accent-ink md:p-8">
            <ServiceText item={api} tone="accent" />
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.16} className="lg:col-span-2">
          <SpotlightCard className="dot-grid flex h-full flex-col justify-between border border-line bg-surface p-7 md:p-8">
            <ServiceText item={data} />
            <DataBars className="mt-8" />
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
