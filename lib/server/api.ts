import "server-only";
import { hasDatabase } from "./db";

export const notSetUp = () =>
  Response.json({ error: "Saving progress isn’t switched on yet. Your lotuses are still saved on this device." }, { status: 503 });

export const tooMany = () => Response.json({ error: "Whoa, slow down! Try again in a minute." }, { status: 429 });

export async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const b = await request.json();
    return b && typeof b === "object" ? (b as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export async function guarded(fn: () => Promise<Response>): Promise<Response> {
  if (!hasDatabase()) return notSetUp();
  try {
    return await fn();
  } catch {
    console.error("story-bag account: database error");
    return Response.json({ error: "Grandpa’s notebook is stuck. Please try again." }, { status: 500 });
  }
}
