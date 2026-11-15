import { parseCode } from "@/lib/account";
import { logIn } from "@/lib/server/accounts";
import { guarded, readJson, tooMany } from "@/lib/server/api";
import { allow } from "@/lib/server/rate-limit";

export async function POST(request: Request) {
  return guarded(async () => {
    if (!allow(request, "login", 10)) return tooMany();
    const body = await readJson(request);
    const code = parseCode(typeof body?.code === "string" ? body.code : "");
    const name = typeof body?.name === "string" ? body.name : "";
    if (!code || !name) return Response.json({ error: "Type your name and your code, like “mango 42”." }, { status: 400 });
    const r = await logIn(name, code);
    if (!r.ok) return Response.json({ error: r.reason }, { status: 401 });
    return Response.json({ name: r.name });
  });
}
