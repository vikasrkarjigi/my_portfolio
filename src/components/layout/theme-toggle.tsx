"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

const THEME_COLOR: Record<Theme, string> = { dark: "#0f100d", light: "#f2efe6" };

/** Switch theme, remember it, and wipe the new theme across the page where View Transitions exist. */
export function setTheme(next: Theme) {
  const apply = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[next]);
    window.dispatchEvent(new CustomEvent("theme-change", { detail: next }));
  };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (!doc.startViewTransition || reduce) return apply();
  doc.startViewTransition(apply);
}

export function useTheme() {
  const [theme, setState] = useState<Theme>("dark");
  useEffect(() => {
    setState(document.documentElement.dataset.theme === "light" ? "light" : "dark");
    const on = (e: Event) => setState((e as CustomEvent<Theme>).detail);
    window.addEventListener("theme-change", on);
    return () => window.removeEventListener("theme-change", on);
  }, []);
  return theme;
}

/** Two-position switch: Dark | Paper. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useTheme();
  const opts: { id: Theme; label: string }[] = [
    { id: "dark", label: "Dark" },
    { id: "light", label: "Paper" },
  ];
  return (
    <div role="radiogroup" aria-label="Theme" className={`flex border border-line-strong font-mono text-[11px] uppercase ${className}`}>
      {opts.map((o) => (
        <button
          key={o.id}
          role="radio"
          aria-checked={theme === o.id}
          onClick={() => theme !== o.id && setTheme(o.id)}
          className={`min-h-9 px-2.5 tracking-[0.08em] transition-colors ${
            theme === o.id ? "bg-ink text-bg" : "text-muted hover:text-ink"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
