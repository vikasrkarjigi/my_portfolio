"use client";

import { awards } from "@/content/profile";
import { Reveal, SectionHeading } from "@/components/ui";

export function Awards() {
  return (
    <section id="awards" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading index="03" kicker="Honors" title="A few things I'm quietly proud of" aside={`${awards.length} entries`} />
      <Reveal>
        <div className="hidden grid-cols-[120px_1fr_1fr] gap-6 border-b border-ink pb-2 md:grid">
          <span className="label !text-ink">Mark</span>
          <span className="label !text-ink">Honor</span>
          <span className="label !text-ink">Where</span>
        </div>
        <ol>
          {awards.map((a, i) => (
            <li
              key={a.title}
              className="group grid gap-2 border-b border-line py-6 transition-colors hover:bg-accent hover:text-accent-ink md:grid-cols-[120px_1fr_1fr] md:items-center md:gap-6 md:px-2"
            >
              <span className={`display ${i === 0 ? "text-7xl sm:text-8xl" : "text-5xl sm:text-6xl"} text-accent-text group-hover:text-accent-ink`}>
                {a.mark}
              </span>
              <span className={`font-semibold tracking-tight ${i === 0 ? "text-2xl sm:text-3xl" : "text-xl"}`}>{a.title}</span>
              <span className="text-sm leading-relaxed text-muted group-hover:text-accent-ink/75">{a.where}</span>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
