import type { Beat, CharacterId, Chapter, RichText, SceneId, Story, StoryPage, VisualSpec } from "@/lib/content/types";
import type { GrandpaMood } from "@/lib/grandpa";
import { moodForTeaching, splitBeats, beatKind } from "@/lib/content/beats";
import { toSpeech } from "@/lib/speech";

/**
 * Everything Grandpa tells — a story or a Gita chapter — becomes one deck of cards. Each card knows
 * Grandpa's face, which part of the tale it belongs to, and what Grandpa is imagining (the thought-bubble scene).
 */

export interface Imagined {
  scene: SceneId;
  cast: CharacterId[];
  speaker?: CharacterId;
}

export type CardBody =
  | { type: "cover"; title: string; subtitle: string; note?: string }
  | { type: "beat"; blocks: RichText; kind: Beat["kind"] }
  | { type: "game"; page: StoryPage }
  | { type: "verse"; ref: string; who: string; paraphrase: string; richards?: string; iast?: string }
  | { type: "picture"; title: string; text: string; visual: VisualSpec }
  | { type: "question"; question: string; reveal: string }
  | { type: "moral"; title: string; items: string[] }
  | { type: "try"; title: string; text: string }
  | { type: "end" };

export interface Card {
  body: CardBody;
  mood: GrandpaMood;
  /** Index of the part this card belongs to, for the dots and the little "Part 2 of 4" label. */
  part: number;
  imagine: Imagined;
  speak: string;
}

export interface Deck {
  title: string;
  /** Grandpa's face once he has answered the "Grandpa asks you" card. */
  answerMood: GrandpaMood;
  parts: string[];
  cards: Card[];
}

const plain = (s: string) => toSpeech([s]);

export function storyDeck(story: Story): Deck {
  const first = story.pages[0];
  const last = story.pages[story.pages.length - 1];
  const cards: Card[] = [
    {
      body: { type: "cover", title: story.title, subtitle: story.subtitle, note: story.sourceKind === "later-tradition" ? "A story told by later teachers" : story.sourceBadge },
      mood: "tell-dramatic",
      part: 0,
      imagine: { scene: first.scene, cast: first.cast, speaker: first.speaker },
      speak: `${story.title}. ${story.subtitle}.`,
    },
  ];
  story.pages.forEach((p, i) => {
    const imagine = { scene: p.scene, cast: p.cast, speaker: p.speaker };
    if (p.kind === "text") {
      p.beats.forEach((b) => cards.push({ body: { type: "beat", blocks: b.blocks, kind: b.kind }, mood: b.mood, part: i, imagine, speak: toSpeech(b.blocks) }));
    } else {
      cards.push({ body: { type: "game", page: p }, mood: p.grandpa ?? "attention", part: i, imagine, speak: p.title });
    }
  });
  const endImagine = { scene: last.scene, cast: last.cast };
  const end = story.pages.length - 1;
  cards.push(
    { body: { type: "question", question: story.reflection.question, reveal: story.reflection.reveal }, mood: "pondering-idea", part: end, imagine: endImagine, speak: plain(story.reflection.question) },
    { body: { type: "moral", title: "What this story teaches", items: story.teaches }, mood: "seedling", part: end, imagine: endImagine, speak: `What this story teaches. ${toSpeech(story.teaches)}` },
    { body: { type: "end" }, mood: "kite", part: end, imagine: endImagine, speak: "The end. A lotus blooms on your path!" }
  );
  return { title: story.title, answerMood: "idea", parts: story.pages.map((p) => p.title), cards };
}

export function chapterDeck(chapter: Chapter): Deck {
  const speaker: CharacterId = chapter.speaker === "Janaka" ? "janaka" : "ashtavakra";
  const listener: CharacterId = speaker === "janaka" ? "ashtavakra" : "janaka";
  const talk: Imagined = { scene: "ashram", cast: [listener, speaker], speaker };
  const parts = ["Where we are", "The big idea", "Grandpa’s picture", "Think & try"];
  const cards: Card[] = [
    {
      body: { type: "cover", title: chapter.title, subtitle: chapter.inOneLine, note: `Chapter ${chapter.number} · ${chapter.verseCount} verses · ${chapter.speaker} speaks${chapter.editionsDiffer ? " (editions differ)" : ""}` },
      mood: "story-magic",
      part: 0,
      imagine: talk,
      speak: `Chapter ${chapter.number}. ${chapter.title}. ${plain(chapter.inOneLine)}`,
    },
    { body: { type: "beat", blocks: [chapter.whereWeAre], kind: "narration" }, mood: "geography", part: 0, imagine: talk, speak: plain(chapter.whereWeAre) },
  ];
  splitBeats(chapter.overview).forEach((blocks, i) =>
    cards.push({ body: { type: "beat", blocks, kind: beatKind(blocks) }, mood: moodForTeaching(blocks, i), part: 1, imagine: talk, speak: toSpeech(blocks) })
  );
  chapter.keyVerses.forEach((v, i) =>
    cards.push({
      body: { type: "verse", ref: v.ref, who: v.speaker, paraphrase: v.paraphrase, richards: v.richards, iast: v.sanskritIAST },
      mood: i % 2 ? "notes" : "quill",
      part: 1,
      imagine: { ...talk, speaker: v.speaker === "Janaka" ? "janaka" : "ashtavakra" },
      speak: `Verse ${v.ref}. ${v.paraphrase}`,
    })
  );
  cards.push(
    { body: { type: "picture", title: chapter.analogy.title, text: chapter.analogy.text, visual: chapter.analogy.visual }, mood: "painter", part: 2, imagine: talk, speak: `${chapter.analogy.title}. ${plain(chapter.analogy.text)}` },
    { body: { type: "question", question: chapter.reflection.question, reveal: chapter.reflection.reveal }, mood: "pondering-idea", part: 3, imagine: talk, speak: plain(chapter.reflection.question) },
    { body: { type: "try", title: chapter.practice.title, text: chapter.practice.text }, mood: "meditating", part: 3, imagine: talk, speak: `Try this. ${chapter.practice.title}. ${plain(chapter.practice.text)}` },
    { body: { type: "end" }, mood: "namaste-wink", part: 3, imagine: talk, speak: "The end of this chapter. A lotus blooms on your path!" }
  );
  return { title: `Chapter ${chapter.number}: ${chapter.title}`, answerMood: "thumbs-up", parts, cards };
}
