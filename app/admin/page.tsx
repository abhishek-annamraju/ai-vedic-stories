import type { Metadata } from "next";
import { connection } from "next/server";
import { Grandpa } from "@/components/grandpa/Grandpa";
import { AdminLogin, AdminLogout } from "@/components/admin/AdminLogin";
import { adminConfigured, adminStats, isAdmin, type AdminUser } from "@/lib/server/admin";
import { hasDatabase } from "@/lib/server/db";

export const metadata: Metadata = { title: "Admin — Grandpa’s Story Bag", robots: { index: false, follow: false } };

const DAY = 86_400_000;
function ago(iso: string | null) {
  if (!iso) return "—";
  const ms = Date.now() - Date.parse(iso);
  if (ms < 60_000) return "just now";
  if (ms < 3_600_000) return `${Math.round(ms / 60_000)} min ago`;
  if (ms < DAY) return `${Math.round(ms / 3_600_000)} h ago`;
  if (ms < 60 * DAY) return `${Math.round(ms / DAY)} days ago`;
  return new Date(iso).toISOString().slice(0, 10);
}
const lastActive = (u: AdminUser) => [u.lastSeen, u.lastSaved].filter(Boolean).sort().at(-1) ?? null;

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="card p-4 text-center">
      <p className="font-display text-3xl font-extrabold">{value}</p>
      <p className="text-sm font-bold text-muted">{label}</p>
    </div>
  );
}

/** For the app's owner: who has a story bag and how they use it. Locked behind ADMIN_PASSKEY; never linked or indexed. */
export default async function AdminPage() {
  // Always render on request: the passkey, the login cookie and the numbers are all request-time.
  await connection();
  const header = (
    <header className="flex flex-wrap items-center justify-between gap-3">
      <h1 className="flex items-center gap-2 font-display text-3xl font-extrabold">
        <Grandpa mood="laptop" size={56} decorative /> Admin
      </h1>
    </header>
  );
  if (!adminConfigured())
    return (
      <div className="mx-auto max-w-xl px-4 py-8" lang="en">
        {header}
        <p className="card mt-6 p-5">
          The admin page isn’t set up yet. Add an <code>ADMIN_PASSKEY</code> environment variable (any passkey you like) on the
          server, then redeploy. On Vercel, make sure it is switched on for the environment you are viewing (Production and/or
          Preview).
        </p>
      </div>
    );
  if (!(await isAdmin()))
    return (
      <div className="mx-auto max-w-md px-4 py-8" lang="en">
        {header}
        <AdminLogin />
      </div>
    );

  const stats = hasDatabase() ? await adminStats() : null;
  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8" lang="en">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {header}
        <AdminLogout />
      </div>
      {!stats ? (
        <p className="card p-5">
          No database is connected (<code>DATABASE_URL</code>), so there are no saved story bags to show. Progress stays on each device.
        </p>
      ) : (
        <>
          <section aria-label="Totals" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            <Stat label="story bags" value={stats.totals.users} />
            <Stat label="active today" value={stats.totals.activeToday} />
            <Stat label="active 7 days" value={stats.totals.active7} />
            <Stat label="active 30 days" value={stats.totals.active30} />
            <Stat label="new this week" value={stats.totals.new7} />
            <Stat label="lotuses bloomed" value={stats.totals.lotuses} />
          </section>

          <section className="card overflow-hidden">
            <h2 className="px-5 pt-4 font-display text-xl font-extrabold">Users</h2>
            <p className="px-5 text-sm text-muted">
              Most recently active first. A visit counts once per 30 minutes; devices are the places this story bag is logged in.
            </p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[46rem] text-left text-sm">
                <thead className="bg-surface-2 font-bold">
                  <tr>
                    <th className="px-4 py-2">Story name</th>
                    <th className="px-4 py-2">Last active</th>
                    <th className="px-4 py-2">Visits</th>
                    <th className="px-4 py-2">Devices</th>
                    <th className="px-4 py-2">Ashtavakra stories</th>
                    <th className="px-4 py-2">Gita chapters</th>
                    <th className="px-4 py-2">Upanishad stories</th>
                    <th className="px-4 py-2">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.users.map((u) => (
                    <tr key={u.name} className="border-t-2 border-border">
                      <td className="px-4 py-2 font-bold">{u.name}</td>
                      <td className="px-4 py-2">{ago(lastActive(u))}</td>
                      <td className="px-4 py-2">{u.visits}</td>
                      <td className="px-4 py-2">{u.devices}</td>
                      <td className="px-4 py-2">{u.stories}/18</td>
                      <td className="px-4 py-2">{u.chapters}/20</td>
                      <td className="px-4 py-2">{u.upanishads}/57</td>
                      <td className="px-4 py-2">{ago(u.joined)}</td>
                    </tr>
                  ))}
                  {stats.users.length === 0 && (
                    <tr>
                      <td colSpan={8} className="px-4 py-6 text-center text-muted">
                        No story bags yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className="card p-5">
            <h2 className="font-display text-xl font-extrabold">Most finished stories</h2>
            {stats.topStories.length ? (
              <ol className="mt-2 list-decimal space-y-1 pl-6">
                {stats.topStories.map((s) => (
                  <li key={s.title}>
                    {s.title} — <strong>{s.count}</strong>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-2 text-muted">No stories finished yet.</p>
            )}
            <p className="mt-3 text-sm text-muted">
              Only story names and lotuses are stored. Ask Grandpa questions are never logged, so they aren’t counted here.
            </p>
          </section>
        </>
      )}
    </div>
  );
}
