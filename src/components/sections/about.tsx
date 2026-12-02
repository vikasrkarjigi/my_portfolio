"use client";

import Image from "next/image";
import { education } from "@/content/profile";
import { Reveal, SectionHeading } from "@/components/ui";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading index="04" kicker="About" title={<>From Bengaluru to the <em className="text-ember">Bay</em></>} />
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <div className="relative mx-auto aspect-square w-full max-w-[340px]">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-ember/40 via-transparent to-sky/30 blur-2xl" />
            <div className="relative h-full w-full overflow-hidden rounded-full border border-line-strong">
              <Image src="/images/portrait.jpg" alt="Portrait of Vikas Ravikumar Karjigi" fill sizes="340px" className="object-cover" />
            </div>
            <span className="absolute right-2 bottom-6 rounded-full border border-line bg-bg/80 px-3 py-1.5 font-mono text-[11px] text-muted backdrop-blur sm:right-0">
              ♟ chess · 🎸 guitar
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="space-y-5 text-[17px] leading-relaxed text-ink/85">
            <p>
              I studied electronics at RV College of Engineering in Bengaluru, then spent two years at Boeing writing backend
              services and search tools that engineers used every day. That&apos;s where I learned that software is only good
              if people trust it enough to stop double checking it.
            </p>
            <p>
              In 2024 I moved to Chicago for a Master&apos;s in Data Science at Illinois Tech and finished with a 4.0. Along the
              way I trained forecasting models on a GPU cluster, built a clinical assistant at Souloxy, and wrapped up a contract at
              OpenAI keeping robot sensor data clean. Today I build agents and self hosted LLM inference at PerkFlow.
            </p>
            <p className="text-muted">
              The thread through all of it: I like the unglamorous part of AI. The eval set, the guardrail, the boring service that
              stays up. Away from the keyboard you&apos;ll find me over a chess board or with a guitar.
            </p>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {education.map((e) => (
              <div key={e.degree} className="rounded-2xl border border-line bg-surface/60 p-5">
                <p className="font-mono text-[11px] text-dim">{e.dates}</p>
                <p className="mt-2 font-medium leading-snug text-ink">{e.degree}</p>
                <p className="mt-1 text-sm text-muted">{e.school}</p>
                {e.note && <p className="mt-3 inline-block rounded-full bg-ember-soft px-2.5 py-1 font-mono text-[11px] text-ember">{e.note}</p>}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
