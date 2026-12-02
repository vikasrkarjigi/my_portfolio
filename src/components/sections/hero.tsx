"use client";

import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { person, projects } from "@/content/profile";
import { caseId } from "@/components/sections/projects";
import type { CaseCard } from "@/components/visuals/portfolio-case";
import { openChat } from "@/lib/events";

// WebGL only runs in the browser; the scene loads after the page is interactive.
const PortfolioCase = dynamic(() => import("@/components/visuals/portfolio-case"), {
  ssr: false,
  loading: () => <div className="h-full w-full" />,
});

const rise = (d: number) => ({
  initial: { opacity: 0, y: 24, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.9, delay: d, ease: [0.22, 1, 0.36, 1] as const },
});

/* Minimal line icons (24px grid). */
const icons = {
  trophy: "M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4ZM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4",
  shield: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3ZM9 12l2 2 4-4",
  spark: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6",
  coins: "M4 7c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3ZM4 7v5c0 1.7 3.6 3 8 3s8-1.3 8-3V7M4 12v5c0 1.7 3.6 3 8 3s8-1.3 8-3v-5",
  target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 12h.01",
  code: "M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14",
  gauge: "M4 15a8 8 0 1 1 16 0M12 15l4-5M7 15h.01M17 15h.01",
  rocket: "M5 15c-1 1.5-1 4-1 4s2.5 0 4-1M9 15l-3-3c1.5-4 5-8 12-8 0 7-4 10.5-8 12l-1-1ZM14 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",
};

function Icon({ d, className = "" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={d} />
    </svg>
  );
}

const callouts = [
  { icon: icons.trophy, value: "1st", label: "Best Overall, Anthropic Claude Builders Hackathon", pos: "left-0 top-6", line: "left-full top-1/2 w-14 origin-left rotate-[18deg]" },
  { icon: icons.shield, value: "97%", label: "grounded answers from my Slack agent", pos: "left-0 bottom-16", line: "left-full top-1/2 w-14 origin-left -rotate-[22deg]" },
  { icon: icons.spark, value: "72%", label: "fewer hallucinations in a clinical assistant", pos: "right-0 top-6", line: "right-full top-1/2 w-14 origin-right -rotate-[18deg]" },
  { icon: icons.coins, value: "$60K", label: "saved a year by a framework five teams adopted", pos: "right-0 bottom-16", line: "right-full top-1/2 w-14 origin-right rotate-[22deg]" },
];

export function Hero() {
  const cards: CaseCard[] = useMemo(
    () => [
      ...projects.map((p, i) => ({
        id: p.name,
        kicker: p.tag ? "Winner · Case 01" : `Case 0${i + 1}`,
        title: p.name,
        value: p.results[0].value.replace("< ", "<"),
        label: p.results[0].label,
        target: caseId(p.name),
      })),
    ],
    [],
  );

  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* Soft stage light behind the case; nothing else in the background. */}
      <div className="pointer-events-none absolute top-0 right-0 -z-10 h-[820px] w-[900px] max-w-full bg-[radial-gradient(closest-side,var(--ember-soft),transparent)]" />

      <div className="mx-auto grid max-w-6xl items-center gap-4 px-4 sm:px-6 lg:grid-cols-2">
        <div className="relative z-10">
          <motion.p {...rise(0)} className="gild mb-7 inline-flex items-center gap-2.5 rounded-full bg-surface/60 px-3.5 py-1.5 text-xs text-muted">
            <span className="size-1.5 animate-pulse-dot rounded-full bg-mint" />
            {person.status}
          </motion.p>

          <motion.p {...rise(0.04)} className="mb-3 font-mono text-[11px] tracking-[0.22em] text-dim uppercase">
            {person.name} · AI Engineer
          </motion.p>

          <motion.h1 {...rise(0.08)} className="font-serif text-[3.1rem] leading-[0.98] tracking-tight text-ink sm:text-7xl lg:text-[4.4rem]">
            I build AI that has to work on a <em className="text-gold">Monday morning</em>, not just in the demo.
          </motion.h1>

          <motion.p {...rise(0.18)} className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            I ship agents, retrieval systems and self hosted models, and I build the evals and guardrails that make them safe to
            rely on. Today at <span className="text-ink">PerkFlow</span>; before that OpenAI, Souloxy, Illinois Tech and Boeing.
          </motion.p>

          <motion.div {...rise(0.26)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#work"
              className="btn-gold group flex min-h-12 items-center justify-center gap-2 rounded-full px-7 whitespace-nowrap text-sm font-semibold shadow-[0_10px_40px_-12px_var(--ember)] transition-transform active:scale-[0.98]"
            >
              See what I&apos;ve shipped
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <button onClick={() => openChat()} className="gild flex min-h-12 items-center justify-center gap-2 rounded-full px-6 whitespace-nowrap text-sm text-ink transition-colors hover:bg-ink/[0.04]">
              Ask my AI anything about me
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative -mx-4 h-[380px] sm:mx-0 sm:h-[480px] lg:h-[600px]"
        >
          <PortfolioCase cards={cards} />

          {/* Callouts with leader lines, desktop only so phones stay clean. */}
          <div className="pointer-events-none absolute inset-0 hidden xl:block">
            {callouts.map((c, i) => (
              <motion.div
                key={c.value}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.9 + i * 0.12 }}
                className={`absolute ${c.pos} w-[186px]`}
              >
                <span className={`absolute ${c.line} h-px bg-gradient-to-r from-transparent via-ember/60 to-transparent`} />
                <div className="gild rounded-2xl bg-surface/75 p-3 backdrop-blur-md">
                  <div className="flex items-center gap-2.5">
                    <span className="btn-gold grid size-8 shrink-0 place-items-center rounded-lg">
                      <Icon d={c.icon} className="size-4" />
                    </span>
                    <span className="text-gold font-serif text-3xl leading-none">{c.value}</span>
                  </div>
                  <p className="mt-2 text-[11.5px] leading-snug text-muted">{c.label}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="pointer-events-none absolute right-0 bottom-1 left-0 text-center font-mono text-[10.5px] tracking-[0.14em] text-dim uppercase">
            <span className="hidden sm:inline">Hover a card to lift it · click to open the project</span>
            <span className="sm:hidden">Tap a card to open the project</span>
          </p>
        </motion.div>
      </div>

      <Pipeline />
    </section>
  );
}

