import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { STORIES } from "./ashtavakra";
import { STORIES_TE } from "./ashtavakra/stories.te";
import { CHAPTERS_TE } from "./ashtavakra/chapters.te";
import { CHAPTERS } from "./ashtavakra";
import { chapterDeck, storyDeck } from "../deck";
import { chapterTitle, storyTitle } from "../story-titles";
import { soundEffectsIn } from "../narration";
import { UPANISHAD_STORIES } from "./upanishads/stories";
import { UPANISHAD_STORIES_TE } from "./upanishads/stories.te";

const TE_DIR = join(__dirname, "../../content/ashtavakra/te");
const norm = (s: string) => s.replace(/\*+/g, "").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
const TE_SOURCE = norm(
  readdirSync(TE_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => readFileSync(join(TE_DIR, f), "utf8"))
    .join("\n")
);
const TELUGU = /[ఀ-౿]/;

describe("Telugu stories", () => {
  it("tells every story in Telugu", () => {
    expect(STORIES_TE.map((s) => s.id)).toEqual(STORIES.map((s) => s.id));
  });

  it("keeps every card, Grandpa face and sound effect of the English story", () => {
    for (const te of STORIES_TE) {
      const en = STORIES.find((s) => s.id === te.id)!;
      const [a, b] = [storyDeck(en), storyDeck(te, "te")];
      expect(b.cards.map((c) => `${c.body.type}:${c.mood}:${c.part}`), te.id).toEqual(a.cards.map((c) => `${c.body.type}:${c.mood}:${c.part}`));
      b.cards.forEach((c, i) => {
        if (c.body.type === "beat") expect(soundEffectsIn(c.speak).length, `${te.id} card ${i}`).toBe(soundEffectsIn(a.cards[i].speak).length);
      });
    }
  });

  it("has no untranslated English words left on a story card", () => {
    for (const te of STORIES_TE) {
      for (const c of storyDeck(te, "te").cards) if (c.speak.trim()) expect(c.speak, te.id).toMatch(TELUGU);
      for (const p of te.pages) expect(p.title, te.id).toMatch(TELUGU);
    }
  });

  it("copies the Telugu games word for word from the Telugu markdown", () => {
    const texts: string[] = [];
    for (const p of STORIES_TE.flatMap((s) => s.pages)) {
      if (p.kind === "riddle") p.riddles.forEach((r) => texts.push(r.question, ...r.answer.map((a) => a.replace(/^- /, ""))));
      if (p.kind === "ladder") p.steps.forEach((s) => texts.push(s.said, ...(s.more ? [s.more] : [])));
      if (p.kind === "lights") {
        p.lights.forEach((l) => texts.push(l.ask, l.answer));
        texts.push(p.finalAsk, p.finalAnswer, ...(p.after ?? []));
      }
    }
    expect(texts.length).toBeGreaterThan(20);
    for (const t of texts) expect(TE_SOURCE, t).toContain(norm(t).replace(/^"|"$/g, ""));
  });

  it("shows Telugu titles in lists, and English ones in English", () => {
    const en = STORIES[0];
    expect(storyTitle(en.id, "te", en).title).toMatch(TELUGU);
    expect(storyTitle(en.id, "en", en).title).toBe(en.title);
  });

  it("never uses a caste term", () => {
    expect(JSON.stringify(STORIES_TE)).not.toMatch(/చమార్|మాదిగ|chamar/i);
  });
});

describe("Telugu Gita chapters", () => {
  it("tells every chapter in Telugu", () => {
    expect(CHAPTERS_TE.map((c) => c.number)).toEqual(CHAPTERS.map((c) => c.number));
  });

  it("keeps every card and Grandpa face of the English chapter, and its verse numbers and Sanskrit", () => {
    for (const te of CHAPTERS_TE) {
      const en = CHAPTERS.find((c) => c.number === te.number)!;
      const [a, b] = [chapterDeck(en), chapterDeck(te, "te", en)];
      expect(b.cards.map((c) => `${c.body.type}:${c.mood}:${c.part}`), `ch ${te.number}`).toEqual(a.cards.map((c) => `${c.body.type}:${c.mood}:${c.part}`));
      expect(te.keyVerses.map((v) => [v.ref, v.speaker, v.sanskritIAST])).toEqual(en.keyVerses.map((v) => [v.ref, v.speaker, v.sanskritIAST]));
      for (const c of b.cards) if (c.speak.trim()) expect(c.speak, `ch ${te.number}`).toMatch(TELUGU);
      expect(chapterTitle(te.number, "te", en.title)).toBe(te.title);
    }
  });

  it("leaves the English chapters' spoken words exactly as recorded", () => {
    const en = CHAPTERS[0];
    expect(chapterDeck(en).cards[0].speak).toBe(`Chapter 1. ${en.title}. ${en.inOneLine}`);
  });
});

describe("Telugu Upanishad stories", () => {
  it("tells every Upanishad story in Telugu", () => {
    expect(UPANISHAD_STORIES_TE.map((s) => s.id)).toEqual(UPANISHAD_STORIES.map((s) => s.id));
  });

  it("keeps every card and Grandpa face of the English story, with no English left on a card", () => {
    for (const te of UPANISHAD_STORIES_TE) {
      const en = UPANISHAD_STORIES.find((s) => s.id === te.id)!;
      const [a, b] = [storyDeck(en), storyDeck(te, "te")];
      expect(b.cards.map((c) => `${c.body.type}:${c.mood}:${c.part}`), te.id).toEqual(a.cards.map((c) => `${c.body.type}:${c.mood}:${c.part}`));
      for (const c of b.cards) if (c.speak.trim()) expect(c.speak, te.id).toMatch(TELUGU);
      for (const p of te.pages) expect(p.title, te.id).toMatch(TELUGU);
      expect(storyTitle(te.id, "te", en).title).toBe(te.title);
    }
  });

  it("labels the minor Upanishads as later texts in Telugu too", () => {
    for (const te of UPANISHAD_STORIES_TE.filter((s) => s.sourceKind === "minor-upanishad")) expect(te.sourceBadge, te.id).toMatch(/తర్వాతి కాలపు/);
  });

  it("never uses a caste slur", () => {
    expect(JSON.stringify(UPANISHAD_STORIES_TE)).not.toMatch(/చమార్|మాదిగ/);
  });
});
