import type { Beat, Chapter, RichText, Story, StoryPage, VisualSpec } from "@/lib/content/types";
import type { GrandpaMood } from "@/lib/grandpa";
import { moodForTeaching, splitBeats, beatKind } from "@/lib/content/beats";
import { toSpeech } from "@/lib/speech";
import type { Lang } from "@/lib/i18n";

/**
 * Everything Grandpa tells — a story or a Gita chapter — becomes one deck of cards. Each card knows
 * Grandpa's face and which part of the tale it belongs to.
 */

export type CardBody =
  | { type: "cover"; title: string; subtitle: string; note?: string }
  | { type: "beat"; blocks: RichText; kind: Beat["kind"] }
  | { type: "game"; page: StoryPage }
  | { type: "verse"; ref: string; who: string; paraphrase: string; richards?: string; iast?: string }
  | { type: "picture"; title: string; text: string; visual: VisualSpec }
  | { type: "question"; question: string; reveal: string }
  | { type: "moral"; title: string; items: string[] }
  | { type: "try"; title: string; text: string }
  /** title/line: how the story ends in its own language ("The End" when missing). */
  | { type: "end"; title?: string; line?: string };

export interface Card {
  body: CardBody;
  mood: GrandpaMood;
  /** Index of the part this card belongs to, for the dots and the little "Part 2 of 4" label. */
  part: number;
  speak: string;
}

export interface Deck {
  title: string;
  /** The language the story is told in (the card's lang attribute and Grandpa's voice). */
  lang: Lang;
  /** Grandpa's face once he has answered the "Grandpa asks you" card. */
  answerMood: GrandpaMood;
  parts: string[];
  cards: Card[];
}

const plain = (s: string) => toSpeech([s]);

/** What Grandpa says around a story, in each language. ("Katha Kanchiki, manam intiki" is how Telugu stories end.) */
const SAYS: Record<Lang, { welcome: (title: string, subtitle: string) => string; teachesTitle: string; end: string; endTitle?: string; endLine?: string }> = {
  en: {
    welcome: (t, s) => `Come, sit close, my dear… This is the story of ${t}. ${s}.`,
    teachesTitle: "What this story teaches",
    end: "The end. A lotus blooms on your path!",
  },
  te: {
    welcome: (t, s) => `రండి, దగ్గరగా కూర్చోండి నా బంగారాలూ… ఇది "${t}" కథ. ${s}.`,
    teachesTitle: "ఈ కథ ఏం నేర్పిస్తుంది",
    end: "శుభం! కథ కంచికి, మనం ఇంటికి! నీ దారిలో ఒక తామర పువ్వు విరిసింది!",
    endTitle: "శుభం",
    endLine: "కథ కంచికి, మనం ఇంటికి!",
  },
};

export function storyDeck(story: Story, lang: Lang = "en"): Deck {
  const say = SAYS[lang];
  const cards: Card[] = [
    {
      body: { type: "cover", title: story.title, subtitle: story.subtitle, note: story.sourceBadge },
      mood: "tell-dramatic",
      part: 0,
      speak: say.welcome(story.title, story.subtitle),
    },
  ];
  story.pages.forEach((p, i) => {
    if (p.kind === "text") {
      p.beats.forEach((b) => cards.push({ body: { type: "beat", blocks: b.blocks, kind: b.kind }, mood: b.mood, part: i, speak: toSpeech(b.blocks) }));
    } else {
      cards.push({ body: { type: "game", page: p }, mood: p.grandpa ?? "attention", part: i, speak: p.title });
    }
  });
  const end = story.pages.length - 1;
  cards.push(
    { body: { type: "question", question: story.reflection.question, reveal: story.reflection.reveal }, mood: "pondering-idea", part: end, speak: plain(story.reflection.question) },
    { body: { type: "moral", title: say.teachesTitle, items: story.teaches }, mood: "seedling", part: end, speak: `${say.teachesTitle}. ${toSpeech(story.teaches)}` },
    { body: { type: "end", title: say.endTitle, line: say.endLine }, mood: "kite", part: end, speak: say.end }
  );
  return { title: story.title, lang, answerMood: "idea", parts: story.pages.map((p) => p.title), cards };
}

export function chapterDeck(chapter: Chapter): Deck {
  const parts = ["Where we are", "The big idea", "Grandpa’s picture", "Think & try"];
  const cards: Card[] = [
    {
      body: { type: "cover", title: chapter.title, subtitle: chapter.inOneLine, note: `Chapter ${chapter.number} · ${chapter.verseCount} verses · ${chapter.speaker} speaks${chapter.editionsDiffer ? " (editions differ)" : ""}` },
      mood: "story-magic",
      part: 0,
      speak: `Chapter ${chapter.number}. ${chapter.title}. ${plain(chapter.inOneLine)}`,
    },
    { body: { type: "beat", blocks: [chapter.whereWeAre], kind: "narration" }, mood: "geography", part: 0, speak: plain(chapter.whereWeAre) },
  ];
  splitBeats(chapter.overview).forEach((blocks, i) =>
    cards.push({ body: { type: "beat", blocks, kind: beatKind(blocks) }, mood: moodForTeaching(blocks, i), part: 1, speak: toSpeech(blocks) })
  );
  chapter.keyVerses.forEach((v, i) =>
    cards.push({
      body: { type: "verse", ref: v.ref, who: v.speaker, paraphrase: v.paraphrase, richards: v.richards, iast: v.sanskritIAST },
      mood: i % 2 ? "notes" : "quill",
      part: 1,
      speak: `Verse ${v.ref}. ${v.paraphrase}`,
    })
  );
  cards.push(
    { body: { type: "picture", title: chapter.analogy.title, text: chapter.analogy.text, visual: chapter.analogy.visual }, mood: "painter", part: 2, speak: `${chapter.analogy.title}. ${plain(chapter.analogy.text)}` },
    { body: { type: "question", question: chapter.reflection.question, reveal: chapter.reflection.reveal }, mood: "pondering-idea", part: 3, speak: plain(chapter.reflection.question) },
    { body: { type: "try", title: chapter.practice.title, text: chapter.practice.text }, mood: "meditating", part: 3, speak: `Try this. ${chapter.practice.title}. ${plain(chapter.practice.text)}` },
    { body: { type: "end" }, mood: "namaste-wink", part: 3, speak: "The end of this chapter. A lotus blooms on your path!" }
  );
  return { title: `Chapter ${chapter.number}: ${chapter.title}`, lang: "en", answerMood: "thumbs-up", parts, cards };
}
