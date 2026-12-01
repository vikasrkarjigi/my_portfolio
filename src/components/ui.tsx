"use client";

import { MotionConfig, motion } from "framer-motion";
import { createContext, useCallback, useContext, useRef, useState } from "react";
import type { RoleId } from "@/content/profile";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SpotlightCard({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Tag
      ref={ref as never}
      onPointerMove={onMove}
      className={`spotlight rounded-3xl border border-line bg-surface/80 backdrop-blur-sm transition-colors hover:border-line-strong ${className}`}
    >
      {children}
    </Tag>
  );
}

export function SectionHeading({
  index,
  kicker,
  title,
  children,
}: {
  index: string;
  kicker: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-dim">
        <span className="text-ember">{index}</span>
        <span className="h-px w-8 bg-line-strong" />
        {kicker}
      </p>
      <h2 className="max-w-3xl font-serif text-[2.6rem] leading-[1.02] tracking-tight text-ink sm:text-6xl">
        {title}
      </h2>
      {children && <div className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{children}</div>}
    </Reveal>
  );
}

export function Chip({ children, active = false }: { children: React.ReactNode; active?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[11px] leading-none transition-colors ${
        active ? "border-ember/40 bg-ember-soft text-ember" : "border-line text-muted"
      }`}
    >
      {children}
    </span>
  );
}

/* Hiring lens: shared between the experience section, nav, palette and chat. */
type LensCtx = { lens: RoleId | null; setLens: (r: RoleId | null) => void };
const Lens = createContext<LensCtx>({ lens: null, setLens: () => {} });

export function LensProvider({ children }: { children: React.ReactNode }) {
  const [lens, setLensState] = useState<RoleId | null>(null);
  const setLens = useCallback((r: RoleId | null) => setLensState(r), []);
  return (
    <MotionConfig reducedMotion="user">
      <Lens.Provider value={{ lens, setLens }}>{children}</Lens.Provider>
    </MotionConfig>
  );
}

export const useLens = () => useContext(Lens);

/* Opens the chat or palette from anywhere without prop drilling. */
export const openChat = (question?: string) =>
  window.dispatchEvent(new CustomEvent("open-chat", { detail: question }));
export const openPalette = () => window.dispatchEvent(new Event("open-palette"));
