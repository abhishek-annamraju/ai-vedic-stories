import type { Lang } from "./i18n";
import TE from "./content/ashtavakra/generated/story-titles.te.json";
import CH_TE from "./content/ashtavakra/generated/chapter-titles.te.json";
import U_TE from "./content/upanishads/generated/story-titles.te.json";

/** Story titles in each language — small enough for lists and links (the full stories load per page). */
const TITLES: Partial<Record<Lang, Record<string, { title: string; subtitle: string }>>> = { te: { ...TE, ...U_TE } };

export function storyTitle(id: string, lang: Lang, english: { title: string; subtitle: string }) {
  return TITLES[lang]?.[id] ?? english;
}

const CHAPTER_TITLES: Partial<Record<Lang, Record<string, string>>> = { te: CH_TE };

/** A Gita chapter's title in the reader's language. */
export function chapterTitle(n: number, lang: Lang, english: string) {
  return CHAPTER_TITLES[lang]?.[String(n)] ?? english;
}
