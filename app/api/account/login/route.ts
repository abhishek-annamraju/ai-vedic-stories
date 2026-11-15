import { logIn } from "@/lib/server/accounts";
import { guarded, readJson, tooMany } from "@/lib/server/api";
import { allow } from "@/lib/server/rate-limit";

export async function POST(request: Request) {
  return guarded(async () => {
    // Story names are guessable words, so keep tries per visitor low to stop someone fishing through names.
    if (!allow(request, "login", 8)) return tooMany();
    const body = await readJson(request);
    const name = typeof body?.name === "string" ? body.name : "";
    if (!name.trim()) return Response.json({ error: "Type your story name." }, { status: 400 });
    const r = await logIn(name);
    if (!r.ok) return Response.json({ error: r.reason }, { status: 401 });
    return Response.json({ name: r.name });
  });
}
