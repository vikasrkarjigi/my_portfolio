"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { person } from "@/content/profile";
import { openChat, openPalette } from "@/lib/events";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Cases" },
  { href: "#awards", label: "Honors" },
  { href: "#about", label: "About" },
  { href: "#toolbox", label: "Toolbox" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, mass: 0.2 });

  useEffect(() => {
    const onScroll = () => window.scrollY < window.innerHeight * 0.6 && setActive("");
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-md"
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <nav aria-label="Main" className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#top" className="flex min-h-11 items-center gap-3" aria-label="Back to top">
            <Image src="/images/avatar.jpg" alt="" width={32} height={32} priority className="size-8 object-cover grayscale-[0.2]" />
            <span className="leading-none">
              <span className="block text-sm font-semibold tracking-tight">V. R. Karjigi</span>
              <span className="label mt-1 hidden !text-[10px] sm:block">AI Engineer · Field report 2026</span>
            </span>
          </a>

          <ul className="hidden items-center lg:flex">
            {links.map((l, i) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`relative flex h-14 items-center gap-1.5 px-3 text-[13px] transition-colors ${
                    active === l.href ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span className="font-mono text-[10px] text-dim">0{i + 1}</span>
                  {l.label}
                  {active === l.href && <motion.span layoutId="nav-mark" className="absolute inset-x-3 bottom-0 h-[3px] bg-accent" />}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={openPalette}
              className="hidden min-h-9 items-center gap-2 border border-line-strong px-2.5 font-mono text-[11px] text-muted uppercase transition-colors hover:text-ink xl:flex"
              aria-label="Open command menu"
            >
              Jump <kbd className="text-dim">⌘K</kbd>
            </button>
            <ThemeToggle className="hidden sm:flex" />
            <button
              onClick={() => openChat()}
              className="hidden min-h-9 items-center gap-2 bg-ink px-3 font-mono text-[11px] tracking-[0.08em] text-bg uppercase transition-colors hover:bg-accent hover:text-accent-ink sm:flex"
            >
              Ask the report ↗
            </button>
            <button
              onClick={() => setOpen(true)}
              className="grid size-11 place-items-center border border-line-strong lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 8h18M3 16h18" />
              </svg>
            </button>
          </div>
        </nav>
        <motion.div className="absolute inset-x-0 -bottom-px h-[2px] origin-left bg-accent" style={{ scaleX: progress }} />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col bg-bg px-5 lg:hidden"
            style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.7, 0, 0.2, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex h-14 items-center justify-between border-b border-line">
              <span className="label">Contents</span>
              <button onClick={() => setOpen(false)} className="grid size-11 place-items-center border border-line-strong" aria-label="Close menu">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <ul className="mt-4">
              {links.map((l, i) => (
                <li key={l.href} className="border-b border-line">
                  <a href={l.href} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-3">
                    <span className="display text-6xl">{l.label}</span>
                    <span className="font-mono text-xs text-dim">0{i + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="pb-safe mt-auto flex flex-col gap-3 pt-6">
              <ThemeToggle className="self-start" />
              <div className="flex gap-3">
                <a href={person.linkedin} target="_blank" rel="noreferrer" className="flex min-h-12 flex-1 items-center justify-center border border-line-strong font-mono text-xs uppercase">
                  LinkedIn
                </a>
                <a href={`mailto:${person.email}`} className="flex min-h-12 flex-1 items-center justify-center bg-ink font-mono text-xs text-bg uppercase">
                  Email me
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
