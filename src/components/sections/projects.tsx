"use client";

import { openSource, projects, type Project } from "@/content/profile";
import { Chip, Reveal, SectionHeading, SpotlightCard } from "@/components/ui";
import { AgentTrace } from "@/components/visuals/agent-trace";
import { OpsLensDiagram } from "@/components/visuals/opslens-diagram";

export const caseId = (name: string) => `case-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

export function Projects() {
  const [featured, ...rest] = projects;
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading index="02" kicker="Projects" title={<>Things I built <em className="text-ember">to prove a point</em></>}>
        Each one started with a question I couldn&apos;t stop thinking about. Mostly some version of: how do you let a model act
        without letting it do something stupid?
      </SectionHeading>

      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal className="lg:col-span-2">
          <span id={caseId(featured.name)} className="block scroll-mt-28" />
          <SpotlightCard as="article" className="overflow-hidden">
            <div className="grid gap-0 lg:grid-cols-[1fr_1.1fr]">
              <div className="p-6 sm:p-9">
                <ProjectBody p={featured} big />
              </div>
              <div className="relative border-t border-line bg-bg/60 p-4 sm:p-6 lg:border-t-0 lg:border-l">
                <OpsLensDiagram />
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {rest.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.06} className={i === 0 ? "lg:col-span-2" : ""}>
            <span id={caseId(p.name)} className="block scroll-mt-28" />
            <SpotlightCard as="article" className="h-full p-6 sm:p-8">
              <ProjectBody p={p} />
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16 grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-dim uppercase">Run logs</p>
          <h3 className="mt-3 font-serif text-4xl leading-tight">Three systems, replayed step by step.</h3>
          <p className="mt-3 leading-relaxed text-muted">
            A Slack agent grounding its answer, a clinical guardrail catching an unsupported claim, and the OpsLens gateway refusing
            a restart. Pick a log to watch it run.
          </p>
        </div>
        <AgentTrace />
      </Reveal>

      <Reveal className="mt-14">
        <span id="open-source" className="block scroll-mt-28" />
        <div className="mb-5 flex items-end justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-dim">Open source, poke around</p>
          <a href="https://github.com/vikasrkarjigi" target="_blank" rel="noreferrer" className="flex min-h-11 items-center text-sm text-muted hover:text-ink">
            All repos ↗
          </a>
        </div>
        <ul className="divide-y divide-line overflow-hidden rounded-3xl border border-line">
          {openSource.map((r) => (
            <li key={r.name}>
              <a
                href={r.href}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col gap-2 bg-surface/50 p-5 transition-colors hover:bg-surface-2 sm:flex-row sm:items-center sm:gap-6 sm:p-6"
              >
                <span className="font-mono text-sm text-ink sm:w-56 sm:shrink-0">{r.name}</span>
                <span className="flex-1 text-sm leading-relaxed text-muted">{r.text}</span>
                <span className="flex items-center gap-3 font-mono text-xs text-dim">
                  {r.lang}
                  <span className="text-ink transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

function ProjectBody({ p, big = false }: { p: Project; big?: boolean }) {
  return (
    <div className="flex h-full flex-col">
      {p.tag && (
        <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-ember/30 bg-ember-soft px-3 py-1.5 text-xs text-ember">
          <span>🏆</span> {p.tag}
        </p>
      )}
      <h3 className={`font-serif leading-none tracking-tight text-ink ${big ? "text-5xl sm:text-6xl" : "text-4xl"}`}>{p.name}</h3>
      <p className={`mt-4 leading-relaxed text-ink/85 ${big ? "text-lg" : ""}`}>{p.oneLiner}</p>
      <p className="mt-3 text-sm leading-relaxed text-muted">{p.story}</p>
      <dl className={`mt-7 grid gap-4 ${p.results.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
        {p.results.map((r) => (
          <div key={`${r.value}-${r.label}`} className="border-l border-line pl-3">
            <dt className="font-serif text-3xl leading-none text-ink sm:text-4xl">{r.value}</dt>
            <dd className="mt-2 text-xs leading-snug text-muted">{r.label}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto flex flex-wrap gap-1.5 pt-7">
        {p.stack.map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
      </div>
      {p.links && (
        <div className="mt-6 flex flex-wrap gap-2.5">
          {p.links.live && (
            <a
              href={p.links.live}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-bg transition-transform active:scale-[0.98]"
            >
              <span className="size-1.5 animate-pulse-dot rounded-full bg-mint" />
              Live demo
              <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </a>
          )}
          {p.links.code && (
            <a
              href={p.links.code}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm text-ink transition-colors hover:bg-ink/[0.04]"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.38.97.1-.75.4-1.27.74-1.56-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
              </svg>
              Code
              <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </a>
          )}
        </div>
      )}
    </div>
  );
}
