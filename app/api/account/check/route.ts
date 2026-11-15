import { checkName } from "@/lib/account";
import { isNameTaken } from "@/lib/server/accounts";
import { guarded, tooMany } from "@/lib/server/api";
import { allow } from "@/lib/server/rate-limit";

/** Is this username free? Used while the child types. */
export async function GET(request: Request) {
  return guarded(async () => {
    if (!allow(request, "check", 40)) return tooMany();
    const name = new URL(request.url).searchParams.get("name") ?? "";
    const problem = checkName(name);
    if (problem) return Response.json({ available: false, reason: problem });
    const taken = await isNameTaken(name);
    return Response.json(taken ? { available: false, reason: "Someone already has that name. Try another one!" } : { available: true });
  });
}
