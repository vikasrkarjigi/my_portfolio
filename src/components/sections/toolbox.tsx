"use client";

import { toolbox } from "@/content/profile";
import { Reveal, SectionHeading } from "@/components/ui";

export function Toolbox() {
  return (
    <section id="toolbox" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading index="05" kicker="Toolbox" title={<>What I reach for</>}>
        The short list. If it&apos;s on here, I&apos;ve used it in something that shipped.
      </SectionHeading>
      <Reveal>
        <div className="overflow-hidden rounded-3xl border border-line bg-surface/80">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="size-2.5 rounded-full bg-rose/70" />
            <span className="size-2.5 rounded-full bg-amber/70" />
            <span className="size-2.5 rounded-full bg-mint/70" />
            <span className="ml-3 font-mono text-xs text-dim">vikas.py</span>
          </div>
          <pre className="no-scrollbar overflow-x-auto p-5 font-mono text-[12.5px] leading-7 sm:p-7 sm:text-sm">
            <code>
              <span className="text-dim">1  </span>
              <span className="text-ink">vikas</span> <span className="text-ember">=</span> <span className="text-muted">{"{"}</span>
              {"\n"}
              {toolbox.map((t, i) => (
                <span key={t.key}>
                  <span className="text-dim">{String(i + 2).padEnd(3)}</span>
                  {"    "}
                  <span className="text-mint">&quot;{t.key}&quot;</span>
                  <span className="text-muted">: [</span>
                  {t.items.map((x, k) => (
                    <span key={x}>
                      <span className="text-sky">&quot;{x}&quot;</span>
                      {k < t.items.length - 1 && <span className="text-muted">, </span>}
                    </span>
                  ))}
                  <span className="text-muted">],</span>
                  {"\n"}
                </span>
              ))}
              <span className="text-dim">{String(toolbox.length + 2).padEnd(3)}</span>
              {"    "}
              <span className="text-mint">&quot;off_the_clock&quot;</span>
              <span className="text-muted">: [</span>
              <span className="text-sky">&quot;chess&quot;</span>
              <span className="text-muted">, </span>
              <span className="text-sky">&quot;guitar&quot;</span>
              <span className="text-muted">],</span>
              {"\n"}
              <span className="text-dim">{String(toolbox.length + 3).padEnd(3)}</span>
              <span className="text-muted">{"}"}</span>
            </code>
          </pre>
        </div>
      </Reveal>
    </section>
  );
}
