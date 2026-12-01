"use client";

import { awards } from "@/content/profile";
import { Reveal, SectionHeading, SpotlightCard } from "@/components/ui";

export function Awards() {
  return (
    <section id="awards" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading index="03" kicker="Trophy shelf" title={<>A few things I&apos;m <em className="text-ember">quietly proud of</em></>} />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {awards.map((a, i) => (
          <Reveal key={a.title} delay={i * 0.05} className={i === 0 ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""}>
            <SpotlightCard as="li" className={`flex h-full flex-col p-6 sm:p-7 ${i === 0 ? "bg-gradient-to-br from-ember/15 to-transparent" : ""}`}>
              <span className={`font-serif leading-none text-ember ${i === 0 ? "text-8xl sm:text-9xl" : "text-5xl"}`}>{a.mark}</span>
              <div className="mt-auto pt-8">
                <p className={`font-medium tracking-tight text-ink ${i === 0 ? "text-2xl" : "text-lg"}`}>{a.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{a.where}</p>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
