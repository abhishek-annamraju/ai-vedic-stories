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

/** What Grandpa says around a Gita chapter, in each language. */
const CHAPTER_SAYS: Record<Lang, {
  parts: string[];
  note: (c: Chapter) => string;
  welcome: (c: Chapter) => string;
  verse: (ref: string) => string;
  tryThis: string;
  end: string;
  endTitle?: string;
  endLine?: string;
}> = {
  en: {
    parts: ["Where we are", "The big idea", "Grandpa’s picture", "Think & try"],
    note: (c) => `Chapter ${c.number} · ${c.verseCount} verses · ${c.speaker} speaks${c.editionsDiffer ? " (editions differ)" : ""}`,
    welcome: (c) => `Chapter ${c.number}. ${c.title}. ${plain(c.inOneLine)}`,
    verse: (ref) => `Verse ${ref}.`,
    tryThis: "Try this.",
    end: "The end of this chapter. A lotus blooms on your path!",
  },
  te: {
    parts: ["మనం ఎక్కడున్నాం", "పెద్ద ఆలోచన", "తాతయ్య బొమ్మ", "ఆలోచించు, చేసి చూడు"],
    note: (c) => `${c.number}వ అధ్యాయం · ${c.verseCount} శ్లోకాలు · ${c.speaker === "Janaka" ? "జనకుడు" : "అష్టావక్రుడు"} చెబుతున్నాడు${c.editionsDiffer ? " (పుస్తకాల్లో తేడా ఉంది)" : ""}`,
    welcome: (c) => `${c.number}వ అధ్యాయం. ${c.title}. ${plain(c.inOneLine)}`,
    verse: (ref) => `శ్లోకం ${ref}.`,
    tryThis: "ఇది చేసి చూడు.",
    end: "శుభం! ఈ అధ్యాయం అయిపోయింది. నీ దారిలో ఒక తామర పువ్వు విరిసింది!",
    endTitle: "శుభం",
    endLine: "ఈ అధ్యాయం అయిపోయింది!",
  },
};

/**
 * A Gita chapter as a deck. For a translation, pass the English chapter too: Grandpa's faces and the way the
 * overview splits into cards follow the English, so every language has the same cards.
 */
export function chapterDeck(chapter: Chapter, lang: Lang = "en", english: Chapter = chapter): Deck {
  const say = CHAPTER_SAYS[lang];
  const cards: Card[] = [
    {
      body: { type: "cover", title: chapter.title, subtitle: chapter.inOneLine, note: say.note(chapter) },
      mood: "story-magic",
      part: 0,
      speak: say.welcome(chapter),
    },
    { body: { type: "beat", blocks: [chapter.whereWeAre], kind: "narration" }, mood: "geography", part: 0, speak: plain(chapter.whereWeAre) },
  ];
  let at = 0;
  splitBeats(english.overview).forEach((enBlocks, i) => {
    const blocks = chapter.overview.slice(at, (at += enBlocks.length));
    cards.push({ body: { type: "beat", blocks, kind: beatKind(blocks) }, mood: moodForTeaching(enBlocks, i), part: 1, speak: toSpeech(blocks) });
  });
  chapter.keyVerses.forEach((v, i) =>
    cards.push({
      body: { type: "verse", ref: v.ref, who: v.speaker, paraphrase: v.paraphrase, richards: v.richards, iast: v.sanskritIAST },
      mood: i % 2 ? "notes" : "quill",
      part: 1,
      speak: `${say.verse(v.ref)} ${v.paraphrase}`,
    })
  );
  cards.push(
    { body: { type: "picture", title: chapter.analogy.title, text: chapter.analogy.text, visual: chapter.analogy.visual }, mood: "painter", part: 2, speak: `${chapter.analogy.title}. ${plain(chapter.analogy.text)}` },
    { body: { type: "question", question: chapter.reflection.question, reveal: chapter.reflection.reveal }, mood: "pondering-idea", part: 3, speak: plain(chapter.reflection.question) },
    { body: { type: "try", title: chapter.practice.title, text: chapter.practice.text }, mood: "meditating", part: 3, speak: `${say.tryThis} ${chapter.practice.title}. ${plain(chapter.practice.text)}` },
    { body: { type: "end", title: say.endTitle, line: say.endLine }, mood: "namaste-wink", part: 3, speak: say.end }
  );
  const title = lang === "te" ? `${chapter.number}వ అధ్యాయం: ${chapter.title}` : `Chapter ${chapter.number}: ${chapter.title}`;
  return { title, lang, answerMood: "thumbs-up", parts: say.parts, cards };
}
