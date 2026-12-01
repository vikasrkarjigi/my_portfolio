import Anthropic from "@anthropic-ai/sdk";
import { systemPrompt } from "@/lib/chat/system-prompt";

// Only reached when the in-browser rule engine can't answer. Without an API key
// the site still works; the client shows its "ask Vikas directly" reply.

const MODEL = process.env.CHAT_MODEL ?? "claude-opus-5-5";
// Server-side refusal fallback is only accepted on these models.
const FALLBACK_MODELS = new Set(["claude-opus-5-5", "claude-opus-5", "claude-fable-5-1", "claude-sonnet-5-5"]);

const MAX_INPUT = 500;
const MAX_TURNS = 6;
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 20;
const hits = new Map<string, { n: number; reset: number }>();

function limited(ip: string) {
  const now = Date.now();
  const h = hits.get(ip);
  if (!h || h.reset < now) {
    hits.set(ip, { n: 1, reset: now + WINDOW_MS });
    return false;
  }
  h.n += 1;
  return h.n > MAX_PER_WINDOW;
}

type Turn = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ text: null, error: "not_configured" });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anon";
  if (limited(ip)) return Response.json({ error: "rate_limited" }, { status: 429 });

  let turns: Turn[];
  try {
    const body = (await req.json()) as { messages?: unknown };
    if (!Array.isArray(body.messages)) throw new Error();
    turns = body.messages
      .filter(
        (m): m is Turn =>
          !!m &&
          typeof m === "object" &&
          ((m as Turn).role === "user" || (m as Turn).role === "assistant") &&
          typeof (m as Turn).content === "string",
      )
      .slice(-MAX_TURNS)
      .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_INPUT) }));
    while (turns.length && turns[0].role !== "user") turns.shift();
    if (!turns.length || turns[turns.length - 1].role !== "user") throw new Error();
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }

  const client = new Anthropic();
  try {
    const response = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 2048,
      output_config: { effort: "low" },
      cache_control: { type: "ephemeral" },
      system: systemPrompt,
      messages: turns,
      ...(FALLBACK_MODELS.has(MODEL) ? { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" as const } : {}),
    });

    if (response.stop_reason === "refusal") {
      return Response.json({ text: null });
    }
    const text = response.content
      .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
      .map((b) => b.text)
      .join("")
      .replace(/—|–/g, ", ")
      .trim();
    return Response.json({ text: text || null });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      return Response.json({ error: "rate_limited" }, { status: 429 });
    }
    if (error instanceof Anthropic.APIError) {
      console.error(`chat: API error ${error.status}`, error.message);
      return Response.json({ error: "upstream" }, { status: 502 });
    }
    console.error("chat: unexpected error", error);
    return Response.json({ error: "upstream" }, { status: 502 });
  }
}
