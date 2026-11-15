import { currentUser, loadProgress } from "@/lib/server/accounts";
import { hasDatabase } from "@/lib/server/db";
import { guarded } from "@/lib/server/api";

/** Who is logged in on this device, and their saved progress. */
export async function GET() {
  if (!hasDatabase()) return Response.json({ enabled: false, user: null });
  return guarded(async () => {
    const user = await currentUser();
    if (!user) return Response.json({ enabled: true, user: null });
    return Response.json({ enabled: true, user: { name: user.name }, progress: await loadProgress(user.key) });
  });
}
