import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { UPANISHAD_PLAN } from "./upanishads/plan";
import { COLLECTIONS } from "./collections";

const ORDER = readFileSync(join(__dirname, "../../content/upanishads/research/04-retelling-order-misattributions-caveats.md"), "utf8");
// The research's own notes for us (e.g. "(links to the Ashtavakra app)") aren't part of a title.
const norm = (s: string) => s.replace(/\s*\(links to the Ashtavakra app\)/, "").replace(/[“”]/g, '"').replace(/[‘’]/g, "'").trim();

describe("Upanishad stories (coming next)", () => {
  it("lists the planned stories exactly as in the research's retelling order", () => {
    const rows = [...ORDER.matchAll(/^\| (\d+) \| (.+?) \| (.+?) \|$/gm)].map((m) => ({ n: Number(m[1]), title: norm(m[2]), source: norm(m[3]) }));
    expect(rows).toHaveLength(28);
    expect(UPANISHAD_PLAN.map((s) => ({ n: s.n, title: norm(s.title), source: norm(s.source) }))).toEqual(rows);
  });

  it("has every planned title in Telugu", () => {
    for (const s of UPANISHAD_PLAN) expect(s.te.title + s.te.source, s.title).toMatch(/[ఀ-౿]/);
  });

  it("is on the shelf, not yet open", () => {
    const u = COLLECTIONS.find((c) => c.slug === "upanishads");
    expect(u?.available).toBe(false);
    expect(u?.te?.title).toBe("ఉపనిషత్తుల కథలు");
  });
});
