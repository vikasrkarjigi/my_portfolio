"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Line = { kind: "user" | "tool" | "ok" | "warn" | "block" | "note"; text: string; meta?: string };

// Each scenario mirrors something I actually built, so the demo is honest.
const scenarios: { id: string; label: string; where: string; lines: Line[] }[] = [
  {
    id: "slack",
    label: "slack-agent",
    where: "PerkFlow",
    lines: [
      { kind: "user", text: "How many PTO days do new hires get?" },
      { kind: "tool", text: "search_company_data", meta: "tenant=acme · 4 hits" },
      { kind: "tool", text: "check_grounding", meta: "score 0.94" },
      { kind: "ok", text: "Answer sent with 2 sources", meta: "grounded" },
      { kind: "note", text: "403 query eval · 97% grounded" },
    ],
  },
  {
    id: "clinical",
    label: "clinical-rag",
    where: "Souloxy",
    lines: [
      { kind: "user", text: "What does the guideline say for patients over 65?" },
      { kind: "tool", text: "retrieve", meta: "pinecone · filter=guideline · 6 chunks" },
      { kind: "warn", text: "guardrail.verify", meta: "REFINE · 1 unsupported claim" },
      { kind: "tool", text: "guardrail.verify", meta: "OK" },
      { kind: "ok", text: "Answer sent with 3 citations", meta: "verified" },
      { kind: "note", text: "500 query eval · 72% fewer hallucinations" },
    ],
  },
  {
    id: "opslens",
    label: "opslens-gateway",
    where: "Hackathon winner",
    lines: [
      { kind: "user", text: "Pump P-101 tripped. Restart it?" },
      { kind: "tool", text: "agents.debate", meta: "5 agents · 2 rounds" },
      { kind: "tool", text: "restart_asset", meta: "requested by ops agent" },
      { kind: "block", text: "safety_gateway", meta: "BLOCKED · needs human sign off" },
      { kind: "ok", text: "CAPA drafted for approval", meta: "audited" },
      { kind: "note", text: "every call audited · 0 false positives" },
    ],
  },
];

const glyph: Record<Line["kind"], { sym: string; cls: string }> = {
  user: { sym: "›", cls: "text-ink" },
  tool: { sym: "→", cls: "text-sky" },
  ok: { sym: "✓", cls: "text-accent-text" },
  warn: { sym: "↻", cls: "text-sky" },
  block: { sym: "■", cls: "text-signal" },
  note: { sym: "#", cls: "text-dim" },
};

export function AgentTrace() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20%" });
  const [s, setS] = useState(0);
  const [shown, setShown] = useState(0);
  // The server can't know the motion preference, so the cursor is decided after mount.
  const [cursor, setCursor] = useState(true);
  const sc = scenarios[s];

  useEffect(() => {
    setCursor(!reduce);
    if (reduce) setShown(99);
  }, [reduce, s]);

  useEffect(() => {
    if (reduce || !inView) return;
    if (shown < sc.lines.length) {
      const t = setTimeout(() => setShown((n) => n + 1), shown === 0 ? 500 : 750);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setS((i) => (i + 1) % scenarios.length);
      setShown(0);
    }, 3200);
    return () => clearTimeout(t);
  }, [shown, sc.lines.length, reduce, inView]);

  const pick = (i: number) => {
    setS(i);
    setShown(reduce ? 99 : 0);
  };

  return (
    <div
      ref={ref}
      className="relative w-full overflow-hidden border border-ink bg-surface"
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="truncate font-mono text-[11px] tracking-[0.08em] text-dim uppercase">Run log · {sc.where}</span>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-accent-text uppercase">
          <span className="size-2 animate-blink bg-accent" /> replay
        </span>
      </div>

      <div className="no-scrollbar flex overflow-x-auto border-b border-line" role="tablist">
        {scenarios.map((x, i) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={i === s}
            onClick={() => pick(i)}
            className={`min-h-11 shrink-0 border-r border-line px-4 font-mono text-[11px] transition-colors ${
              i === s ? "bg-ink text-bg" : "text-dim hover:text-ink"
            }`}
          >
            {x.label}
          </button>
        ))}
      </div>

      <div className="h-[268px] px-4 py-4 font-mono text-[12.5px] leading-relaxed sm:h-[280px] sm:px-5 sm:text-[13px]" aria-live="polite">
        <AnimatePresence mode="popLayout">
          {sc.lines.slice(0, shown).map((l, i) => (
            <motion.div
              key={`${sc.id}-${i}`}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className={`flex gap-3 py-1 ${l.kind === "note" ? "mt-2 border-t border-line pt-3" : ""}`}
            >
              <span className={`w-3 shrink-0 ${glyph[l.kind].cls}`}>{glyph[l.kind].sym}</span>
              <span className="min-w-0">
                <span className={l.kind === "user" ? "text-ink" : l.kind === "note" ? "text-dim" : "text-muted"}>
                  {l.kind === "user" ? `"${l.text}"` : l.text}
                </span>
                {l.meta && (
                  <span
                    className={`ml-2 px-1.5 py-0.5 text-[11px] ${
                      l.kind === "block"
                        ? "bg-signal text-bg"
                        : l.kind === "ok"
                          ? "bg-accent text-accent-ink"
                          : l.kind === "warn"
                            ? "border border-sky text-sky"
                            : "border border-line-strong text-dim"
                    }`}
                  >
                    {l.meta}
                  </span>
                )}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
        {shown < sc.lines.length && cursor && (
          <span className="ml-6 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-accent" />
        )}
      </div>
    </div>
  );
}
