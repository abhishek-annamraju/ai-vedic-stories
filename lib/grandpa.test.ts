import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { GRANDPA, GRANDPA_MOODS } from "./grandpa";

const ROOT = join(__dirname, "..");

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return f === "generated" ? [] : sourceFiles(p);
    return /\.(ts|tsx)$/.test(f) && !f.endsWith(".test.ts") ? [p] : [];
  });
}

describe("Grandpa stickers", () => {
  it("registers every sticker cut from the three sheets (24 + 38 + 35)", () => {
    const files = readdirSync(join(ROOT, "public/grandpa")).filter((f) => f.endsWith(".webp")).sort();
    expect(files).toHaveLength(97);
    expect(Object.values(GRANDPA).map((g) => g.src.replace("/grandpa/", "")).sort()).toEqual(files);
    expect(files.filter((f) => f.startsWith("s1-"))).toHaveLength(24);
    expect(files.filter((f) => f.startsWith("s2-"))).toHaveLength(38);
    expect(files.filter((f) => f.startsWith("s3-"))).toHaveLength(35);
  });

  it("uses every single mood somewhere in the app (not counting the sticker book)", () => {
    const code = [...sourceFiles(join(ROOT, "app")), ...sourceFiles(join(ROOT, "components")), ...sourceFiles(join(ROOT, "lib"))]
      .filter((p) => !p.endsWith("lib/grandpa.ts") && !p.endsWith("StickerBook.tsx"))
      .map((p) => readFileSync(p, "utf8"))
      .join("\n");
    const unused = GRANDPA_MOODS.filter((m) => !code.includes(`"${m}"`));
    expect(unused).toEqual([]);
  });
});
