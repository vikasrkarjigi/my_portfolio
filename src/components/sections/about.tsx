"use client";

import Image from "next/image";
import { education } from "@/content/profile";
import { Reveal, SectionHeading } from "@/components/ui";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading index="04" kicker="About" title="From Bengaluru to the Bay" aside="Chicago → San Francisco" />

      <div className="grid gap-10 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-4">
          <figure>
            <div className="group relative aspect-[4/5] w-full overflow-hidden border border-ink bg-surface-2">
              <Image
                src="/images/portrait.jpg"
                alt="Portrait of Vikas Ravikumar Karjigi"
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover grayscale contrast-[1.1] transition-[filter,transform] duration-700 group-hover:scale-[1.02] group-hover:grayscale-0"
              />
              <span className="absolute inset-0 bg-accent mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0" aria-hidden />
            </div>
            <figcaption className="mt-3 flex justify-between font-mono text-[11px] text-dim">
              <span>Fig. 4 · The author</span>
              <span>Hover for color</span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.08} className="md:col-span-8">
          <p className="text-2xl leading-snug font-semibold tracking-tight sm:text-3xl">
            I like the unglamorous part of AI: the eval set, the guardrail, the boring service that stays up.
          </p>
          <div className="mt-8 gap-8 text-[15px] leading-relaxed text-muted md:columns-2">
            <p>
              I studied electronics at RV College of Engineering in Bengaluru, then spent two years at Boeing writing backend
              services and search tools that engineers used every day. That&apos;s where I learned that software is only good if
              people trust it enough to stop double checking it.
            </p>
            <p className="mt-4">
              In 2024 I moved to Chicago for a Master&apos;s in Data Science at Illinois Tech and finished with a 4.0. Along the
              way I trained forecasting models on a GPU cluster, built a clinical assistant at Souloxy, and wrapped up a contract at
              OpenAI keeping robot sensor data clean. Today I build agents and self hosted LLM inference at PerkFlow.
            </p>
            <p className="mt-4">Away from the keyboard you&apos;ll find me over a chess board or with a guitar.</p>
          </div>

          <div className="mt-10">
            <p className="label border-b border-ink pb-2 !text-ink">Education</p>
            {education.map((e) => (
              <div key={e.degree} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6">
                <div>
                  <p className="font-semibold tracking-tight">{e.degree}</p>
                  <p className="text-sm text-muted">{e.school}</p>
                </div>
                <p className="font-mono text-xs text-dim sm:text-right">
                  {e.dates}
                  {e.note && <span className="ml-3 bg-accent px-1.5 py-0.5 text-accent-ink">{e.note}</span>}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
