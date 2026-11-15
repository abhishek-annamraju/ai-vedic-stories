import { signUp } from "@/lib/server/accounts";
import { guarded, readJson, tooMany } from "@/lib/server/api";
import { allow } from "@/lib/server/rate-limit";

export async function POST(request: Request) {
  return guarded(async () => {
    if (!allow(request, "signup", 5)) return tooMany();
    const body = await readJson(request);
    const r = await signUp(typeof body?.name === "string" ? body.name : "");
    if (!r.ok) return Response.json({ error: r.reason, taken: r.taken ?? false }, { status: r.taken ? 409 : 400 });
    return Response.json({ name: r.name, code: r.code });
  });
}
