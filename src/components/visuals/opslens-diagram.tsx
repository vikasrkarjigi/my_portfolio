"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/* Technical figure: five agents fire tool calls; the deterministic gateway passes safe ones and stops the unsafe one. */
export function OpsLensDiagram() {
  const reduce = useReducedMotion();
  const [animated, setAnimated] = useState(false);
  useEffect(() => setAnimated(!reduce), [reduce]);
  const ys = [40, 85, 130, 175, 220];
  const tools = ["read_only_tools", "generate_capa_draft", "draft_requisition", "audit_log"];
  return (
    <figure>
      <svg
        viewBox="0 0 520 260"
        className="h-auto w-full"
        role="img"
        aria-label="Five agents send tool calls through a safety gateway. Safe calls reach the MCP tools; an unsafe restart call is blocked."
      >
        {ys.map((y, i) => (
          <g key={y}>
            <path id={`p${i}`} d={`M 62 ${y} L 150 ${y} L 190 130 L 232 130`} fill="none" className="stroke-line-strong" />
            <rect x="30" y={y - 15} width="32" height="30" className="fill-bg stroke-ink" />
            <text x="46" y={y + 4} textAnchor="middle" className="fill-ink font-mono text-[11px]">
              A{i + 1}
            </text>
          </g>
        ))}

        <rect x="232" y="70" width="70" height="120" className="fill-accent" />
        <text x="267" y="122" textAnchor="middle" className="fill-accent-ink font-mono text-[10px] font-medium">SAFETY</text>
        <text x="267" y="136" textAnchor="middle" className="fill-accent-ink font-mono text-[10px] font-medium">GATEWAY</text>
        <text x="267" y="156" textAnchor="middle" className="fill-accent-ink font-mono text-[9px] opacity-70">plain code</text>

        {tools.map((t, i) => {
          const y = 52 + i * 52;
          return (
            <g key={t}>
              <path id={`t${i}`} d={`M 302 130 L 340 130 L 350 ${y} L 374 ${y}`} fill="none" className="stroke-line-strong" />
              <rect x="374" y={y - 15} width="140" height="30" className="fill-bg stroke-ink" />
              <text x="444" y={y + 4} textAnchor="middle" className="fill-ink font-mono text-[10.5px]">
                {t}
              </text>
            </g>
          );
        })}

        {animated && (
          <>
            {[0, 1, 3, 4].map((i, k) => (
              <rect key={`a${i}`} x="-3" y="-3" width="6" height="6" className="fill-sky">
                <animateMotion dur="2.4s" begin={`${k * 0.6}s`} repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.6;1" calcMode="linear">
                  <mpath href={`#p${i}`} />
                </animateMotion>
              </rect>
            ))}
            {[0, 1, 2, 3].map((i) => (
              <rect key={`b${i}`} x="-3" y="-3" width="6" height="6" className="fill-accent-text">
                <animateMotion dur="2.4s" begin={`${i * 0.6 + 1.2}s`} repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.5;1" calcMode="linear">
                  <mpath href={`#t${i}`} />
                </animateMotion>
              </rect>
            ))}
            <rect x="-4" y="-4" width="8" height="8" className="fill-signal">
              <animateMotion dur="3.2s" repeatCount="indefinite" keyPoints="0;0.94;0.94" keyTimes="0;0.55;1" calcMode="linear">
                <mpath href="#p2" />
              </animateMotion>
              <animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.6;0.75;1" dur="3.2s" repeatCount="indefinite" />
            </rect>
            <g>
              <text x="222" y="118" textAnchor="end" className="fill-signal font-mono text-[10px]">
                restart_asset ✕
              </text>
              <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.5;0.58;0.9;1" dur="3.2s" repeatCount="indefinite" />
            </g>
          </>
        )}
      </svg>
      <figcaption className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] text-dim">
        <span className="flex items-center gap-1.5"><span className="size-2 bg-sky" /> agent call</span>
        <span className="flex items-center gap-1.5"><span className="size-2 bg-accent-text" /> allowed to MCP tool</span>
        <span className="flex items-center gap-1.5"><span className="size-2 bg-signal" /> blocked by the gateway</span>
      </figcaption>
    </figure>
  );
}