const steps = [
  { icon: icons.target, title: "Scope", text: "Start from the real workflow and the metric that matters." },
  { icon: icons.code, title: "Build", text: "Agents, retrieval and services, kept boring on purpose." },
  { icon: icons.gauge, title: "Evaluate", text: "An eval set before anyone trusts the output." },
  { icon: icons.shield, title: "Guard", text: "Guardrails in code, so the model cannot talk past them." },
  { icon: icons.rocket, title: "Ship", text: "Into production, measured, and handed over cleanly." },
];

/* "How I work" as a model pipeline: a signal pulse runs through the five stages. */
function Pipeline() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setActive((a) => (a + 1) % steps.length), 1600);
    return () => clearInterval(id);
  }, [inView, reduce]);

  return (
    <div ref={ref} className="mx-auto mt-16 max-w-6xl px-4 sm:mt-20 sm:px-6">
      <div className="mb-6 flex items-end justify-between gap-4">
        <p className="font-mono text-xs tracking-[0.2em] text-dim uppercase">How I work · the pipeline</p>
        <p className="hidden font-mono text-[11px] text-dim sm:block">
          <Count to={3} suffix="+" /> years · <Count to={5} /> teams · <Count to={4} /> case studies
        </p>
      </div>

      <ol className="gild relative grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-line sm:grid-cols-5">
        {/* signal rail */}
        <span className="pointer-events-none absolute top-[45px] right-[calc(20%-46px)] left-[46px] z-[5] hidden h-px bg-gradient-to-r from-transparent via-line-strong to-transparent sm:block" />
        <motion.span
          className="pointer-events-none absolute top-[42px] z-20 hidden size-[7px] rounded-full bg-ember shadow-[0_0_14px_3px_var(--ember)] sm:block"
          animate={{ left: `calc(${active * 20}% + 43px)` }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        {steps.map((s, i) => {
          const on = i === active;
          return (
            <li key={s.title} className="relative bg-surface p-5 transition-colors duration-500 sm:p-6" onMouseEnter={() => setActive(i)}>
              <div className="flex items-center gap-3 sm:flex-col sm:items-start">
                <span
                  className={`relative z-10 grid size-11 place-items-center rounded-xl border transition-all duration-500 ${
                    on ? "btn-gold border-transparent shadow-[0_8px_30px_-8px_var(--ember)]" : "border-line-strong bg-surface-2 text-muted"
                  }`}
                >
                  <Icon d={s.icon} className="size-5" />
                </span>
                <span className="font-mono text-[11px] text-dim sm:mt-4">0{i + 1}</span>
              </div>
              <p className={`mt-3 text-lg font-semibold tracking-tight transition-colors ${on ? "text-ink" : "text-ink/80"}`}>{s.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (reduce) {
      setV(to);
      return;
    }
    if (!inView) return;
    const c = animate(0, to, { duration: 1.2, onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return (
    <span ref={ref} className="text-ink tabular-nums">
      {v}
      {suffix}
    </span>
  );
}
