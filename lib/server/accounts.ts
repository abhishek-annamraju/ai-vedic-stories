import "server-only";
import { createHash, randomBytes, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { ensureTables, getPool } from "./db";
import { checkName, cleanName, formatCode, nameKey, randomCode, type SavedProgress, type StoryCode } from "@/lib/account";

const scrypt = promisify(scryptCb) as (pw: string, salt: Buffer, len: number) => Promise<Buffer>;

export const SESSION_COOKIE = "story_bag_session";
const MAX_FAILS = 5;
const LOCK_MINUTES = 15;

/* ---------------- codes ---------------- */

export async function hashCode(code: StoryCode): Promise<string> {
  const salt = randomBytes(16);
  const hash = await scrypt(formatCode(code), salt, 32);
  return `${salt.toString("hex")}:${hash.toString("hex")}`;
}

export async function verifyCode(code: StoryCode, stored: string): Promise<boolean> {
  const [saltHex, hashHex] = stored.split(":");
  if (!saltHex || !hashHex) return false;
  const hash = await scrypt(formatCode(code), Buffer.from(saltHex, "hex"), 32);
  const want = Buffer.from(hashHex, "hex");
  return want.length === hash.length && timingSafeEqual(want, hash);
}

/* ---------------- sessions ---------------- */

const sha = (t: string) => createHash("sha256").update(t).digest("hex");

async function startSession(key: string) {
  const token = randomBytes(32).toString("base64url");
  await getPool().query("insert into story_bag_sessions (token_hash, name_key) values ($1, $2)", [sha(token), key]);
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
}

export async function currentUser(): Promise<{ key: string; name: string } | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  await ensureTables();
  const r = await getPool().query(
    `select u.name_key, u.display_name from story_bag_sessions s join story_bag_users u using (name_key) where s.token_hash = $1`,
    [sha(token)]
  );
  return r.rowCount ? { key: r.rows[0].name_key, name: r.rows[0].display_name } : null;
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await getPool().query("delete from story_bag_sessions where token_hash = $1", [sha(token)]);
  jar.delete(SESSION_COOKIE);
}

/* ---------------- accounts ---------------- */

export async function isNameTaken(name: string): Promise<boolean> {
  await ensureTables();
  const r = await getPool().query("select 1 from story_bag_users where name_key = $1", [nameKey(name)]);
  return (r.rowCount ?? 0) > 0;
}

export type SignUpResult = { ok: true; name: string; code: StoryCode } | { ok: false; reason: string; taken?: boolean };

export async function signUp(raw: string): Promise<SignUpResult> {
  const problem = checkName(raw);
  if (problem) return { ok: false, reason: problem };
  await ensureTables();
  const name = cleanName(raw);
  const code = randomCode();
  // The primary key makes taken names impossible, even if two children try the same name at once.
  const r = await getPool().query(
    `insert into story_bag_users (name_key, display_name, code_hash) values ($1, $2, $3) on conflict (name_key) do nothing`,
    [nameKey(name), name, await hashCode(code)]
  );
  if (!r.rowCount) return { ok: false, reason: "Someone already has that name. Try another one!", taken: true };
  await startSession(nameKey(name));
  return { ok: true, name, code };
}

export type LogInResult = { ok: true; name: string } | { ok: false; reason: string };

export async function logIn(rawName: string, code: StoryCode): Promise<LogInResult> {
  await ensureTables();
  const key = nameKey(rawName);
  const nope = { ok: false as const, reason: "Hmm, that name and code don’t match. Try again!" };
  const r = await getPool().query(
    "select display_name, code_hash, failed_attempts, locked_until from story_bag_users where name_key = $1",
    [key]
  );
  if (!r.rowCount) return nope;
  const u = r.rows[0];
  if (u.locked_until && new Date(u.locked_until) > new Date())
    return { ok: false, reason: `Too many tries! Take a little break and try again in ${LOCK_MINUTES} minutes.` };
  if (!(await verifyCode(code, u.code_hash))) {
    const fails = u.failed_attempts + 1;
    const lock = fails >= MAX_FAILS;
    await getPool().query(
      `update story_bag_users set failed_attempts = $2,
         locked_until = case when $3 then now() + make_interval(mins => $4) else null end
       where name_key = $1`,
      [key, lock ? 0 : fails, lock, LOCK_MINUTES]
    );
    return nope;
  }
  await getPool().query("update story_bag_users set failed_attempts = 0, locked_until = null where name_key = $1", [key]);
  await startSession(key);
  return { ok: true, name: u.display_name };
}

/* ---------------- progress ---------------- */

export async function loadProgress(key: string): Promise<SavedProgress> {
  const r = await getPool().query("select stories_done, chapters_done from story_bag_progress where name_key = $1", [key]);
  return r.rowCount ? { storiesDone: r.rows[0].stories_done, chaptersDone: r.rows[0].chapters_done } : { storiesDone: [], chaptersDone: [] };
}

export async function saveProgress(key: string, p: SavedProgress) {
  await getPool().query(
    `insert into story_bag_progress (name_key, stories_done, chapters_done, updated_at) values ($1, $2, $3, now())
     on conflict (name_key) do update set stories_done = excluded.stories_done, chapters_done = excluded.chapters_done, updated_at = now()`,
    [key, p.storiesDone, p.chaptersDone]
  );
}
