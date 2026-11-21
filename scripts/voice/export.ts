/**
 * Lists every line Grandpa says aloud — each card of every story and chapter, plus his answers to the
 * "Grandpa asks you" questions — with its mood, acting directions and clip id.
 *
 * usage: npx tsx scripts/voice/export.ts > scripts/voice/narration.json
 */
import { CHAPTERS, STORIES } from "../../lib/content/ashtavakra";
import { STORIES_TE } from "../../lib/content/ashtavakra/stories.te";
import { CHAPTERS_TE } from "../../lib/content/ashtavakra/chapters.te";
import { UPANISHAD_STORIES } from "../../lib/content/upanishads/stories";
import { UPANISHAD_STORIES_TE } from "../../lib/content/upanishads/stories.te";
import { chapterDeck, storyDeck } from "../../lib/deck";
import { clipId, narrationInstructions, spokenText } from "../../lib/narration";
import { toSpeech } from "../../lib/speech";

const decks = [
  ...STORIES.map((s) => storyDeck(s)),
  ...STORIES_TE.map((s) => storyDeck(s, "te")),
  ...CHAPTERS.map((c) => chapterDeck(c)),
  ...UPANISHAD_STORIES.map((s) => storyDeck(s)),
  ...UPANISHAD_STORIES_TE.map((s) => storyDeck(s, "te")),
  ...CHAPTERS_TE.map((c) => chapterDeck(c, "te", CHAPTERS.find((e) => e.number === c.number))),
];
const lines = new Map<string, { id: string; text: string; instructions: string }>();
for (const d of decks) {
  for (const c of d.cards) {
    const add = (text: string, mood: Parameters<typeof clipId>[1]) => {
      if (!text.trim()) return;
      const id = clipId(text, mood);
      lines.set(id, { id, text: spokenText(text), instructions: narrationInstructions(mood, text) });
    };
    add(c.speak, c.mood);
    if (c.body.type === "question") add(toSpeech([c.body.reveal]), d.answerMood);
  }
}
const all = [...lines.values()];
process.stderr.write(`${all.length} clips, ${all.reduce((n, l) => n + l.text.length, 0)} characters\n`);
process.stdout.write(JSON.stringify(all, null, 1) + "\n");
