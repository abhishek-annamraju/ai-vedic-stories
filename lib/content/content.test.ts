import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { CHAPTERS, GLOSSARY, QUIZ, STORIES, TOTAL_VERSES, searchGlossary } from "./ashtavakra";
import { RICHARDS } from "./ashtavakra/chapters";
import { JOURNEY, nextStop, neighbours } from "../journey";

const MD_DIR = join(__dirname, "../../content/ashtavakra");
const MARKDOWN = readdirSync(MD_DIR)
  .filter((f) => f.endsWith(".md"))
  .map((f) => readFileSync(join(MD_DIR, f), "utf8"))
  .join("\n");
/** Compare text ignoring markdown emphasis and curly/straight quote differences. */
const norm = (s: string) => s.replace(/\*+/g, "").replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/\s+/g, " ").trim();
const SOURCE = norm(MARKDOWN);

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

  it("keeps every key verse inside its chapter; only 1.1 is spoken by someone else (Janaka asks)", () => {
    for (const c of CHAPTERS) {
      expect(c.keyVerses.length).toBeGreaterThan(0);
      for (const v of c.keyVerses) {
        const [ch, verse] = v.ref.split(".").map(Number);
        expect(ch).toBe(c.number);
        expect(verse).toBeLessThanOrEqual(c.verseCount);
        expect(v.paraphrase.length).toBeGreaterThan(10);
        if (v.ref !== "1.1") expect(v.speaker).toBe(c.speaker);
      }
    }
    expect(CHAPTERS[0].keyVerses[0]).toMatchObject({ ref: "1.1", speaker: "Janaka" });
  });

  it("chapter 18 shows its 12 key verses", () => {
    expect(CHAPTERS[17].keyVerses).toHaveLength(12);
  });

  it("only attaches Richards excerpts to verses that are key verses", () => {
    const refs = new Set(CHAPTERS.flatMap((c) => c.keyVerses.map((v) => v.ref)));
    for (const ref of Object.keys(RICHARDS)) expect(refs.has(ref), ref).toBe(true);
  });

  it("carries chapter text over from the markdown unchanged", () => {
    for (const c of CHAPTERS) {
      for (const t of [c.inOneLine, c.whereWeAre, c.reflection.question, c.reflection.reveal, c.practice.text, c.analogy.text, ...c.keyVerses.map((v) => v.paraphrase)]) {
        expect(SOURCE, `ch ${c.number}: ${t.slice(0, 40)}`).toContain(norm(t));
      }
    }
  });
});

describe("stories", () => {
  it("has the 13 stories in order", () => {
    expect(STORIES.map((s) => s.id.slice(0, 3))).toEqual(Array.from({ length: 13 }, (_, i) => `s${String(i + 1).padStart(2, "0")}`));
  });

  it("labels every later-tradition story with the required badge", () => {
    for (const s of STORIES.filter((s) => s.sourceKind === "later-tradition")) {
      expect(s.sourceBadge).toBe("Later teaching tale — not in the Mahabharata");
    }
  });

  it("has pages, a reflection, lessons and a source for every story", () => {
    for (const s of STORIES) {
      expect(s.pages.length).toBeGreaterThan(1);
      expect(s.reflection.question && s.reflection.reveal).toBeTruthy();
      expect(s.teaches.length).toBeGreaterThan(0);
      expect(s.sources.length).toBeGreaterThan(0);
    }
  });

  it("copies the interactive pages (riddles, counting, lights) word for word from the markdown", () => {
    const texts: string[] = [];
    for (const p of STORIES.flatMap((s) => s.pages)) {
      if (p.kind === "riddle") p.riddles.forEach((r) => texts.push(r.question, ...r.answer.map((a) => a.replace(/^- /, ""))));
      if (p.kind === "ladder") p.steps.forEach((s) => texts.push(s.said));
      if (p.kind === "lights") {
        p.lights.forEach((l) => texts.push(l.ask, l.answer));
        texts.push(p.finalAsk, p.finalAnswer, ...(p.after ?? []));
      }
    }
    expect(texts.length).toBeGreaterThan(20);
    for (const t of texts) expect(SOURCE, t).toContain(norm(t).replace(/^"|"$/g, ""));
  });

  it("climbs the counting debate from 1 to 12 (thirteen is told on the next page)", () => {
    const ladder = STORIES.flatMap((s) => s.pages).find((p) => p.kind === "ladder");
    expect(ladder && ladder.kind === "ladder" && ladder.steps.map((s) => s.n)).toEqual(Array.from({ length: 12 }, (_, i) => i + 1));
  });

  it("never uses the caste slur (uses leather-workers / cobblers instead)", () => {
    expect(JSON.stringify(STORIES).toLowerCase()).not.toMatch(/chamar/);
  });
});

describe("quiz & glossary", () => {
  it("every quiz answer index points at a real option, and every story link exists", () => {
    for (const q of QUIZ) {
      expect(q.answer).toBeGreaterThanOrEqual(0);
      expect(q.answer).toBeLessThan(q.options.length);
      if (q.link) expect(JOURNEY.some((s) => s.href === q.link!.href), q.link.href).toBe(true);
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
