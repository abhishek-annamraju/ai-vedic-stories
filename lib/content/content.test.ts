import { describe, expect, it } from "vitest";
import { CHAPTERS, GLOSSARY, QUIZ, STORIES, TOTAL_VERSES, searchGlossary } from "./ashtavakra";
import { JOURNEY, nextStop, neighbours } from "../journey";

describe("Ashtavakra Gita chapters", () => {
  it("has 20 chapters numbered 1–20 with the canonical verse counts (298 total)", () => {
    expect(CHAPTERS.map((c) => c.number)).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));
    expect(CHAPTERS.map((c) => c.verseCount)).toEqual([20, 25, 14, 6, 4, 4, 5, 4, 8, 8, 8, 8, 7, 4, 20, 11, 20, 100, 8, 14]);
    expect(TOTAL_VERSES).toBe(298);
  });

  it("assigns speakers per the Sanskrit text and flags chapters 4 and 6", () => {
    const janaka = CHAPTERS.filter((c) => c.speaker === "Janaka").map((c) => c.number);
    expect(janaka).toEqual([2, 4, 6, 7, 12, 13, 14, 19, 20]);
    expect(CHAPTERS.filter((c) => c.editionsDiffer).map((c) => c.number)).toEqual([4, 6]);
  });

  it("keeps every key verse inside its chapter and spoken by the chapter's speaker", () => {
    for (const c of CHAPTERS) {
      for (const v of c.keyVerses) {
        const [ch, verse] = v.ref.split(".").map(Number);
        expect(ch).toBe(c.number);
        expect(verse).toBeGreaterThanOrEqual(1);
        expect(verse).toBeLessThanOrEqual(c.verseCount);
        expect(v.speaker).toBe(c.speaker);
      }
    }
  });
});

describe("stories", () => {
  it("labels every later-tradition story as not in the Mahabharata", () => {
    for (const s of STORIES.filter((s) => s.sourceKind === "later-tradition")) {
      expect(s.versionNotes?.some((n) => n.includes("not in the Mahabharata"))).toBe(true);
    }
  });

  it("has unique ids, at least one page, a reflection and a source", () => {
    expect(new Set(STORIES.map((s) => s.id)).size).toBe(STORIES.length);
    for (const s of STORIES) {
      expect(s.pages.length).toBeGreaterThan(0);
      expect(s.reflection.question && s.reflection.reveal).toBeTruthy();
      expect(s.sources.length).toBeGreaterThan(0);
    }
  });

  it("never uses the caste slur (uses leather-workers / cobblers instead)", () => {
    const text = JSON.stringify(STORIES).toLowerCase();
    expect(text).not.toMatch(/chamar/);
  });

  it("climbs the counting debate in order from 1 to 13", () => {
    const ladder = STORIES.flatMap((s) => s.pages).find((p) => p.kind === "ladder");
    expect(ladder && ladder.kind === "ladder" && ladder.steps.map((s) => s.n)).toEqual(
      Array.from({ length: 13 }, (_, i) => i + 1)
    );
  });
});

describe("quiz & glossary", () => {
  it("every quiz answer index points at a real option", () => {
    for (const q of QUIZ) {
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(q.options.length);
    }
  });

  it("glossary search ignores diacritics and case", () => {
    expect(searchGlossary("atman").map((t) => t.term)).toContain("Atman");
    expect(searchGlossary("SAMSARA").map((t) => t.iast)).toContain("Saṃsāra");
    expect(searchGlossary("rajju").length).toBe(1);
    expect(searchGlossary("").length).toBe(GLOSSARY.length);
  });
});

describe("journey", () => {
  it("runs the stories first, then all 20 chapters", () => {
    expect(JOURNEY).toHaveLength(STORIES.length + 20);
    expect(JOURNEY[0].kind).toBe("story");
    expect(JOURNEY[JOURNEY.length - 1]).toMatchObject({ kind: "chapter", number: 20 });
  });

  it("points to the first unfinished stop, without locking anything", () => {
    expect(nextStop([], [])?.href).toBe(JOURNEY[0].href);
    expect(nextStop(STORIES.map((s) => s.id), [])?.href).toBe("/ashtavakra/chapters/1");
    expect(nextStop(STORIES.map((s) => s.id), CHAPTERS.map((c) => c.number))).toBeNull();
  });

  it("links the last story to chapter 1", () => {
    const last = STORIES[STORIES.length - 1];
    expect(neighbours(`/ashtavakra/stories/${last.id}`).next?.href).toBe("/ashtavakra/chapters/1");
  });
});
