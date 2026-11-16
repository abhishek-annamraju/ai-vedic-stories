import Anthropic from "@anthropic-ai/sdk";
import { askGrandpa, fixedReply, sanitizeInput } from "@/lib/ask-grandpa";

let client: Anthropic | null = null;
function getClient() {
  if (!client) client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  return client;
}

/**
 * A small per-visitor rate limit (in memory, per server instance): enough to stop a stuck button or a
 * bored afternoon from running up the bill. Visitors are keyed by IP only for the minute window and the
 * IP is never logged or stored anywhere else.
 */
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, number[]>();
function allowed(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return true;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  const input = sanitizeInput(body);
  if (!input) return Response.json({ error: "Please ask a short question about the stories." }, { status: 400 });

  const lang = input.lang;
  if (!process.env.ANTHROPIC_API_KEY) return Response.json(fixedReply("napping", lang));

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!allowed(ip)) return Response.json(fixedReply("busy", lang), { status: 429 });

  try {
    const reply = await askGrandpa(input, getClient().beta.messages);
    return Response.json(reply);
  } catch (error) {
    // Never log the child's question — only the kind of failure.
    if (error instanceof Anthropic.RateLimitError) return Response.json(fixedReply("busy", lang), { status: 429 });
    if (error instanceof Anthropic.AuthenticationError) {
      console.error("ask-grandpa: authentication failed");
      return Response.json(fixedReply("napping", lang));
    }
    if (error instanceof Anthropic.APIError) console.error(`ask-grandpa: API error ${error.status}`);
    else console.error("ask-grandpa: unexpected error");
    return Response.json(fixedReply("error", lang), { status: 502 });
  }
}
