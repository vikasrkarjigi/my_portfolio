"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { person, roles } from "@/content/profile";
import { setTheme } from "./theme-toggle";
import { openChat } from "@/lib/events";
import { useLens } from "@/lib/lens";

type Item = { label: string; hint: string; run: () => void };

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { setLens } = useLens();

  const go = (hash: string) => () => document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });

  const items: Item[] = useMemo(
    () => [
      { label: "Experience", hint: "Section", run: go("#work") },
      { label: "Projects", hint: "Section", run: go("#projects") },
      { label: "Awards", hint: "Section", run: go("#awards") },
      { label: "About", hint: "Section", run: go("#about") },
      { label: "Toolbox", hint: "Section", run: go("#toolbox") },
      { label: "Contact", hint: "Section", run: go("#contact") },
      ...roles.map((r) => ({
        label: `Hiring a ${r.label}`,
        hint: "Lens",
        run: () => {
          setLens(r.id);
          go("#work")();
        },
      })),
      { label: "Ask my AI a question", hint: "Chat", run: () => openChat() },
      {
        label: "Toggle light / dark theme",
        hint: "Theme",
        run: () => setTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light"),
      },
      { label: "OpsLens live demo", hint: "Link", run: () => window.open("https://opslens-mcp.vercel.app", "_blank") },
      { label: "Copy email address", hint: person.email, run: () => void navigator.clipboard?.writeText(person.email) },
      { label: "LinkedIn", hint: "Link", run: () => window.open(person.linkedin, "_blank") },
      { label: "GitHub", hint: "Link", run: () => window.open(person.github, "_blank") },
    ],
    [setLens],
  );

  const filtered = items.filter((x) => `${x.label} ${x.hint}`.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQ("");
      setI(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const choose = (x?: Item) => {
    if (!x) return;
    setOpen(false);
    setTimeout(x.run, 60);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/60 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-label="Command menu"
            initial={{ y: -10, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: -10, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-2xl"
          >
            <input
              ref={inputRef}
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setI(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setI((n) => Math.min(n + 1, filtered.length - 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setI((n) => Math.max(n - 1, 0));
                } else if (e.key === "Enter") choose(filtered[i]);
              }}
              placeholder="Jump to a section, pick a role, copy email…"
              className="w-full border-b border-line bg-transparent px-5 py-4 text-base text-ink outline-none placeholder:text-dim"
              aria-label="Search commands"
            />
            <ul className="max-h-[50vh] overflow-y-auto p-2" role="listbox">
              {filtered.map((x, k) => (
                <li key={x.label} role="option" aria-selected={k === i}>
                  <button
                    onMouseEnter={() => setI(k)}
                    onClick={() => choose(x)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm ${
                      k === i ? "bg-ink/[0.07] text-ink" : "text-muted"
                    }`}
                  >
                    {x.label}
                    <span className="font-mono text-[11px] text-dim">{x.hint}</span>
                  </button>
                </li>
              ))}
              {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-dim">Nothing matches. Try “projects”.</li>}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
