import type { Lang } from "./i18n";
import TE from "./content/ashtavakra/generated/story-titles.te.json";

/** Story titles in each language — small enough for lists and links (the full stories load per page). */
const TITLES: Partial<Record<Lang, Record<string, { title: string; subtitle: string }>>> = { te: TE };

export function storyTitle(id: string, lang: Lang, english: { title: string; subtitle: string }) {
  return TITLES[lang]?.[id] ?? english;
}
