import { sanitizeProgress } from "@/lib/account";
import { currentUser, saveProgress } from "@/lib/server/accounts";
import { guarded, readJson, tooMany } from "@/lib/server/api";
import { allow } from "@/lib/server/rate-limit";

/** Saves the logged-in child's progress (the whole list of finished stories and chapters). */
export async function PUT(request: Request) {
  return guarded(async () => {
    if (!allow(request, "progress", 60)) return tooMany();
    const user = await currentUser();
    if (!user) return Response.json({ error: "Not logged in." }, { status: 401 });
    const p = sanitizeProgress(await readJson(request));
    if (!p) return Response.json({ error: "Invalid progress." }, { status: 400 });
    await saveProgress(user.key, p);
    return Response.json({ ok: true });
  });
}
