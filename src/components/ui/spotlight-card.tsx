"use client";

import { useRef } from "react";

/** Card surface that lights up under the pointer (see `.spotlight` in globals.css). */
export function SpotlightCard({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Tag
      ref={ref as never}
      onPointerMove={onMove}
      className={`spotlight rounded-3xl border border-line bg-surface/80 backdrop-blur-sm transition-colors hover:border-line-strong ${className}`}
    >
      {children}
    </Tag>
  );
}
