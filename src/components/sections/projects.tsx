"use client";

import { openSource, projects, type Project } from "@/content/profile";
import { Chip, Reveal, SectionHeading } from "@/components/ui";
import { AgentTrace } from "@/components/visuals/agent-trace";
import { OpsLensDiagram } from "@/components/visuals/opslens-diagram";

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading index="02" kicker="Case files" title="Things I built to prove a point" aside={`${projects.length} cases · 1 hackathon win`}>
        Each started with the same question in a different costume: how do you let a model act without letting it do something
        stupid?
      </SectionHeading>

      <ol className="border-b border-ink">
        {projects.map((p, i) => (
          <Reveal key={p.name}>
            <Case p={p} n={i + 1} />
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-16 grid gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="label !text-ink">Fig. 3 · Run logs</p>
          <p className="mt-3 text-2xl leading-tight font-semibold tracking-tight">Three systems, replayed step by step.</p>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            A Slack agent grounding its answer, a clinical guardrail catching an unsupported claim, and the OpsLens gateway
            refusing a restart. Pick a log to watch it run.
          </p>
        </div>
        <div className="md:col-span-8">
          <AgentTrace />
        </div>
      </Reveal>

      <Reveal className="mt-16">
        <div className="flex items-end justify-between gap-4 border-b border-ink pb-2">
          <p className="label !text-ink">Open source</p>
          <a href="https://github.com/vikasrkarjigi" target="_blank" rel="noreferrer" className="link flex min-h-11 items-center font-mono text-xs">
            All repositories ↗
          </a>
        </div>
        <ul>
          {openSource.map((r) => (
            <li key={r.name} className="border-b border-line">
              <a
                href={r.href}
                target="_blank"
                rel="noreferrer"
                className="group grid gap-2 py-5 transition-colors hover:bg-ink hover:text-bg sm:grid-cols-[220px_1fr_90px_24px] sm:items-center sm:gap-6 sm:px-3"
              >
                <span className="font-mono text-sm">{r.name}</span>
                <span className="text-sm leading-relaxed text-muted group-hover:text-bg/75">{r.text}</span>
                <span className="font-mono text-xs text-dim group-hover:text-bg/60">{r.lang}</span>
                <span className="hidden text-right sm:block">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

function Case({ p, n }: { p: Project; n: number }) {
  const featured = n === 1;
  return (
    <li className="border-t border-ink py-10 sm:py-14">
      <div className="grid gap-8 md:grid-cols-12">
        <div className="flex items-start justify-between md:col-span-2 md:flex-col md:justify-start md:gap-4">
          <p className="label">Case {String(n).padStart(2, "0")}</p>
          <span className="display text-7xl text-line-strong md:text-8xl" aria-hidden>
            {String(n).padStart(2, "0")}
          </span>
        </div>

        <div className="md:col-span-6">
          {p.tag && <p className="mb-4 inline-block bg-accent px-2 py-1 font-mono text-[11px] tracking-[0.06em] text-accent-ink uppercase">{p.tag}</p>}
          <h3 className={`display break-words ${featured ? "text-[15vw] sm:text-8xl" : "text-[12vw] sm:text-7xl"}`}>{p.name}</h3>
          <p className="mt-5 text-lg leading-snug font-medium tracking-tight sm:text-xl">{p.oneLiner}</p>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.story}</p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {p.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
          {p.links ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {p.links.live && (
                <a
                  href={p.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-11 items-center gap-6 bg-ink px-4 font-mono text-xs tracking-[0.08em] text-bg uppercase transition-colors hover:bg-accent hover:text-accent-ink"
                >
                  Live demo <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                </a>
              )}
              {p.links.code && (
                <a
                  href={p.links.code}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-11 items-center gap-6 border border-ink px-4 font-mono text-xs tracking-[0.08em] uppercase transition-colors hover:bg-ink hover:text-bg"
                >
                  Source code <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                </a>
              )}
            </div>
          ) : (
            <p className="label mt-6">Code private · walkthrough on request</p>
          )}
        </div>

        <dl className="self-start md:col-span-4">
          <p className="label mb-2">Results</p>
          {p.results.map((r) => (
            <div key={`${r.value}-${r.label}`} className="flex items-baseline justify-between gap-4 border-t border-line py-3">
              <dd className="text-sm text-muted">{r.label}</dd>
              <dt className="display text-4xl normal-case tabular-nums sm:text-5xl">{r.value}</dt>
            </div>
          ))}
        </dl>
      </div>

      {featured && (
        <div className="mt-10 border border-line-strong p-4 sm:p-8">
          <p className="label mb-4 !text-ink">Fig. 2 · OpsLens safety gateway</p>
          <div className="mx-auto max-w-3xl">
            <OpsLensDiagram />
          </div>
        </div>
      )}
    </li>
  );
}
