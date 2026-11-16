import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { STORIES } from "./ashtavakra";
import { STORIES_TE } from "./ashtavakra/stories.te";
import { storyDeck } from "../deck";
import { storyTitle } from "../story-titles";
import { soundEffectsIn } from "../narration";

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
