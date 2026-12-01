"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { openSource, projects, type Project } from "@/content/profile";
import { Chip, Reveal, SectionHeading, SpotlightCard } from "./ui";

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
            <SpotlightCard as="article" className="h-full p-6 sm:p-8">
              <ProjectBody p={p} />
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14">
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

/* Five agents fire tool calls; the deterministic gateway passes safe ones and stops the unsafe one. */
function OpsLensDiagram() {
  const reduce = useReducedMotion();
  const [animated, setAnimated] = useState(false);
  useEffect(() => setAnimated(!reduce), [reduce]);
  const ys = [40, 85, 130, 175, 220];
  const tools = ["read_only_tools", "generate_capa_draft", "draft_requisition", "audit_log"];
  return (
    <figure>
      <svg viewBox="0 0 520 260" className="h-auto w-full" role="img" aria-label="Five agents send tool calls through a safety gateway. Safe calls reach the MCP tools; an unsafe restart call is blocked.">
        <defs>
          <linearGradient id="gw" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--ember)", stopOpacity: 0.25 }} />
            <stop offset="1" style={{ stopColor: "var(--ember)", stopOpacity: 0.05 }} />
          </linearGradient>
        </defs>

        {ys.map((y, i) => (
          <g key={y}>
            <path id={`p${i}`} d={`M 70 ${y} C 150 ${y}, 170 130, 232 130`} fill="none" className="stroke-line-strong" strokeDasharray="3 5" />
            <circle cx="46" cy={y} r="17" className="fill-surface-2 stroke-line-strong" />
            <text x="46" y={y + 4} textAnchor="middle" className="fill-muted font-mono text-[11px]">
              A{i + 1}
            </text>
          </g>
        ))}

        <rect x="232" y="70" width="70" height="120" rx="14" fill="url(#gw)" className="stroke-ember" strokeOpacity="0.6" />
        <text x="267" y="122" textAnchor="middle" className="fill-ember font-mono text-[10px]">SAFETY</text>
        <text x="267" y="136" textAnchor="middle" className="fill-ember font-mono text-[10px]">GATEWAY</text>
        <text x="267" y="156" textAnchor="middle" className="fill-dim font-mono text-[9px]">plain code</text>

        {tools.map((t, i) => {
          const y = 52 + i * 52;
          return (
            <g key={t}>
              <path id={`t${i}`} d={`M 302 130 C 340 130, 350 ${y}, 380 ${y}`} fill="none" className="stroke-line-strong" strokeDasharray="3 5" />
              <rect x="374" y={y - 15} width="140" height="30" rx="8" className="fill-surface-2 stroke-line-strong" />
              <text x="444" y={y + 4} textAnchor="middle" className="fill-ink font-mono text-[10.5px]">
                {t}
              </text>
            </g>
          );
        })}

        {animated && (
          <>
            {[0, 1, 3, 4].map((i, k) => (
              <circle key={`a${i}`} r="3.5" className="fill-sky">
                <animateMotion dur="2.4s" begin={`${k * 0.6}s`} repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.6;1" calcMode="linear">
                  <mpath href={`#p${i}`} />
                </animateMotion>
              </circle>
            ))}
            {[0, 1, 2, 3].map((i) => (
              <circle key={`b${i}`} r="3.5" className="fill-mint">
                <animateMotion dur="2.4s" begin={`${i * 0.6 + 1.2}s`} repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.5;1" calcMode="linear">
                  <mpath href={`#t${i}`} />
                </animateMotion>
              </circle>
            ))}
            <circle r="4.5" className="fill-rose">
              <animateMotion dur="3.2s" repeatCount="indefinite" keyPoints="0;0.92;0.92" keyTimes="0;0.55;1" calcMode="linear">
                <mpath href="#p2" />
              </animateMotion>
              <animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.6;0.75;1" dur="3.2s" repeatCount="indefinite" />
            </circle>
            <g>
              <text x="216" y="122" textAnchor="end" className="fill-rose font-mono text-[10px]">
                restart_asset ✕
              </text>
              <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.5;0.58;0.9;1" dur="3.2s" repeatCount="indefinite" />
            </g>
          </>
        )}
      </svg>
      <figcaption className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] text-dim">
        <span><span className="text-sky">●</span> agent call</span>
        <span><span className="text-mint">●</span> allowed to MCP tool</span>
        <span><span className="text-rose">●</span> blocked by the gateway</span>
      </figcaption>
    </figure>
  );
}
