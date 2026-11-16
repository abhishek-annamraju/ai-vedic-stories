import type { Story } from "../types";
import WORDS from "./generated/stories.te.json";
import { RAW_STORIES, buildStory, type StoryWords } from "./stories";
import { INTERACTIVE_TE } from "./interactive.te";

/**
 * The stories in Telugu: words from content/ashtavakra/te/*.md, everything else (Grandpa's faces, beats,
 * sources) from the English story. Imported on the server only, so the reader downloads just the story it opens.
 */
export const STORIES_TE: Story[] = RAW_STORIES.flatMap((raw) => {
  const words = (WORDS as StoryWords[]).find((w) => w.id === raw.id);
  return words ? [buildStory(raw, words, INTERACTIVE_TE)] : [];
});

export function getStoryTe(id: string) {
  return STORIES_TE.find((s) => s.id === id);
}
