import "server-only";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, tokenMatches } from "@/lib/admin-auth";
import { ensureTables, getPool, hasDatabase } from "./db";
import { STORIES } from "@/lib/content/ashtavakra";
import { UPANISHAD_STORIES } from "@/lib/content/upanishads/stories";

export const adminConfigured = () => Boolean(process.env.ADMIN_PASSKEY && process.env.ADMIN_PASSKEY.length >= 8);

export async function isAdmin() {
  return tokenMatches((await cookies()).get(ADMIN_COOKIE)?.value, process.env.ADMIN_PASSKEY);
}

export interface AdminUser {
  name: string;
  joined: string;
  lastSeen: string | null;
  visits: number;
  devices: number;
  lastSaved: string | null;
  stories: number;
  upanishads: number;
  chapters: number;
}

export interface AdminStats {
  users: AdminUser[];
  totals: { users: number; activeToday: number; active7: number; active30: number; new7: number; lotuses: number };
  topStories: { title: string; count: number }[];
}

const GROVE = new Set(STORIES.map((s) => s.id));
const UPANISHADS = new Set(UPANISHAD_STORIES.map((s) => s.id));
const TITLES = new Map([...STORIES, ...UPANISHAD_STORIES].map((s) => [s.id, s.title]));
const iso = (d: Date | null) => (d ? new Date(d).toISOString() : null);

/** Everyone with a story bag and how they use it. Only story names and lotuses exist to show — no personal details. */
export async function adminStats(): Promise<AdminStats | null> {
  if (!hasDatabase()) return null;
  await ensureTables();
  const r = await getPool().query(
    `select u.display_name, u.created_at, u.last_seen_at, u.visits,
            (select count(*) from story_bag_sessions s where s.name_key = u.name_key) as devices,
            p.updated_at, coalesce(p.stories_done, '{}') as stories_done, coalesce(p.chapters_done, '{}') as chapters_done
       from story_bag_users u left join story_bag_progress p using (name_key)
      order by greatest(u.last_seen_at, p.updated_at, u.created_at) desc nulls last`
  );
  const now = Date.now();
  const day = 86_400_000;
  const users: AdminUser[] = r.rows.map((row) => {
    const done: string[] = row.stories_done;
    return {
      name: row.display_name,
      joined: iso(row.created_at)!,
      lastSeen: iso(row.last_seen_at),
      visits: row.visits,
      devices: Number(row.devices),
      lastSaved: iso(row.updated_at),
      stories: done.filter((id) => GROVE.has(id)).length,
      upanishads: done.filter((id) => UPANISHADS.has(id)).length,
      chapters: (row.chapters_done as number[]).length,
    };
  });
  const seen = (u: AdminUser) => Math.max(...[u.lastSeen, u.lastSaved, u.joined].filter(Boolean).map((d) => Date.parse(d!)));
  const counts = new Map<string, number>();
  for (const row of r.rows) for (const id of row.stories_done as string[]) counts.set(id, (counts.get(id) ?? 0) + 1);
  return {
    users,
    totals: {
      users: users.length,
      activeToday: users.filter((u) => now - seen(u) < day).length,
      active7: users.filter((u) => now - seen(u) < 7 * day).length,
      active30: users.filter((u) => now - seen(u) < 30 * day).length,
      new7: users.filter((u) => now - Date.parse(u.joined) < 7 * day).length,
      lotuses: users.reduce((n, u) => n + u.stories + u.upanishads + u.chapters, 0),
    },
    topStories: [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([id, count]) => ({ title: TITLES.get(id) ?? id, count })),
  };
}
