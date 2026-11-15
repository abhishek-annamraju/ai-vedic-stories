import "server-only";

/** Small in-memory, per-instance limiter keyed by visitor IP (never logged or stored). */
const buckets = new Map<string, number[]>();

export function allow(request: Request, scope: string, max: number, windowMs = 60_000) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const key = `${scope}:${ip}`;
  const now = Date.now();
  const recent = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  const ok = recent.length < max;
  if (ok) recent.push(now);
  buckets.set(key, recent);
  if (buckets.size > 10_000) buckets.clear();
  return ok;
}
