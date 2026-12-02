"use client";

import { toolbox } from "@/content/profile";
import { Reveal, SectionHeading } from "@/components/ui";

const titles: Record<string, string> = {
  languages: "Languages",
  agents: "Agents and retrieval",
  models: "Models and inference",
  ml: "Machine learning",
  backend: "Backend and data",
  infra: "Infra and MLOps",
};

export function Toolbox() {
  const rows = [...toolbox.map((t) => ({ key: t.key, title: titles[t.key] ?? t.key, items: t.items })), { key: "off", title: "Off the clock", items: ["chess", "guitar"] }];
  const total = rows.reduce((n, r) => n + r.items.length, 0);

  return (
    <section id="toolbox" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading index="05" kicker="Toolbox" title="Bill of materials" aside={`${total} parts`}>
        The short list. If it&apos;s on here, I&apos;ve used it in something that shipped.
      </SectionHeading>
      <Reveal>
        <div className="hidden grid-cols-[70px_220px_1fr_50px] gap-6 border-b border-ink pb-2 md:grid">
          <span className="label !text-ink">Ref</span>
          <span className="label !text-ink">Assembly</span>
          <span className="label !text-ink">Components</span>
          <span className="label text-right !text-ink">Qty</span>
        </div>
        {rows.map((r, i) => (
          <div key={r.key} className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 border-b border-line py-4 md:grid-cols-[70px_220px_1fr_50px] md:items-baseline">
            <span className="font-mono text-xs text-dim">B-{String(i + 1).padStart(2, "0")}</span>
            <span className="text-right font-mono text-xs text-dim md:order-last">{String(r.items.length).padStart(2, "0")}</span>
            <span className="col-span-2 font-semibold tracking-tight md:col-span-1">{r.title}</span>
            <span className="col-span-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[13px] text-muted md:col-span-1">
              {r.items.map((x) => (
                <span key={x} className="transition-colors hover:text-accent-text">
                  {x}
                </span>
              ))}
            </span>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
