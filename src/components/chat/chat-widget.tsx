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
                <a key={k} href={part} target="_blank" rel="noreferrer" className="break-all text-ember underline underline-offset-2">
                  {part.replace(/^https?:\/\/(www\.)?/, "")}
                </a>
              );
            if (/@/.test(part) && /\.\w+$/.test(part))
              return <a key={k} href={`mailto:${part}`} className="text-ember underline underline-offset-2">{part}</a>;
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
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={() => setOpen(true)}
            className="fixed z-40 flex min-h-13 items-center gap-2.5 rounded-full border border-line-strong bg-surface-2/90 py-2 pr-5 pl-2 shadow-2xl shadow-black/50 backdrop-blur-xl transition-transform active:scale-95"
            style={{ right: "max(1rem, env(safe-area-inset-right))", bottom: "max(1rem, env(safe-area-inset-bottom))" }}
            aria-label="Ask Vikas's AI assistant"
          >
            <Image src="/images/avatar.jpg" alt="" width={36} height={36} className="size-9 rounded-full object-cover ring-2 ring-ember/70" />
            <span className="text-sm text-ink">Ask about me</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Chat with Vikas's assistant"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[80] flex flex-col bg-bg sm:inset-auto sm:right-5 sm:bottom-5 sm:h-[min(640px,calc(100dvh-2.5rem))] sm:w-[400px] sm:overflow-hidden sm:rounded-3xl sm:border sm:border-line-strong sm:bg-surface/95 sm:shadow-2xl sm:shadow-black/60 sm:backdrop-blur-xl"
          >
            <header
              className="flex items-center gap-3 border-b border-line px-4 pb-3 sm:pt-3"
              style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}
            >
              <Image src="/images/avatar.jpg" alt="" width={36} height={36} className="size-9 rounded-full object-cover ring-2 ring-ember/70" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-ink">Ask about Vikas</p>
                <p className="flex items-center gap-1.5 text-[11px] text-dim">
                  <span className="size-1.5 rounded-full bg-mint" /> Answers only about Vikas
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="grid size-11 place-items-center rounded-full text-muted hover:bg-ink/[0.06] hover:text-ink"
                aria-label="Close chat"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </header>

            <div ref={listRef} className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-5" aria-live="polite">
              {msgs.map((m, i) => (
                <div key={i} className={m.role === "user" ? "flex justify-end" : ""}>
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-3 text-[14.5px] leading-relaxed ${
                      m.role === "user" ? "rounded-br-md bg-ink text-bg" : "rounded-bl-md border border-line bg-surface-2 text-ink/90"
                    }`}
                  >
                    {m.role === "user" ? m.text : <Rich text={m.text} />}
                  </div>
                  {m.role === "assistant" && m.source && i > 0 && (
                    <p className="mt-1.5 pl-1 font-mono text-[10px] text-dim">{m.source === "ai" ? "AI · from the profile" : "instant"}</p>
                  )}
                </div>
              ))}
              {busy && (
                <div className="flex w-fit gap-1 rounded-2xl rounded-bl-md border border-line bg-surface-2 px-4 py-3.5" aria-label="Typing">
                  {[0, 1, 2].map((d) => (
                    <motion.span
                      key={d}
                      className="size-1.5 rounded-full bg-muted"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: d * 0.15 }}
                    />
                  ))}
                </div>
              )}
              {!busy && last.role === "assistant" && last.followUps && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {last.followUps.map((f) => (
                    <button
                      key={f}
                      onClick={() => ask(f)}
                      className="min-h-9 rounded-full border border-line px-3 text-left text-[13px] text-muted transition-colors hover:border-ember/40 hover:text-ink"
                    >
                      {f}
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
              className="border-t border-line p-3"
              style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
            >
              <div className="flex items-center gap-2 rounded-full border border-line bg-bg/60 py-1 pr-1 pl-4 focus-within:border-ember/50">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={500}
                  placeholder="Ask about experience, projects, skills…"
                  className="min-w-0 flex-1 bg-transparent py-2 text-base text-ink outline-none placeholder:text-dim sm:text-sm"
                  aria-label="Your question"
                  enterKeyHint="send"
                />
                <button
                  type="submit"
                  disabled={busy || !input.trim()}
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-ember text-bg transition-opacity disabled:opacity-30"
                  aria-label="Send"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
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
