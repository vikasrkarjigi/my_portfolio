"use client";

import { useRef } from "react";

const MAX_TILT = 4; // degrees

/**
 * Card surface with a gilded hairline that tilts in 3D toward the pointer and lights up where it is.
 * Tilt runs only for mouse input and is skipped when the visitor prefers reduced motion.
 */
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
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.style.setProperty("--ry", `${((x / r.width - 0.5) * 2 * MAX_TILT).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-(y / r.height - 0.5) * 2 * MAX_TILT).toFixed(2)}deg`);
  };
  const onLeave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };

  return (
    <Tag
      ref={ref as never}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`spotlight gild tilt rounded-3xl bg-surface/80 shadow-[0_30px_80px_-50px_rgb(0_0_0/0.6)] ${className}`}
    >
      {children}
    </Tag>
  );
}
