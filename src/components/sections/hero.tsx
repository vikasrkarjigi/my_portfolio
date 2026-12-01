"use client";

import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { jobs, person, stats } from "@/content/profile";
import { AgentTrace } from "@/components/visuals/agent-trace";
import { openChat } from "@/lib/events";

const rise = (d: number) => ({
  initial: { opacity: 0, y: 28, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.9, delay: d, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-36">
      <div className="grid-bg pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[900px] max-w-[160vw] -translate-x-1/2 rounded-full bg-ember/15 blur-[120px]" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <motion.p
            {...rise(0)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1.5 text-xs text-muted backdrop-blur"
          >
            <span className="size-1.5 animate-pulse-dot rounded-full bg-mint" />
            {person.status}
          </motion.p>

          <motion.h1
            {...rise(0.08)}
            className="font-serif text-[3.1rem] leading-[0.95] tracking-tight text-ink sm:text-7xl lg:text-[5.4rem]"
          >
            I build AI that has to work on a <em className="text-ember">Monday morning</em>, not just in the demo.
          </motion.h1>

          <motion.p {...rise(0.18)} className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Hi, I&apos;m <span className="text-ink">{person.name}</span>. I&apos;m an AI Engineer who ships agents, retrieval
            systems and self hosted models, and I build the evals and guardrails that make them safe to rely on.
          </motion.p>

          <motion.div {...rise(0.26)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#work"
              className="group flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-bg transition-transform active:scale-[0.98]"
            >
              See what I&apos;ve shipped
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <button
              onClick={() => openChat()}
              className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-line-strong px-6 text-sm text-ink transition-colors hover:bg-ink/[0.04]"
            >
              <span className="size-1.5 rounded-full bg-ember" />
              Ask my AI anything about me
            </button>
          </motion.div>
        </div>

        <motion.div {...rise(0.32)}>
          <AgentTrace />
          <p className="mt-3 text-center font-mono text-[11px] text-dim">
            A replay of systems I built. Tap a tab to switch.
          </p>
        </motion.div>
      </div>

      <Stats />
      <Marquee />
    </section>
  );
}

function CountUp({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) {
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
    const c = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {v}
      {suffix}
    </span>
  );
}

function Stats() {
  return (
    <div className="mx-auto mt-20 max-w-6xl px-4 sm:mt-28 sm:px-6">
      <dl className="grid grid-cols-2 overflow-hidden rounded-3xl border border-line lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`bg-surface/60 p-5 sm:p-7 ${i % 2 === 0 ? "border-r border-line" : ""} ${
              i < 2 ? "border-b border-line lg:border-b-0" : ""
            } ${i === 1 ? "lg:border-r" : ""}`}
          >
            <dt className="sr-only">{s.label}</dt>
            <dd className="font-serif text-5xl leading-none text-ink sm:text-6xl">
              <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} />
            </dd>
            <p className="mt-3 text-[13px] leading-snug text-muted sm:text-sm">{s.label}</p>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Marquee() {
  const names = [...jobs.map((j) => j.company), "Anthropic Claude Builders Hackathon · 1st", "HackWithChicago · 2nd"];
  const row = [...names, ...names];
  return (
    <div className="relative mt-14 overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap pr-12">
        {row.map((n, i) => (
          <span key={i} className="flex items-center gap-12 font-serif text-2xl text-dim italic sm:text-3xl">
            {n}
            <span className="text-ember not-italic">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
