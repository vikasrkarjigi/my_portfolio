"use client";

import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { awards, education, jobs, person, stats } from "@/content/profile";
import { KineticName } from "@/components/visuals/kinetic-name";
import { openChat } from "@/lib/events";

const rise = (d: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: d, ease: [0.2, 0.8, 0.2, 1] as const },
});

export function Hero() {
  const now = jobs.find((j) => j.current)!;
  const before = jobs.filter((j) => !j.current).map((j) => (j.company === "Illinois Institute of Technology" ? "Illinois Tech" : j.company.replace("The ", "")));
  const spec: [string, React.ReactNode][] = [
    ["Now", <><span className="text-ink">{now.title}</span>, {now.company}</>],
    ["Before", before.join(" · ")],
    ["Focus", "Agents, RAG, LLM inference, evals and guardrails"],
    ["Education", `M.A.S. Data Science, Illinois Tech · ${education[0].note.replace(" / 4.0", "")}`],
    ["Honors", awards[0].title + ", Anthropic Claude Builders Hackathon 2026"],
  ];

  return (
    <section id="top" className="relative pt-20 sm:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div {...rise(0)} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line pb-3">
          <p className="label">Field report № 2026.12</p>
          <p className="label hidden md:block">AI Engineer</p>
          <p className="label hidden md:block">San Francisco, CA</p>
          <p className="label flex items-center gap-2 !text-ink">
            <span className="size-2 animate-blink bg-accent" aria-hidden />
            {person.status}
          </p>
        </motion.div>

        <motion.div {...rise(0.05)} className="mt-5 sm:mt-6">
          <KineticName first="Vikas" middle="Ravikumar" last="Karjigi" />
        </motion.div>

        <div className="mt-8 grid gap-10 border-t border-ink pt-6 md:mt-10 md:grid-cols-12 md:gap-8">
          <motion.div {...rise(0.15)} className="md:col-span-7">
            <p className="text-[1.9rem] leading-[1.08] font-semibold tracking-[-0.03em] sm:text-5xl">
              I build AI that has to work on a <span className="mark">Monday morning</span>, not just in the demo.
            </p>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
              AI Engineer shipping agents, retrieval systems and self hosted models, with the evals and guardrails that make
              them safe to rely on. Three years across Boeing, Illinois Tech, Souloxy, OpenAI and PerkFlow.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#work"
                className="group flex min-h-12 items-center justify-between gap-6 bg-ink px-5 font-mono text-xs tracking-[0.08em] text-bg uppercase transition-colors hover:bg-accent hover:text-accent-ink"
              >
                Read the work log
                <span className="transition-transform group-hover:translate-y-0.5">↓</span>
              </a>
              <button
                onClick={() => openChat()}
                className="group flex min-h-12 items-center justify-between gap-6 border border-ink px-5 font-mono text-xs tracking-[0.08em] uppercase transition-colors hover:bg-ink hover:text-bg"
              >
                Ask the report anything
                <span className="transition-transform group-hover:translate-x-0.5">↗</span>
              </button>
            </div>
          </motion.div>

          <motion.dl {...rise(0.25)} className="self-start md:col-span-5" aria-label="Spec sheet">
            <p className="label mb-2">Spec sheet</p>
            {spec.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[88px_1fr] gap-4 border-t border-line py-3 text-sm">
                <dt className="label pt-0.5">{k}</dt>
                <dd className="text-muted">{v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <KeyFigures />
      </div>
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
    const c = animate(0, to, { duration: 1.4, ease: [0.2, 0.8, 0.2, 1], onUpdate: (x) => setV(Math.round(x)) });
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

function KeyFigures() {
  return (
    <div className="mt-16 sm:mt-24">
      <p className="label border-t border-ink pt-3 !text-ink">Key figures</p>
      <dl className="mt-4 grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`group border-line py-5 pr-4 ${i % 2 === 1 ? "border-l pl-4" : ""} ${i >= 2 ? "border-t lg:border-t-0" : ""} ${
              i === 2 ? "lg:border-l lg:pl-4" : ""
            }`}
          >
            <dt className="sr-only">{s.label}</dt>
            <dd className="display text-7xl transition-colors group-hover:text-accent-text sm:text-8xl">
              <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} />
            </dd>
            <p className="mt-3 max-w-[16rem] text-[13px] leading-snug text-muted">{s.label}</p>
          </div>
        ))}
      </dl>
    </div>
  );
}
