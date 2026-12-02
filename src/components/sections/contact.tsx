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
  const [user, domain] = person.email.split("@");

  return (
    <section id="contact" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
      <Reveal>
        <div className="flex items-center justify-between border-t border-ink pt-3">
          <p className="label !text-ink">
            <span className="text-accent-text">06</span> / Contact
          </p>
          <p className="label hidden sm:block">Email · LinkedIn · GitHub</p>
        </div>
        <h2 className="mt-8 max-w-4xl text-[2.4rem] leading-[0.95] font-semibold tracking-[-0.035em] sm:text-6xl">
          Hiring for AI, data, forward deployed, solutions or software engineering? <span className="mark">Let&apos;s talk.</span>
        </h2>
        <p className="mt-5 max-w-xl text-muted">Open to new roles and happy to relocate. Email is the fastest way to reach me.</p>
      </Reveal>

      <Reveal delay={0.08}>
        <button
          onClick={copy}
          aria-label={`Copy email address ${person.email}`}
          className="group mt-12 block w-full border-y border-ink py-6 text-left transition-colors hover:bg-ink hover:text-bg"
        >
          <span className="label block group-hover:!text-bg/60">{copied ? "Copied to clipboard ✓" : "Click to copy"}</span>
          <span
            className="mt-2 block font-extrabold tracking-[-0.02em] break-all"
            style={{ fontVariationSettings: '"wdth" 62', fontSize: "clamp(2.2rem, 8.4vw, 7.5rem)", lineHeight: 0.9 }}
          >
            {user}
            <span className="text-accent-text group-hover:text-accent">@</span>
            {domain}
          </span>
        </button>
        <div className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-4">
          {[
            { label: "Email", href: `mailto:${person.email}` },
            { label: "LinkedIn", href: person.linkedin },
            { label: "GitHub", href: person.github },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="flex min-h-14 items-center justify-between bg-bg px-4 font-mono text-xs tracking-[0.08em] uppercase transition-colors hover:bg-accent hover:text-accent-ink"
            >
              {l.label} <span>↗</span>
            </a>
          ))}
          <button
            onClick={() => openChat()}
            className="flex min-h-14 items-center justify-between bg-bg px-4 font-mono text-xs tracking-[0.08em] uppercase transition-colors hover:bg-accent hover:text-accent-ink"
          >
            Ask the report <span>↗</span>
          </button>
        </div>
      </Reveal>
    </section>
  );
}
