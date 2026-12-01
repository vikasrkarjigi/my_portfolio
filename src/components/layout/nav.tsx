"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";
import { person } from "@/content/profile";
import { ThemeToggle } from "./theme-toggle";
import { openChat, openPalette } from "@/lib/events";

const links = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#awards", label: "Awards" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < window.innerHeight * 0.6) setActive("");
    };
    onScroll();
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
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4"
        style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}
      >
        <nav
          aria-label="Main"
          className={`flex w-full max-w-5xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-500 sm:px-4 ${
            scrolled ? "border-line bg-bg/70 shadow-[0_24px_60px_-28px_rgb(0_0_0/0.45)] backdrop-blur-xl" : "border-transparent"
          }`}
        >
          <a href="#top" className="group flex min-h-11 items-center gap-2.5 pl-1" aria-label="Back to top">
            <span className="relative">
              <Image
                src="/images/avatar.jpg"
                alt=""
                width={36}
                height={36}
                priority
                className="size-9 rounded-full object-cover ring-2 ring-ember/60 ring-offset-2 ring-offset-bg transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full border-2 border-bg bg-mint" aria-hidden />
            </span>
            <span className="hidden font-medium tracking-tight sm:inline">{person.shortName} Karjigi</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${
                    active === l.href ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {active === l.href && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-ink/[0.07]" />
                  )}
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={openPalette}
              className="hidden min-h-10 items-center gap-2 rounded-full border border-line px-3 text-xs text-muted transition-colors hover:border-line-strong hover:text-ink lg:flex"
              aria-label="Open command menu"
            >
              <span>Jump to</span>
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px]">⌘K</kbd>
            </button>
            <button
              onClick={() => openChat()}
              className="hidden min-h-10 sm:flex items-center gap-2 rounded-full bg-ink px-4 text-sm font-medium text-bg transition-transform active:scale-95"
            >
              <span className="size-1.5 rounded-full bg-ember" />
              Ask my AI
            </button>
            <ThemeToggle />
            <button
              onClick={() => setOpen(true)}
              className="grid size-11 place-items-center rounded-full border border-line md:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 8h16M4 16h16" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col bg-bg/95 px-6 backdrop-blur-xl md:hidden"
            style={{ paddingTop: "max(1rem, env(safe-area-inset-top))" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex items-center justify-between py-2">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-dim">Menu</span>
              <button
                onClick={() => setOpen(false)}
                className="grid size-11 place-items-center rounded-full border border-line"
                aria-label="Close menu"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <ul className="mt-10 flex flex-col gap-2">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.05 }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between border-b border-line py-4 font-serif text-5xl"
                  >
                    {l.label}
                    <span className="font-mono text-xs text-dim">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="pb-safe mt-auto flex gap-3 pt-8">
              <a href={person.linkedin} target="_blank" rel="noreferrer" className="flex min-h-12 flex-1 items-center justify-center rounded-full border border-line text-sm">
                LinkedIn
              </a>
              <a href={`mailto:${person.email}`} className="flex min-h-12 flex-1 items-center justify-center rounded-full bg-ink text-sm font-medium text-bg">
                Email me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
