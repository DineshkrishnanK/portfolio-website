"use client";

import {
  BellRinging,
  Brain,
  Browsers,
  ChartBar,
  Code,
  Database,
  MicrosoftExcelLogo,
  PlugsConnected,
  ShieldCheck,
  TestTube,
  type Icon,
} from "@phosphor-icons/react";

import { tech, type Glyph, type TechKey } from "@/content/profile";

const glyphs: Record<Glyph, Icon> = {
  api: PlugsConnected,
  push: BellRinging,
  shield: ShieldCheck,
  brain: Brain,
  chart: ChartBar,
  sheet: MicrosoftExcelLogo,
  editor: Code,
  e2e: Browsers,
  unit: TestTube,
  sql: Database,
};

type Props = { id: TechKey; className?: string; /** false when a visible name sits next to the icon */ label?: boolean };

/** Brand mark from simple-icons, or a Phosphor glyph for tools with no published mark. Always monochrome. */
export function TechIcon({ id, className, label = true }: Props) {
  const t = tech[id];
  const a11y = label ? ({ role: "img", "aria-label": t.name } as const) : ({ "aria-hidden": true } as const);

  if ("icon" in t) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...a11y}>
        <path d={t.icon.path} />
      </svg>
    );
  }

  const Glyph = glyphs[t.glyph];
  return <Glyph className={className} {...a11y} />;
}
