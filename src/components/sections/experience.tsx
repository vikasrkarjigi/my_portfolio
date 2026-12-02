"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { earlier, jobs, roles, type Job } from "@/content/profile";
import { Chip, Reveal, SectionHeading } from "@/components/ui";
import { CareerGantt, shortName } from "@/components/visuals/career-gantt";
import { useLens } from "@/lib/lens";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function Experience() {
  const { lens, setLens } = useLens();
  const role = roles.find((r) => r.id === lens);
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState<Set<string>>(() => new Set([jobs[0].company]));

  // Picking a role opens every entry that has evidence for it.
  useEffect(() => {
    if (!lens) return;
    setOpen(new Set(jobs.filter((j) => j.bullets.some((b) => b.roles.includes(lens))).map((j) => j.company)));
  }, [lens]);

  const toggle = (k: string) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(k)) n.delete(k);
      else n.add(k);
      return n;
    });
  const allOpen = open.size === jobs.length;

  const pick = (k: string) => {
    setOpen((s) => new Set(s).add(k));
    document.getElementById(`job-${slug(k)}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section id="work" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading index="01" kicker="Work log" title="What are you hiring for?" aside="5 roles · 2022 to now">
        Pick a role. The chart and the log light up the work that backs it, and everything else steps back.
      </SectionHeading>

      <Reveal>
        <div role="radiogroup" aria-label="Filter by role" className="no-scrollbar -mx-4 flex overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <div className="flex border border-ink">
            <LensButton active={lens === null} onClick={() => setLens(null)}>
              All
            </LensButton>
            {roles.map((r) => (
              <LensButton key={r.id} active={lens === r.id} onClick={() => setLens(r.id)}>
                {r.label}
              </LensButton>
            ))}
          </div>
        </div>

        <div className="mt-5 min-h-[3.25rem] border-l-[3px] border-accent pl-4">
          <AnimatePresence mode="wait">
            <motion.p
              key={lens ?? "all"}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 6 }}
              transition={{ duration: 0.2 }}
              className="max-w-3xl text-lg leading-snug font-medium tracking-tight sm:text-xl"
            >
              {role
                ? role.pitch
                : "Three years and five teams: Boeing, graduate research at Illinois Tech, two AI startups and a contract at OpenAI."}
            </motion.p>
          </AnimatePresence>
        </div>
      </Reveal>

      <Reveal className="mt-10">
        <CareerGantt lens={lens} hovered={hovered} onHover={setHovered} onPick={pick} />
      </Reveal>

      <div className="mt-12">
        <div className="flex items-center justify-between border-b border-ink pb-2">
          <span className="label !text-ink">Log</span>
          <button
            onClick={() => setOpen(allOpen ? new Set() : new Set(jobs.map((j) => j.company)))}
            className="label min-h-11 transition-colors hover:!text-ink"
          >
            {allOpen ? "Collapse all −" : "Expand all +"}
          </button>
        </div>
        <ol>
          {jobs.map((job, i) => (
            <Entry
              key={job.company}
              job={job}
              index={i}
              open={open.has(job.company)}
              hovered={hovered === job.company}
              onToggle={() => toggle(job.company)}
              onHover={setHovered}
            />
          ))}
        </ol>

        <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2">
          {earlier.map((e) => (
            <div key={e.title} className="flex flex-col bg-bg p-5">
              <p className="label">Also</p>
              <p className="mt-2 font-semibold tracking-tight">{e.title}</p>
              <p className="text-sm text-accent-text">{e.org}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{e.note}</p>
              {e.href && (
                <a href={e.href} target="_blank" rel="noreferrer" className="link mt-auto inline-flex min-h-11 items-center pt-3 font-mono text-xs">
                  View the code ↗
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Entry({
  job,
  index,
  open,
  hovered,
  onToggle,
  onHover,
}: {
  job: Job;
  index: number;
  open: boolean;
  hovered: boolean;
  onToggle: () => void;
  onHover: (k: string | null) => void;
}) {
  const { lens } = useLens();
  const hits = lens ? job.bullets.filter((b) => b.roles.includes(lens)).length : job.bullets.length;
  const id = `job-${slug(job.company)}`;

  return (
    <li
      id={id}
      className={`scroll-mt-24 border-b border-line transition-opacity duration-300 ${lens && hits === 0 ? "opacity-40" : ""}`}
      onMouseEnter={() => onHover(job.company)}
      onMouseLeave={() => onHover(null)}
    >
      <button
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`${id}-body`}
        className={`grid w-full grid-cols-[1fr_auto] items-end gap-x-4 gap-y-2 py-6 text-left transition-colors md:grid-cols-[140px_1fr_auto_40px] md:items-center ${
          hovered ? "bg-surface" : ""
        }`}
      >
        <span className="col-span-2 flex items-center gap-3 font-mono text-[11px] text-dim md:col-span-1 md:flex-col md:items-start md:gap-1">
          <span>
            {String(index + 1).padStart(2, "0")} · {job.dates.replace("Present", "now")}
          </span>
          {job.current && (
            <span className="inline-flex items-center gap-1.5 bg-accent px-1.5 py-0.5 text-[10px] tracking-[0.08em] text-accent-ink uppercase">
              Current
            </span>
          )}
        </span>
        <span className="min-w-0">
          <span className="display block text-5xl sm:text-6xl">{shortName(job)}</span>
          <span className="mt-2 block text-sm text-muted">
            {job.title} · {job.place}
          </span>
        </span>
        <span className="text-right">
          <span className={`display block text-5xl tabular-nums sm:text-6xl ${lens && hits > 0 ? "text-accent-text" : ""}`}>{job.metric.value}</span>
          <span className="mt-2 block max-w-[11rem] text-xs leading-snug text-muted">{job.metric.label}</span>
        </span>
        <span className="hidden size-10 place-items-center border border-line-strong font-mono text-lg md:grid" aria-hidden>
          {open ? "−" : "+"}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-body`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-6 pb-8 md:grid-cols-[140px_1fr_40px]">
              <div className="hidden md:block">
                <p className="label">{job.blurb}</p>
                {lens && (
                  <p className="mt-4 flex items-center gap-1" aria-label={`${hits} of ${job.bullets.length} match`}>
                    {job.bullets.map((b, k) => (
                      <span key={k} className={`size-2 ${b.roles.includes(lens) ? "bg-accent" : "bg-line-strong"}`} />
                    ))}
                    <span className="ml-1.5 font-mono text-[10px] text-dim">
                      {hits}/{job.bullets.length}
                    </span>
                  </p>
                )}
              </div>
              <div>
                <ul className="space-y-3">
                  {job.bullets.map((b, k) => {
                    const on = !lens || b.roles.includes(lens);
                    return (
                      <li
                        key={b.text}
                        className={`grid grid-cols-[24px_1fr] text-[15px] leading-relaxed transition-opacity duration-300 ${on ? "" : "opacity-35"}`}
                      >
                        <span className={`font-mono text-[11px] leading-[1.6rem] ${on && lens ? "text-accent-text" : "text-dim"}`}>
                          {String.fromCharCode(97 + k)}.
                        </span>
                        <span className={on && lens ? "text-ink" : "text-ink/85"}>{b.text}</span>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {job.stack.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

function LensButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      role="radio"
      aria-checked={active}
      onClick={onClick}
      className={`relative min-h-11 shrink-0 border-r border-ink px-4 text-[13px] whitespace-nowrap transition-colors last:border-r-0 ${
        active ? "text-accent-ink" : "text-muted hover:text-ink"
      }`}
    >
      {active && <motion.span layoutId="lens-fill" className="absolute inset-0 bg-accent" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
      <span className="relative">{children}</span>
    </button>
  );
}
