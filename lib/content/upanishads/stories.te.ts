import type { Story } from "../types";
import type { StoryWords } from "../story-builder";
import WORDS from "./generated/stories.te.json";
import { RAW_UPANISHAD_STORIES, buildUpanishadStory } from "./stories";

/** The Upanishad stories in Telugu (content/upanishads/te/), laid over the English structure. Server only. */
export const UPANISHAD_STORIES_TE: Story[] = RAW_UPANISHAD_STORIES.flatMap((raw) => {
  const words = (WORDS as StoryWords[]).find((w) => w.id === raw.id);
  return words ? [buildUpanishadStory(raw, words)] : [];
});

export function getUpanishadStoryTe(id: string) {
  return UPANISHAD_STORIES_TE.find((s) => s.id === id);
}
