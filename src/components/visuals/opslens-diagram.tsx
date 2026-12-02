"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/* Five agents fire tool calls; the deterministic gateway passes safe ones and stops the unsafe one. */
export function OpsLensDiagram() {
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
