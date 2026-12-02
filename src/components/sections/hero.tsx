"use client";

import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { person, stats } from "@/content/profile";
import dynamic from "next/dynamic";
import { openChat } from "@/lib/events";

// WebGL only runs in the browser; the scene loads after the page is interactive.
const Constellation = dynamic(() => import("@/components/visuals/constellation"), {
  ssr: false,
  loading: () => <div className="h-full w-full" />,
});

const rise = (d: number) => ({
  initial: { opacity: 0, y: 28, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.9, delay: d, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* A soft stage light behind the 3D scene; no grid, no blobs. */}
      <div className="pointer-events-none absolute top-0 right-0 -z-10 h-[760px] w-[760px] max-w-full bg-[radial-gradient(closest-side,var(--ember-soft),transparent)] opacity-80" />

      <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4">
        <div>
          <motion.p
            {...rise(0)}
            className="gild mb-7 inline-flex items-center gap-2.5 rounded-full bg-surface/60 px-3.5 py-1.5 text-xs text-muted"
          >
            <span className="size-1.5 animate-pulse-dot rounded-full bg-mint" />
            {person.status}
          </motion.p>

          <motion.p {...rise(0.04)} className="mb-3 font-mono text-[11px] tracking-[0.22em] text-dim uppercase">
            {person.name} · AI Engineer
          </motion.p>

          <motion.h1
            {...rise(0.08)}
            className="font-serif text-[3.2rem] leading-[0.98] tracking-tight text-ink sm:text-7xl lg:text-[5.2rem]"
          >
            I build AI that has to work on a <em className="text-ember">Monday morning</em>, not just in the demo.
          </motion.h1>

          <motion.p {...rise(0.18)} className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            I ship agents, retrieval systems and self hosted models, and I build the evals and guardrails that make them safe
            to rely on. Today at <span className="text-ink">PerkFlow</span>; before that OpenAI, Souloxy, Illinois Tech and
            Boeing.
          </motion.p>

          <motion.div {...rise(0.26)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#work"
              className="btn-gold group flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold shadow-[0_10px_40px_-12px_var(--ember)] transition-transform active:scale-[0.98]"
            >
              See what I&apos;ve shipped
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <button
              onClick={() => openChat()}
              className="gild flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm text-ink transition-colors hover:bg-ink/[0.04]"
            >
              Ask my AI anything about me
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative -mx-4 h-[360px] sm:mx-0 sm:h-[460px] lg:h-[560px]"
        >
          <Constellation />
          <p className="pointer-events-none absolute right-0 bottom-2 left-0 text-center font-mono text-[10.5px] tracking-[0.12em] text-dim uppercase">
            Five practices, one production core · hover an orb
          </p>
        </motion.div>
      </div>

      <Stats />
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
      <dl className="gild grid grid-cols-2 overflow-hidden rounded-3xl lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`bg-surface/60 p-5 sm:p-7 ${i % 2 === 0 ? "border-r border-line" : ""} ${
              i < 2 ? "border-b border-line lg:border-b-0" : ""
            } ${i === 1 ? "lg:border-r" : ""}`}
          >
            <dt className="sr-only">{s.label}</dt>
            <dd className="text-gold font-serif text-5xl leading-none sm:text-6xl">
              <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} />
            </dd>
            <p className="mt-3 text-[13px] leading-snug text-muted sm:text-sm">{s.label}</p>
          </div>
        ))}
      </dl>
    </div>
  );
}
