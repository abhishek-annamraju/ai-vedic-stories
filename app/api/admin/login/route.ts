import { cookies } from "next/headers";
import { ADMIN_COOKIE, adminToken, passkeyMatches } from "@/lib/admin-auth";
import { allow } from "@/lib/server/rate-limit";
import { readJson } from "@/lib/server/api";

/** Unlocks /admin for 12 hours with the ADMIN_PASSKEY. Slow on purpose: 5 tries a minute, 20 an hour. */
export async function POST(request: Request) {
  const passkey = process.env.ADMIN_PASSKEY;
  if (!passkey || passkey.length < 8) return Response.json({ error: "The admin page isn’t set up: add ADMIN_PASSKEY (8+ characters) on the server." }, { status: 503 });
  if (!allow(request, "admin-min", 5) || !allow(request, "admin-hour", 20, 3_600_000)) return Response.json({ error: "Too many tries. Wait a little and try again." }, { status: 429 });
  const body = await readJson(request);
  if (!passkeyMatches(typeof body?.passkey === "string" ? body.passkey : "", passkey)) return Response.json({ error: "That passkey isn’t right." }, { status: 401 });
  (await cookies()).set(ADMIN_COOKIE, adminToken(passkey), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return Response.json({ ok: true });
}
