"use client";

import Image from "next/image";
import { useState } from "react";
import { awards, education, person, toolbox } from "@/content/profile";
import { Reveal, SectionHeading, SpotlightCard, openChat } from "./ui";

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

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading index="04" kicker="About" title={<>From Bengaluru to the <em className="text-ember">Bay</em></>} />
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <div className="relative mx-auto aspect-square w-full max-w-[340px]">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-ember/40 via-transparent to-sky/30 blur-2xl" />
            <div className="relative h-full w-full overflow-hidden rounded-full border border-line-strong">
              <Image src="/vikas.jpg" alt="Portrait of Vikas Ravikumar Karjigi" fill sizes="340px" className="object-cover" priority={false} />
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
              way I trained forecasting models on a GPU cluster, built a clinical assistant at Souloxy, and started building
              agents at PerkFlow. Today I also work on robot sensor data as a contractor at OpenAI.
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

export function Toolbox() {
  return (
    <section id="toolbox" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading index="05" kicker="Toolbox" title={<>What I reach for</>}>
        The short list. If it&apos;s on here, I&apos;ve used it in something that shipped.
      </SectionHeading>
      <Reveal>
        <div className="overflow-hidden rounded-3xl border border-line bg-surface/80">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="size-2.5 rounded-full bg-rose/70" />
            <span className="size-2.5 rounded-full bg-amber-300/70" />
            <span className="size-2.5 rounded-full bg-mint/70" />
            <span className="ml-3 font-mono text-xs text-dim">vikas.py</span>
          </div>
          <pre className="no-scrollbar overflow-x-auto p-5 font-mono text-[12.5px] leading-7 sm:p-7 sm:text-sm">
            <code>
              <span className="text-dim">1  </span>
              <span className="text-ink">vikas</span> <span className="text-ember">=</span> <span className="text-muted">{"{"}</span>
              {"\n"}
              {toolbox.map((t, i) => (
                <span key={t.key}>
                  <span className="text-dim">{String(i + 2).padEnd(3)}</span>
                  {"    "}
                  <span className="text-mint">&quot;{t.key}&quot;</span>
                  <span className="text-muted">: [</span>
                  {t.items.map((x, k) => (
                    <span key={x}>
                      <span className="text-sky">&quot;{x}&quot;</span>
                      {k < t.items.length - 1 && <span className="text-muted">, </span>}
                    </span>
                  ))}
                  <span className="text-muted">],</span>
                  {"\n"}
                </span>
              ))}
              <span className="text-dim">{String(toolbox.length + 2).padEnd(3)}</span>
              {"    "}
              <span className="text-mint">&quot;off_the_clock&quot;</span>
              <span className="text-muted">: [</span>
              <span className="text-sky">&quot;chess&quot;</span>
              <span className="text-muted">, </span>
              <span className="text-sky">&quot;guitar&quot;</span>
              <span className="text-muted">],</span>
              {"\n"}
              <span className="text-dim">{String(toolbox.length + 3).padEnd(3)}</span>
              <span className="text-muted">{"}"}</span>
            </code>
          </pre>
        </div>
      </Reveal>
    </section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden px-4 py-28 sm:px-6 sm:py-40">
      <div className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-[420px] w-[900px] max-w-[160vw] -translate-x-1/2 rounded-full bg-ember/15 blur-[120px]" />
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-dim">
            <span className="text-ember">06</span> · Contact
          </p>
          <h2 className="mt-6 font-serif text-5xl leading-[0.95] tracking-tight text-ink sm:text-7xl lg:text-8xl">
            Let&apos;s build something that works on <em className="text-ember">Monday</em>.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-muted sm:text-lg">
            I&apos;m open to AI Engineer, Data Scientist, Forward Deployed, Solutions and Software Engineer roles, and happy to
            relocate. Email is the fastest way to reach me.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-10 flex max-w-xl flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href={`mailto:${person.email}`}
              className="flex min-h-12 items-center justify-center rounded-full bg-ink px-6 text-sm font-medium text-bg transition-transform active:scale-[0.98]"
            >
              Email me
            </a>
            <button
              onClick={copy}
              className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-line-strong px-6 font-mono text-xs text-ink transition-colors hover:bg-white/[0.04]"
              aria-live="polite"
            >
              {copied ? "Copied ✓" : person.email}
            </button>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-muted">
            <a href={person.linkedin} target="_blank" rel="noreferrer" className="min-h-11 py-3 hover:text-ink">LinkedIn ↗</a>
            <a href={person.github} target="_blank" rel="noreferrer" className="min-h-11 py-3 hover:text-ink">GitHub ↗</a>
            <a href={person.resume} target="_blank" className="min-h-11 py-3 hover:text-ink">Resume (PDF) ↗</a>
            <button onClick={() => openChat()} className="min-h-11 py-3 hover:text-ink">Ask my AI ↗</button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="pb-safe border-t border-line px-4 pt-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 pb-4 font-mono text-[11px] text-dim sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {person.name}</p>
        <p>Designed and built by me · Chicago → San Francisco</p>
      </div>
    </footer>
  );
}
