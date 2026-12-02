"use client";

import { useEffect, useRef } from "react";

const HEAVY = 820;
const LIGHT = 200;
const RADIUS = 200;
const MEASURE_PX = 100;

/**
 * The name set in condensed capitals, sized to fill the column exactly.
 * Letters near the pointer lose weight, like a lens passing over type.
 * Desktop: "VIKAS RAVIKUMAR / KARJIGI". Phones: one word per line.
 */
export function KineticName({ first, middle, last }: { first: string; middle: string; last: string }) {
  const boxRef = useRef<HTMLHeadingElement>(null);
  const wideRef = useRef<HTMLSpanElement>(null); // hidden "FIRST MIDDLE" at full weight
  const narrowRef = useRef<HTMLSpanElement>(null); // hidden "MIDDLE" at full weight

  // Fit: the measurers are set at a fixed MEASURE_PX and full weight, so the size is computed
  // directly (no feedback from the current size). Hovering cannot change it; only the column
  // width or a web font swap can.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const fit = () => {
      const width = box.clientWidth;
      if (width <= 0) return; // hidden or collapsed: keep the last good size
      const ref = (width < 768 ? narrowRef.current : wideRef.current)!.getBoundingClientRect().width;
      if (ref <= 0) return;
      const next = (MEASURE_PX * width) / ref;
      if (Math.abs(next - parseFloat(box.style.fontSize || "0")) < 0.25) return;
      box.style.fontSize = `${next}px`;
    };
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    ro.observe(wideRef.current!);
    ro.observe(narrowRef.current!);
    document.fonts?.ready.then(fit);
    document.fonts?.addEventListener("loadingdone", fit);
    fit();
    return () => {
      ro.disconnect();
      document.fonts?.removeEventListener("loadingdone", fit);
    };
  }, []);

  // Weight lens that follows the pointer; a single sweep on touch screens.
  useEffect(() => {
    const box = boxRef.current;
    if (!box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = [...box.querySelectorAll<HTMLSpanElement>("[data-l]")];
    let raf = 0;

    const paint = (x: number, y: number) => {
      for (const el of letters) {
        const r = el.getBoundingClientRect();
        const d = Math.hypot(r.left + r.width / 2 - x, r.top + r.height / 2 - y);
        const t = Math.max(0, 1 - d / RADIUS);
        el.style.fontWeight = String(Math.round(HEAVY - (HEAVY - LIGHT) * t * t));
      }
    };
    const reset = () => letters.forEach((el) => (el.style.fontWeight = String(HEAVY)));

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => paint(e.clientX, e.clientY));
    };

    const coarse = window.matchMedia("(hover: none)").matches;
    let sweep = 0;
    if (coarse) {
      const r = box.getBoundingClientRect();
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / 1800);
        paint(r.left - RADIUS + (r.width + RADIUS * 2) * p, r.top + r.height / 2);
        if (p < 1) sweep = requestAnimationFrame(step);
        else reset();
      };
      sweep = requestAnimationFrame(step);
    } else {
      window.addEventListener("pointermove", onMove, { passive: true });
      box.addEventListener("pointerleave", reset);
      document.addEventListener("pointerleave", reset);
    }
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(sweep);
      window.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerleave", reset);
      document.removeEventListener("pointerleave", reset);
    };
  }, []);

  const word = (w: string) =>
    [...w].map((c, i) => (
      <span key={i} data-l className="transition-[font-weight] duration-200 ease-out" style={{ fontWeight: HEAVY }}>
        {c}
      </span>
    ));

  const plain = (w: string) => [...w].map((c, i) => <span key={i}>{c}</span>);

  return (
    <h1
      ref={boxRef}
      aria-label={`${first} ${middle} ${last}`}
      className="display relative w-full text-[23vw] text-ink select-none md:text-[12.5vw] xl:text-[160px]"
    >
      {/* Invisible measurers at full weight, used only to size the type. Clipped so they never widen the page. */}
      <span aria-hidden className="pointer-events-none invisible absolute inset-0 overflow-hidden" style={{ fontWeight: HEAVY, fontSize: MEASURE_PX, letterSpacing: "-0.01em" /* re-declared: inherited em spacing arrives pre-computed in px */ }}>
        {/* Same one-span-per-letter structure as the visible name, so kerning matches exactly. */}
        <span className="block whitespace-nowrap">
          <span ref={wideRef} className="inline-block">
            <span className="inline-block">{plain(first)}</span>
            <span className="inline-block w-[0.24em]" />
            <span className="inline-block">{plain(middle)}</span>
          </span>
        </span>
        <span className="block whitespace-nowrap">
          <span ref={narrowRef} className="inline-block">
            {plain(middle)}
          </span>
        </span>
      </span>
      <span aria-hidden>
        <span className="block md:whitespace-nowrap">
          <span className="inline-block">{word(first)}</span>
          <br className="md:hidden" />
          <span className="hidden w-[0.24em] md:inline-block" />
          <span className="inline-block">{word(middle)}</span>
        </span>
        <span className="block">{word(last)}</span>
      </span>
    </h1>
  );
}
