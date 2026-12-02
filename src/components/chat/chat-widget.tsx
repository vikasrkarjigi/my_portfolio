"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { answer, notFound, starterQuestions, type Reply } from "@/lib/chat/engine";

type Msg = { role: "user" | "assistant"; text: string; source?: Reply["source"]; followUps?: string[] };

const greeting: Msg = {
  role: "assistant",
  source: "rules",
  text: "Hi! I'm Vikas's assistant. I can tell you about his work, projects, skills, awards and how to reach him. What would you like to know?",
  followUps: starterQuestions,
};

// Tiny formatter: **bold**, line breaks and bare links. No HTML injection: everything is React text.
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line.split(/(\*\*[^*]+\*\*|https?:\/\/\S+|[\w.+-]+@[\w-]+\.[\w.]+)/g).map((part, k) => {
            if (part.startsWith("**") && part.endsWith("**")) return <strong key={k} className="font-medium text-ink">{part.slice(2, -2)}</strong>;
            if (/^https?:\/\//.test(part))
              return (
                <a key={k} href={part} target="_blank" rel="noreferrer" className="break-all text-accent-text underline underline-offset-2">
                  {part.replace(/^https?:\/\/(www\.)?/, "")}
                </a>
              );
            if (/@/.test(part) && /\.\w+$/.test(part))
              return <a key={k} href={`mailto:${part}`} className="text-accent-text underline underline-offset-2">{part}</a>;
            return <Fragment key={k}>{part}</Fragment>;
          })}
        </Fragment>
      ))}
    </>
  );
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([greeting]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const msgsRef = useRef(msgs);
  msgsRef.current = msgs;

  const ask = useCallback(async (raw: string) => {
    const q = raw.trim().slice(0, 500);
    if (!q) return;
    setInput("");
    setMsgs((m) => [...m, { role: "user", text: q }]);
    setBusy(true);

    const local = answer(q);
    if (local) {
      await new Promise((r) => setTimeout(r, 380));
      setMsgs((m) => [...m, { role: "assistant", ...local }]);
      setBusy(false);
      return;
    }

    let reply: Msg = { role: "assistant", ...notFound };
    try {
      const history = [...msgsRef.current.slice(1), { role: "user" as const, text: q }].map((m) => ({ role: m.role, content: m.text }));
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      if (res.ok) {
        const data = (await res.json()) as { text: string | null };
        if (data.text) reply = { role: "assistant", text: data.text, source: "ai" };
      }
    } catch {
      // fall through to the friendly "ask Vikas directly" reply
    }
    setMsgs((m) => [...m, reply]);
    setBusy(false);
  }, []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      setOpen(true);
      const q = (e as CustomEvent<string | undefined>).detail;
      if (q) void ask(q);
    };
    window.addEventListener("open-chat", onOpen);
    return () => window.removeEventListener("open-chat", onOpen);
  }, [ask]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  useEffect(() => {
    if (!open) return;
    const isPhone = window.matchMedia("(max-width: 639px)").matches;
    if (isPhone) document.body.style.overflow = "hidden";
    else setTimeout(() => inputRef.current?.focus(), 250);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const last = msgs[msgs.length - 1];

  return (
    <>
      <AnimatePresence>
        {!open && (
          <>
            <motion.button
              initial={{ x: 40 }}
              animate={{ x: 0 }}
              exit={{ x: 40 }}
              onClick={() => setOpen(true)}
              className="fixed top-1/2 right-0 z-40 hidden -translate-y-1/2 items-center gap-3 bg-accent px-2.5 py-4 font-mono text-[11px] tracking-[0.12em] text-accent-ink uppercase transition-[padding] [writing-mode:vertical-rl] hover:pr-4 sm:flex"
              aria-label="Ask about Vikas"
            >
              <span className="size-2 rotate-90 animate-blink bg-accent-ink" aria-hidden />
              Ask the report
            </motion.button>
            <motion.button
              initial={{ y: 40 }}
              animate={{ y: 0 }}
              exit={{ y: 40 }}
              onClick={() => setOpen(true)}
              className="fixed z-40 flex min-h-12 items-center gap-3 border border-ink bg-accent py-1.5 pr-4 pl-1.5 font-mono text-xs tracking-[0.08em] text-accent-ink uppercase sm:hidden"
              style={{ right: "max(1rem, env(safe-area-inset-right))", bottom: "max(1rem, env(safe-area-inset-bottom))" }}
              aria-label="Ask about Vikas"
            >
              <Image src="/images/avatar.jpg" alt="" width={36} height={36} className="size-9 object-cover" />
              Ask ↗
            </motion.button>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Ask about Vikas"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.7, 0, 0.2, 1] }}
            className="fixed inset-0 z-[80] flex flex-col bg-bg sm:inset-y-0 sm:right-0 sm:left-auto sm:w-[440px] sm:border-l sm:border-ink"
          >
            <header
              className="flex items-center gap-3 border-b border-ink px-4 pb-3 sm:pt-4"
              style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}
            >
              <Image src="/images/avatar.jpg" alt="" width={40} height={40} className="size-10 object-cover" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold tracking-tight">Ask the report</p>
                <p className="label mt-0.5 !text-[10px]">Answers only about Vikas</p>
              </div>
              <button onClick={() => setOpen(false)} className="grid size-11 place-items-center border border-line-strong hover:bg-ink hover:text-bg" aria-label="Close chat">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </header>

            <div ref={listRef} className="flex-1 overflow-y-auto overscroll-contain px-4" aria-live="polite">
              {msgs.map((m, i) => (
                <div key={i} className="grid grid-cols-[28px_1fr] border-b border-line py-4">
                  <span className={`font-mono text-xs ${m.role === "user" ? "text-dim" : "text-accent-text"}`}>{m.role === "user" ? "Q" : "A"}</span>
                  <div>
                    <div className={`text-[14.5px] leading-relaxed ${m.role === "user" ? "font-semibold tracking-tight" : "text-ink/85"}`}>
                      {m.role === "user" ? m.text : <Rich text={m.text} />}
                    </div>
                    {m.role === "assistant" && m.source && i > 0 && (
                      <p className="label mt-2 !text-[10px]">{m.source === "ai" ? "AI · from the profile" : "Instant · from the profile"}</p>
                    )}
                  </div>
                </div>
              ))}
              {busy && (
                <div className="grid grid-cols-[28px_1fr] py-4" aria-label="Typing">
                  <span className="font-mono text-xs text-accent-text">A</span>
                  <span className="inline-block h-4 w-2 animate-blink bg-accent" />
                </div>
              )}
              {!busy && last.role === "assistant" && last.followUps && (
                <div className="py-4">
                  <p className="label mb-2">Try asking</p>
                  {last.followUps.map((f) => (
                    <button
                      key={f}
                      onClick={() => ask(f)}
                      className="flex min-h-11 w-full items-center justify-between border-b border-line text-left text-[13.5px] text-muted transition-colors hover:bg-accent hover:px-2 hover:text-accent-ink"
                    >
                      {f} <span aria-hidden>↗</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!busy) void ask(input);
              }}
              className="border-t border-ink p-3"
              style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
            >
              <div className="flex items-center border border-ink focus-within:outline-2 focus-within:outline-accent-text">
                <span className="pl-3 font-mono text-xs text-dim">Q</span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={500}
                  placeholder="Experience, projects, skills…"
                  className="min-w-0 flex-1 bg-transparent px-3 py-3 text-base text-ink outline-none placeholder:text-dim sm:text-sm"
                  aria-label="Your question"
                  enterKeyHint="send"
                />
                <button
                  type="submit"
                  disabled={busy || !input.trim()}
                  className="grid size-12 shrink-0 place-items-center bg-accent text-accent-ink transition-opacity disabled:opacity-30"
                  aria-label="Send"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
