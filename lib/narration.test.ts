import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { CHAPTERS, STORIES } from "./content/ashtavakra";
import { chapterDeck, storyDeck } from "./deck";
import { clipId, spokenText } from "./narration";
import { toSpeech } from "./speech";

const exported: { id: string; text: string }[] = JSON.parse(readFileSync(join(__dirname, "../scripts/voice/narration.json"), "utf8"));

describe("Grandpa's recorded voice", () => {
  it("has an up-to-date recording list (run `npx tsx scripts/voice/export.ts > scripts/voice/narration.json` after editing stories)", () => {
    const ids = new Set(exported.map((e) => e.id));
    for (const d of [...STORIES.map(storyDeck), ...CHAPTERS.map(chapterDeck)]) {
      for (const c of d.cards) {
        expect(ids.has(clipId(c.speak, c.mood)), c.speak.slice(0, 50)).toBe(true);
        if (c.body.type === "question") expect(ids.has(clipId(toSpeech([c.body.reveal]), d.answerMood))).toBe(true);
      }
    }
  });

  it("says Indian names the Indian way, but only in what's sent to the voice", () => {
    expect(spokenText("Ashtavakra met Uddalaka in Mithila.")).toBe("Ashtaa-vakra met Uddaa-laka in Mithi-laa.");
    expect(spokenText("A Bandit")).toBe("A Bandit");
  });

  it("never sends markdown to the voice", () => {
    for (const e of exported) expect(e.text, e.text.slice(0, 40)).not.toMatch(/\*\*/);
  });
});
