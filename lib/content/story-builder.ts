import type { Source, Story, StoryPage } from "./types";
import type { GrandpaMood } from "../grandpa";
import { beatKind, splitBeats } from "./beats";

/** A collection's stories as `npm run content` writes them (generated/stories.json). */
export interface RawStory {
  id: string;
  title: string;
  subtitle: string;
  sourceKind: string;
  sourceBadge: string;
  readingTime: string;
  pages: { title: string; body: string[] }[];
  reflection: { question: string; reveal: string };
  teaches: string[];
  versionNotes: string[];
}

/** What a collection layers on its words: sources, Grandpa's faces (per page and per beat) and any games. */
export interface StoryConfig {
  sources: Record<string, Source[]>;
  pageMoods: Record<string, GrandpaMood[]>;
  beatMoods: Record<string, GrandpaMood[][]>;
  interactive?: Record<string, Record<number, StoryPage | null>>;
  /** Join short "…said:" lead-ins with the paragraph they introduce (collections cut after this rule). */
  leadIns?: boolean;
}

/** A translation's words (generated/stories.<lang>.json): same pages and paragraphs as the English story. */
export interface StoryWords {
  id: string;
  title: string;
  subtitle: string;
  sourceBadge: string;
  pages: { title: string; body: string[] }[];
  reflection: { question: string; reveal: string };
  teaches: string[];
}

/** Translated interactive pages, by story id and page index (null = folded into another page, as in English). */
export type InteractivePages = Record<string, Record<number, StoryPage | null>>;

const opensWith = (b: string) =>
  b.startsWith("- ") ? "list" : b.startsWith("> ") ? "callout" : /^["“]/.test(b.replace(/^\*+/, "")) ? "quote" : "text";

/**
 * Builds a story. With a translation, Grandpa's faces, beats, sources and interactive pages keep the English
 * structure exactly — paragraph i of a page is card-for-card the same moment in every language.
 */
export function makeStoryBuilder(cfg: StoryConfig) {
  const { leadIns } = cfg;
  return function buildStory(raw: RawStory, words?: StoryWords, interactive?: InteractivePages): Story {
    const sources = cfg.sources[raw.id];
    if (!sources) throw new Error(`No sources for story ${raw.id}`);
    const overrides = cfg.interactive?.[raw.id] ?? {};
    const pages: StoryPage[] = [];
    const moods = cfg.pageMoods[raw.id];
    if (!moods || moods.length !== raw.pages.length) throw new Error(`Grandpa moods don't match pages for ${raw.id}`);
    if (words && words.teaches.length !== raw.teaches.length)
      throw new Error(`${raw.id}: translation teaches ${words.teaches.length} things, English ${raw.teaches.length}`);
    if (words && words.pages.length !== raw.pages.length)
      throw new Error(`${raw.id}: translation has ${words.pages.length} pages, English has ${raw.pages.length}`);
    raw.pages.forEach((p, i) => {
      if (i in overrides) {
        const o = words ? interactive?.[raw.id]?.[i] : overrides[i];
        if (words && o === undefined) throw new Error(`${raw.id} page ${i + 1}: missing translated interactive page`);
        if (o) pages.push({ ...o, grandpa: moods[i] });
        return;
      }
      const chunks = splitBeats(p.body, { leadIns });
      const beatMoods = cfg.beatMoods[raw.id]?.[i] ?? [];
      if (beatMoods.length !== chunks.length)
        throw new Error(`${raw.id} page ${i + 1}: ${chunks.length} beats but ${beatMoods.length} moods`);
      let title = p.title;
      let body = p.body;
      let blocks = chunks;
      if (words) {
        const t = words.pages[i];
        if (t.body.length !== p.body.length)
          throw new Error(`${raw.id} page ${i + 1}: translation has ${t.body.length} paragraphs, English has ${p.body.length}`);
        t.body.forEach((b, k) => {
          if (opensWith(b) !== opensWith(p.body[k]))
            throw new Error(
              `${raw.id} page ${i + 1} paragraph ${k + 1}: translation is a ${opensWith(b)}, English is a ${opensWith(p.body[k])}`,
            );
        });
        let at = 0;
        blocks = chunks.map((c) => t.body.slice(at, (at += c.length)));
        title = t.title;
        body = t.body;
      }
      const beats = blocks.map((b, n) => ({ blocks: b, mood: beatMoods[n], kind: beatKind(b) }));
      pages.push({ kind: "text", title, body, beats, grandpa: moods[i] });
    });
    return {
      id: raw.id,
      title: words?.title ?? raw.title,
      subtitle: words?.subtitle ?? raw.subtitle,
      sourceKind: raw.sourceKind as Story["sourceKind"],
      sourceBadge: words?.sourceBadge ?? raw.sourceBadge,
      readingTime: raw.readingTime,
      pages,
      reflection: words?.reflection ?? raw.reflection,
      teaches: words?.teaches ?? raw.teaches,
      versionNotes: raw.versionNotes,
      sources,
    };
  };
}
