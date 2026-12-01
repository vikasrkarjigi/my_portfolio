"use client";

import { AnimatePresence, motion } from "framer-motion";
import { earlier, jobs, roles } from "@/content/profile";
import { Chip, Reveal, SectionHeading, SpotlightCard, useLens } from "./ui";

export function Experience() {
  const { lens, setLens } = useLens();
  const role = roles.find((r) => r.id === lens);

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
                : "Three years and five teams: Boeing, graduate research at Illinois Tech, two AI startups, and now OpenAI."}
            </motion.p>
          </AnimatePresence>
        </div>
      </Reveal>

      <ol className="relative mt-10 space-y-5 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-line sm:space-y-6 md:before:left-[11px]">
        {jobs.map((job, ji) => {
          const hits = lens ? job.bullets.filter((b) => b.roles.includes(lens)).length : job.bullets.length;
          return (
            <li key={job.company} className="relative pl-7 md:pl-10">
              <span
                className={`absolute top-7 left-0 size-[15px] rounded-full border-2 border-bg transition-colors md:size-[23px] ${
                  hits > 0 ? "bg-ember" : "bg-surface-2"
                }`}
              />
              <Reveal delay={ji * 0.04}>
                <SpotlightCard as="article" className={`p-5 sm:p-7 ${hits === 0 ? "opacity-50" : ""}`}>
                  <header className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <div>
                      <h3 className="text-xl font-medium tracking-tight text-ink sm:text-2xl">{job.company}</h3>
                      <p className="mt-1 text-sm text-ember">{job.title}</p>
                    </div>
                    <div className="font-mono text-xs text-dim sm:text-right">
                      <p>{job.dates}</p>
                      <p className="mt-0.5">{job.place}</p>
                    </div>
                  </header>
                  <p className="mt-4 font-serif text-lg text-muted italic">{job.blurb}</p>

                  <ul className="mt-5 space-y-3">
                    {job.bullets.map((b) => {
                      const on = !lens || b.roles.includes(lens);
                      return (
                        <motion.li
                          key={b.text}
                          layout
                          animate={{ opacity: on ? 1 : 0.32 }}
                          transition={{ duration: 0.3 }}
                          className="flex gap-3 text-[15px] leading-relaxed text-ink/85"
                        >
                          <span
                            className={`mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                              on && lens ? "bg-ember" : "bg-dim"
                            }`}
                          />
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
                </SpotlightCard>
              </Reveal>
            </li>
          );
        })}
      </ol>

      <Reveal className="mt-10 pl-7 md:pl-10">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-dim">Earlier, and alongside</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {earlier.map((e) => (
            <SpotlightCard key={e.title} className="p-5">
              <p className="font-medium text-ink">{e.title}</p>
              <p className="text-sm text-ember">{e.org}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{e.note}</p>
            </SpotlightCard>
          ))}
        </div>
      </Reveal>
    </section>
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
