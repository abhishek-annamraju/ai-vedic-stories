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
  it("every mood points at a real high-resolution sticker, and every sticker file is used", () => {
    const files = readdirSync(join(ROOT, "public/grandpa")).filter((f) => f.endsWith(".webp")).sort();
    const srcs = new Set(Object.values(GRANDPA).map((g) => g.src.replace("/grandpa/", "")));
    expect([...srcs].sort()).toEqual(files);
    for (const f of files) expect(f).toMatch(/^h1[567]-\d\d\.webp$/);
  });

  it("uses every single mood somewhere in the app (not counting the sticker book)", () => {
    const code = [...sourceFiles(join(ROOT, "app")), ...sourceFiles(join(ROOT, "components")), ...sourceFiles(join(ROOT, "lib"))]
      .filter((p) => !p.endsWith("lib/grandpa.ts") && !p.endsWith("StickerBook.tsx"))
      .map((p) => readFileSync(p, "utf8"))
      .join("\n");
    const unused = GRANDPA_MOODS.filter((m) => !code.includes(`"${m}"`));
    expect(unused).toEqual([]);
  });

  it("every mood has a Telugu caption written in Telugu letters", () => {
    const missing = GRANDPA_MOODS.filter((m) => {
      const te: string = GRANDPA[m].te;
      return !te.trim() || !/[\u0C00-\u0C7F]/.test(te);
    });
    expect(missing).toEqual([]);
  });
});
