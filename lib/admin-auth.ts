import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/**
 * The /admin passkey. It lives only in the ADMIN_PASSKEY environment variable; the browser gets a signed cookie
 * derived from it (so changing the passkey logs every admin out), never the passkey itself.
 */
export const ADMIN_COOKIE = "story_bag_admin";

const sha = (s: string) => createHash("sha256").update(s).digest();

/** Constant-time check of a typed passkey. A missing or very short configured passkey never matches. */
export function passkeyMatches(typed: string, configured: string | undefined) {
  if (!configured || configured.length < 8 || typeof typed !== "string") return false;
  return timingSafeEqual(sha(typed), sha(configured));
}

/** The cookie value that proves an admin logged in with the current passkey. */
export function adminToken(configured: string) {
  return createHmac("sha256", configured).update("grandpas-story-bag-admin-v1").digest("base64url");
}

export function tokenMatches(cookie: string | undefined, configured: string | undefined) {
  if (!cookie || !configured || configured.length < 8) return false;
  const want = Buffer.from(adminToken(configured));
  const got = Buffer.from(cookie);
  return got.length === want.length && timingSafeEqual(got, want);
}
