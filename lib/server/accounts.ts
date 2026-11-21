import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { ensureTables, getPool } from "./db";
import { checkName, cleanName, nameKey, type SavedProgress } from "@/lib/account";

export const SESSION_COOKIE = "story_bag_session";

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
  if (!r.rowCount) return null;
  const key = r.rows[0].name_key;
  // Usage for the admin page: when this story bag was last opened, and how many visits (a visit = 30 quiet minutes apart).
  await getPool().query(
    `update story_bag_users set visits = visits + case when last_seen_at is null or last_seen_at < now() - interval '30 minutes' then 1 else 0 end,
       last_seen_at = now() where name_key = $1`,
    [key]
  );
  return { key, name: r.rows[0].display_name };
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

export type SignUpResult = { ok: true; name: string } | { ok: false; reason: string; taken?: boolean };

export async function signUp(raw: string): Promise<SignUpResult> {
  const problem = checkName(raw);
  if (problem) return { ok: false, reason: problem };
  await ensureTables();
  const name = cleanName(raw);
  // The primary key makes taken names impossible, even if two children try the same name at once.
  // (code_hash is left empty: story names alone open a story bag.)
  const r = await getPool().query(
    `insert into story_bag_users (name_key, display_name, code_hash) values ($1, $2, '') on conflict (name_key) do nothing`,
    [nameKey(name), name]
  );
  if (!r.rowCount) return { ok: false, reason: "Someone already has that name. Try another one!", taken: true };
  await startSession(nameKey(name));
  return { ok: true, name };
}

export type LogInResult = { ok: true; name: string } | { ok: false; reason: string };

/** Opens a story bag with just its story name. */
export async function logIn(rawName: string): Promise<LogInResult> {
  await ensureTables();
  const key = nameKey(rawName);
  if (!key) return { ok: false, reason: "Type your story name." };
  const r = await getPool().query("select display_name from story_bag_users where name_key = $1", [key]);
  if (!r.rowCount) return { ok: false, reason: "Grandpa can’t find that story name. Check the spelling, or make a new one!" };
  await startSession(key);
  return { ok: true, name: r.rows[0].display_name };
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
