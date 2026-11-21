import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/**
 * The /admin passkey. It lives only in the ADMIN_PASSKEY environment variable; the browser gets a signed cookie
 * derived from it (so changing the passkey logs every admin out), never the passkey itself.
 */
export const ADMIN_COOKIE = "story_bag_admin";

const sha = (s: string) => createHash("sha256").update(s).digest();

/** The configured passkey, any length; surrounding spaces or a stray newline from the hosting dashboard are ignored. */
export function configuredPasskey(raw: string | undefined) {
  const k = raw?.trim();
  return k ? k : undefined;
}

/** Constant-time check of a typed passkey. With no passkey configured, nothing matches. */
export function passkeyMatches(typed: string, configured: string | undefined) {
  const key = configuredPasskey(configured);
  if (!key || typeof typed !== "string") return false;
  return timingSafeEqual(sha(typed.trim()), sha(key));
}

/** The cookie value that proves an admin logged in with the current passkey. */
export function adminToken(configured: string | undefined) {
  return createHmac("sha256", configuredPasskey(configured) ?? "").update("grandpas-story-bag-admin-v1").digest("base64url");
}

export function tokenMatches(cookie: string | undefined, configured: string | undefined) {
  if (!cookie || !configuredPasskey(configured)) return false;
  const want = Buffer.from(adminToken(configured));
  const got = Buffer.from(cookie);
  return got.length === want.length && timingSafeEqual(got, want);
}
