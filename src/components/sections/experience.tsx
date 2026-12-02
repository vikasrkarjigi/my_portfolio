"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { earlier, jobs, roles, type Job } from "@/content/profile";
import { Chip, Reveal, SectionHeading, SpotlightCard } from "@/components/ui";
import { useLens } from "@/lib/lens";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
// "Aug 2026 to Nov 2026" -> "Aug to Nov 2026"; "Feb 2026 to Present" -> "2026 to now"
const yearsOf = (d: string) => {
  const [a, b] = d.split(" to ");
  const [m1, y1] = a.split(" ");
  const [m2, y2] = b.split(" ");
  if (y1 === y2) return `${m1} to ${m2} ${y1}`;
  return `${y1} to ${b === "Present" ? "now" : y2}`;
};

export function Experience() {
  const { lens, setLens } = useLens();
  const role = roles.find((r) => r.id === lens);
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(jobs[0].company);

  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive((e.target as HTMLElement).dataset.company!)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    listRef.current?.querySelectorAll("[data-company]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="work" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading index="01" kicker="Experience" title={<>What are you <em className="text-ember">hiring</em> for?</>}>
        Pick a role and I&apos;ll light up the work that matters for it. Everything else stays on the page, just quieter.
      </SectionHeading>

      <Reveal>
        <div
          role="radiogroup"
          aria-label="Filter experience by role"
          className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          <LensButton active={lens === null} onClick={() => setLens(null)}>
            Everything
          </LensButton>
          {roles.map((r) => (
            <LensButton key={r.id} active={lens === r.id} onClick={() => setLens(r.id)}>
              {r.label}
            </LensButton>
          ))}
        </div>

        <div className="mt-5 min-h-[3.5rem]">
          <AnimatePresence mode="wait">
            <motion.p
              key={lens ?? "all"}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="max-w-3xl font-serif text-xl leading-snug text-ink/90 italic sm:text-2xl"
            >
              {role
                ? role.pitch
                : "Three years and five teams: Boeing, graduate research at Illinois Tech, two AI startups and a contract at OpenAI."}
            </motion.p>
          </AnimatePresence>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-10 lg:grid-cols-[230px_1fr] lg:gap-14">
        {/* Career index: sticky on desktop, with a rail that fills as you read. */}
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-dim">Career index</p>
            <div className="relative pl-6">
              <span className="absolute top-1 bottom-1 left-[5px] w-px bg-line" />
              <motion.span
                className="absolute top-1 bottom-1 left-[5px] w-px origin-top bg-ember"
                style={{ scaleY: fill }}
              />
              <ul className="space-y-5">
                {jobs.map((j) => {
                  const on = active === j.company;
                  return (
                    <li key={j.company} className="relative">
                      <span
                        className={`absolute top-1.5 -left-6 size-[11px] rounded-full border-2 transition-all duration-300 ${
                          on ? "scale-110 border-ember bg-ember" : "border-line-strong bg-bg"
                        }`}
                      />
                      <a
                        href={`#job-${slug(j.company)}`}
                        className={`block transition-colors ${on ? "text-ink" : "text-dim hover:text-muted"}`}
                      >
                        <span className="block text-sm font-medium leading-tight">{short(j)}</span>
                        <span className="mt-0.5 block font-mono text-[11px]">{yearsOf(j.dates)}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </aside>

        <ol ref={listRef} className="space-y-6">
          {jobs.map((job, ji) => (
            <JobCard key={job.company} job={job} index={ji} />
          ))}

          <li>
            <Reveal>
              <p className="mt-6 mb-4 font-mono text-xs uppercase tracking-[0.2em] text-dim">Earlier, and alongside</p>
              <div className="grid gap-4 sm:grid-cols-2">
                {earlier.map((e) => (
                  <SpotlightCard key={e.title} className="flex flex-col p-5">
                    <p className="font-medium text-ink">{e.title}</p>
                    <p className="text-sm text-ember">{e.org}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{e.note}</p>
                    {e.href && (
                      <a
                        href={e.href}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-3 font-mono text-xs text-ink hover:text-ember"
                      >
                        View the code ↗
                      </a>
                    )}
                  </SpotlightCard>
                ))}
              </div>
            </Reveal>
          </li>
        </ol>
      </div>
    </section>
  );
}

const short = (j: Job) => (j.company === "Illinois Institute of Technology" ? "Illinois Tech" : j.company.replace("The ", ""));

function JobCard({ job, index }: { job: Job; index: number }) {
  const { lens } = useLens();
  const hits = lens ? job.bullets.filter((b) => b.roles.includes(lens)).length : job.bullets.length;

  return (
    <li id={`job-${slug(job.company)}`} data-company={job.company} className="scroll-mt-28">
      <Reveal delay={0.04}>
        <SpotlightCard as="article" className={`overflow-hidden transition-opacity duration-500 ${hits === 0 ? "opacity-45" : ""}`}>
          <span
            className="pointer-events-none absolute right-5 -bottom-10 font-serif text-[9rem] leading-none text-ink/[0.045] select-none sm:text-[11rem]"
            aria-hidden
          >
            0{index + 1}
          </span>

          <div className="grid gap-6 p-5 sm:p-8 md:grid-cols-[1fr_auto] md:gap-10">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                {job.current && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/30 bg-mint/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-mint">
                    <span className="size-1.5 animate-pulse-dot rounded-full bg-mint" /> Now
                  </span>
                )}
                <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-dim">{job.dates}</span>
                <span className="font-mono text-[11px] text-dim">{job.place}</span>
              </div>
              <h3 className="mt-4 text-2xl font-medium tracking-tight text-ink sm:text-3xl">{job.company}</h3>
              <p className="mt-1 text-sm text-ember">{job.title}</p>
              <p className="mt-3 font-serif text-lg text-muted italic">{job.blurb}</p>
            </div>

            <div className="flex items-end gap-4 md:flex-col md:items-end md:justify-between md:text-right">
              <div>
                <p className="font-serif text-6xl leading-none tracking-tight text-ink sm:text-7xl">{job.metric.value}</p>
                <p className="mt-2 max-w-[13rem] text-xs leading-snug text-muted">{job.metric.label}</p>
              </div>
              {lens && (
                <div className="flex items-center gap-1.5 pb-1" aria-label={`${hits} of ${job.bullets.length} highlights match`}>
                  {job.bullets.map((b, i) => (
                    <span key={i} className={`size-1.5 rounded-full ${b.roles.includes(lens) ? "bg-ember" : "bg-line-strong"}`} />
                  ))}
                  <span className="ml-1 font-mono text-[10px] text-dim">
                    {hits}/{job.bullets.length}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="border-t border-line px-5 py-5 sm:px-8 sm:py-6">
            <ul className="space-y-3">
              {job.bullets.map((b) => {
                const on = !lens || b.roles.includes(lens);
                return (
                  <motion.li
                    key={b.text}
                    animate={{ opacity: on ? 1 : 0.3 }}
                    transition={{ duration: 0.3 }}
                    className="flex gap-3 text-[15px] leading-relaxed text-ink/85"
                  >
                    <span className={`mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${on && lens ? "bg-ember" : "bg-dim"}`} />
                    <span>{b.text}</span>
                  </motion.li>
                );
              })}
            </ul>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {job.stack.map((s) => (
                <Chip key={s}>{s}</Chip>
              ))}
            </div>
          </div>
        </SpotlightCard>
      </Reveal>
    </li>
  );
}

function LensButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      role="radio"
      aria-checked={active}
      onClick={onClick}
      className={`relative min-h-11 shrink-0 rounded-full border px-4 text-sm transition-colors ${
        active ? "border-transparent text-bg" : "border-line text-muted hover:border-line-strong hover:text-ink"
      }`}
    >
      {active && (
        <motion.span
          layoutId="lens-pill"
          className="absolute inset-0 -z-0 rounded-full bg-ink"
          transition={{ type: "spring", stiffness: 400, damping: 34 }}
        />
      )}
      <span className="relative">{children}</span>
    </button>
  );
}
