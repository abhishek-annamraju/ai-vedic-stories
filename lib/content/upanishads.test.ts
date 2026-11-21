import { describe, expect, it } from "vitest";
import { UPANISHAD_STORIES } from "./upanishads/stories";
import { UPANISHAD_SECTIONS } from "./upanishads/sections";
import { COLLECTIONS } from "./collections";
import { storyDeck } from "../deck";
import { GRANDPA_MOODS } from "../grandpa";

const text = (id: string) => JSON.stringify(UPANISHAD_STORIES.find((s) => s.id === id)?.pages);

describe("Stories from the Upanishads", () => {
  it("has all 57 stories, in the retelling order U01–U57", () => {
    expect(UPANISHAD_STORIES).toHaveLength(57);
    expect(UPANISHAD_STORIES.map((s) => s.id.slice(0, 3))).toEqual(Array.from({ length: 57 }, (_, i) => `u${String(i + 1).padStart(2, "0")}`));
  });

  it("shows where every story comes from, and labels the minor Upanishads as later texts", () => {
    for (const s of UPANISHAD_STORIES) {
      expect(s.sources.length, s.id).toBeGreaterThan(1);
      if (s.sourceKind === "minor-upanishad") expect(s.sourceBadge, s.id).toMatch(/^Minor Upanishad — later text · /);
      else expect(s.sourceBadge, s.id).toMatch(/^From the \w+ Upanishad · /);
    }
    expect(UPANISHAD_STORIES.filter((s) => s.sourceKind === "minor-upanishad").map((s) => s.id.slice(0, 3))).toEqual(
      Array.from({ length: 15 }, (_, i) => `u${43 + i}`)
    );
  });

  it("gives every card a real Grandpa sticker", () => {
    const moods = new Set<string>(GRANDPA_MOODS);
    for (const s of UPANISHAD_STORIES) for (const c of storyDeck(s).cards) expect(moods.has(c.mood), `${s.id} ${c.mood}`).toBe(true);
  });

  it("applies the retellings' own notes for children", () => {
    expect(text("u07-nachiketa")).not.toMatch(/beautiful companions/);
    expect(text("u15-raikva")).not.toMatch(/daughter|young woman/);
    expect(text("u02-the-fifteen-day-fast")).toMatch(/not advice/);
    expect(text("u06-the-way-home")).toMatch(/nobody should ever try it/);
    expect(text("u38-dogs-chant")).toMatch(/joke from long ago/);
    expect(text("u16-ushasti")).toMatch(/dramatic way of saying/);
    expect(JSON.stringify(UPANISHAD_STORIES)).not.toMatch(/\[verify\]|For the app/);
  });

  it("groups every story into exactly one section of the path", () => {
    const covered = UPANISHAD_SECTIONS.flatMap((s) => Array.from({ length: s.to - s.from + 1 }, (_, i) => s.from + i));
    expect(covered).toEqual(Array.from({ length: 57 }, (_, i) => i + 1));
  });

  it("is open on the shelf, with its own path", () => {
    expect(COLLECTIONS.find((c) => c.slug === "upanishads")).toMatchObject({ available: true, href: "/me#upanishads" });
  });
});
