import { NAME_WORDS, funName, nameKey } from "@/lib/account";
import { guarded, tooMany } from "@/lib/server/api";
import { ensureTables, getPool } from "@/lib/server/db";
import { allow } from "@/lib/server/rate-limit";

/** Three one-word names that nobody has taken yet. */
export async function GET(request: Request) {
  return guarded(async () => {
    if (!allow(request, "suggest", 30)) return tooMany();
    await ensureTables();
    const words = NAME_WORDS.map((w) => nameKey(w));
    const r = await getPool().query("select name_key from story_bag_users where name_key = any($1)", [words]);
    const taken = new Set<string>(r.rows.map((x) => x.name_key));
    const names: string[] = [];
    for (let i = 0; names.length < 3 && i < 50; i++) {
      const n = funName(Math.random, new Set([...taken, ...names.map(nameKey)]));
      if (!names.includes(n)) names.push(n);
    }
    if (names.some((n) => /\d$/.test(n))) {
      // Numbered names might be taken too; double-check them.
      const r2 = await getPool().query("select name_key from story_bag_users where name_key = any($1)", [names.map(nameKey)]);
      const t2 = new Set(r2.rows.map((x) => x.name_key));
      return Response.json({ names: names.filter((n) => !t2.has(nameKey(n))) });
    }
    return Response.json({ names });
  });
}
