"use client";

import { motion } from "framer-motion";
import { jobs, type Job, type RoleId } from "@/content/profile";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const START_YEAR = 2022;
const END_YEAR = 2026; // chart runs to the end of this year
const SPAN = (END_YEAR - START_YEAR + 1) * 12;

/** "Aug 2022" -> months since Jan of START_YEAR. "Present" -> end of chart. */
const toIndex = (s: string, end = false) => {
  if (s === "Present") return SPAN;
  const [m, y] = s.split(" ");
  return (Number(y) - START_YEAR) * 12 + MONTHS.indexOf(m) + (end ? 1 : 0);
};

export const shortName = (j: Job) =>
  j.company === "Illinois Institute of Technology" ? "Illinois Tech" : j.company.replace("The ", "");

type Row = { key: string; label: string; from: number; to: number; study?: boolean; job?: Job };

const rows: Row[] = [
  ...jobs.map((j) => {
    const [a, b] = j.dates.split(" to ");
    return { key: j.company, label: shortName(j), from: toIndex(a), to: toIndex(b, true), job: j };
  }),
  { key: "study", label: "M.A.S. study", from: toIndex("Aug 2024"), to: toIndex("May 2026", true), study: true },
];

const pct = (n: number) => `${(n / SPAN) * 100}%`;

export function CareerGantt({
  lens,
  hovered,
  onHover,
  onPick,
}: {
  lens: RoleId | null;
  hovered: string | null;
  onHover: (k: string | null) => void;
  onPick: (k: string) => void;
}) {
  return (
    <figure className="border border-line-strong p-4 sm:p-6">
      <figcaption className="mb-4 flex items-center justify-between">
        <span className="label !text-ink">Fig. 1 · Roles over time</span>
        <span className="label hidden sm:inline">Hover a bar · click to open</span>
      </figcaption>

      <div className="grid grid-cols-[96px_1fr] gap-x-2 sm:grid-cols-[120px_1fr] sm:gap-x-3">
        {rows.map((r, i) => {
          const hit = r.job ? !lens || r.job.bullets.some((b) => b.roles.includes(lens)) : false;
          const isHover = hovered === r.key;
          return (
            <div key={r.key} className="contents">
              {r.study ? (
                <span className="flex h-12 items-center truncate font-mono text-[11px] text-dim sm:h-9">{r.label}</span>
              ) : (
                <button
                  type="button"
                  onClick={() => onPick(r.key)}
                  onMouseEnter={() => onHover(r.key)}
                  onMouseLeave={() => onHover(null)}
                  className={`flex h-12 items-center truncate text-left font-mono text-[11px] transition-colors sm:h-9 ${
                    isHover ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {r.label}
                </button>
              )}
              <div className="relative h-12 border-l border-line sm:h-9">
                {Array.from({ length: END_YEAR - START_YEAR }, (_, y) => (
                  <span key={y} className="absolute top-0 bottom-0 w-px bg-line" style={{ left: pct((y + 1) * 12) }} />
                ))}
                {r.study ? (
                  <span className="hatch absolute top-2 bottom-2 border border-line-strong" style={{ left: pct(r.from), width: pct(r.to - r.from) }} />
                ) : (
                  <motion.button
                    type="button"
                    aria-label={`${r.label}, ${r.job!.dates}`}
                    onMouseEnter={() => onHover(r.key)}
                    onMouseLeave={() => onHover(null)}
                    onFocus={() => onHover(r.key)}
                    onBlur={() => onHover(null)}
                    onClick={() => onPick(r.key)}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.08 * i, ease: [0.2, 0.8, 0.2, 1] }}
                    className={`absolute top-1.5 bottom-1.5 min-w-2 origin-left cursor-pointer transition-colors ${
                      lens && hit ? "bg-accent" : lens ? "bg-surface-2" : "bg-ink"
                    } ${isHover ? "outline-2 outline-offset-2 outline-accent-text" : ""}`}
                    style={{ left: pct(r.from), width: pct(r.to - r.from) }}
                  />
                )}
                {r.job?.current && (
                  <span className="absolute top-1/2 right-1 size-2 -translate-y-1/2 animate-blink bg-accent" aria-hidden />
                )}
              </div>
            </div>
          );
        })}

        <span />
        <div className="relative mt-2 h-5">
          {Array.from({ length: END_YEAR - START_YEAR + 1 }, (_, y) => (
            <span key={y} className="absolute font-mono text-[10px] text-dim" style={{ left: pct(y * 12) }}>
              {String(START_YEAR + y).slice(2).padStart(3, "’")}
            </span>
          ))}
          <span className="absolute right-0 font-mono text-[10px] text-accent-text">now</span>
        </div>
      </div>
    </figure>
  );
}
