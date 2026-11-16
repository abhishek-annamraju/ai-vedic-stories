import type { Chapter } from "../types";
import WORDS from "./generated/chapters.te.json";
import { CHAPTERS } from "./chapters";

/** A translated chapter's words (generated/chapters.<lang>.json). */
export interface ChapterWords {
  number: number;
  title: string;
  inOneLine: string;
  whereWeAre: string;
  overview: string[];
  keyVerses: { ref: string; paraphrase: string }[];
  analogy: { title: string; text: string };
  reflection: { question: string; reveal: string };
  practice: { title: string; text: string };
}

/**
 * Lays a translation's words over the English chapter: verse numbers, speakers, Sanskrit, Richards' wording and
 * the picture game come from English, so nothing about the teaching's sources changes with the language.
 */
export function translateChapter(en: Chapter, w: ChapterWords): Chapter {
  if (w.overview.length !== en.overview.length) throw new Error(`Chapter ${en.number}: translation has ${w.overview.length} overview paragraphs, English has ${en.overview.length}`);
  if (w.keyVerses.map((v) => v.ref).join() !== en.keyVerses.map((v) => v.ref).join()) throw new Error(`Chapter ${en.number}: key verses differ from English`);
  return {
    ...en,
    title: w.title,
    inOneLine: w.inOneLine,
    whereWeAre: w.whereWeAre,
    overview: w.overview,
    keyVerses: en.keyVerses.map((v, i) => ({ ...v, paraphrase: w.keyVerses[i].paraphrase })),
    analogy: { ...en.analogy, title: w.analogy.title, text: w.analogy.text },
    reflection: w.reflection,
    practice: w.practice,
  };
}

/** The Gita chapters in Telugu (server only: each page sends just its own chapter). */
export const CHAPTERS_TE: Chapter[] = CHAPTERS.flatMap((en) => {
  const w = (WORDS as ChapterWords[]).find((x) => x.number === en.number);
  return w ? [translateChapter(en, w)] : [];
});

export function getChapterTe(n: number) {
  return CHAPTERS_TE.find((c) => c.number === n);
}
