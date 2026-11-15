import { endSession } from "@/lib/server/accounts";
import { guarded } from "@/lib/server/api";

export async function POST() {
  return guarded(async () => {
    await endSession();
    return Response.json({ ok: true });
  });
}
