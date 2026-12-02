"use client";

import { useState } from "react";
import { person } from "@/content/profile";
import { Reveal } from "@/components/ui";
import { openChat } from "@/lib/events";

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
      <div className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-[620px] w-[900px] max-w-full -translate-x-1/2 bg-[radial-gradient(closest-side,var(--ember-soft),transparent)]" />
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
              className="btn-gold flex min-h-12 items-center justify-center rounded-full px-7 text-sm font-semibold transition-transform active:scale-[0.98]"
            >
              Email me
            </a>
            <button
              onClick={copy}
              className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-line-strong px-6 font-mono text-xs text-ink transition-colors hover:bg-ink/[0.04]"
              aria-live="polite"
            >
              {copied ? "Copied ✓" : person.email}
            </button>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-muted">
            <a href={person.linkedin} target="_blank" rel="noreferrer" className="min-h-11 py-3 hover:text-ink">LinkedIn ↗</a>
            <a href={person.github} target="_blank" rel="noreferrer" className="min-h-11 py-3 hover:text-ink">GitHub ↗</a>
            <button onClick={() => openChat()} className="min-h-11 py-3 hover:text-ink">Ask my AI ↗</button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
