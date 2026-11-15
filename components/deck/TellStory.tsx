"use client";

import { useCallback, useMemo } from "react";
import type { Chapter, Story } from "@/lib/content/types";
import { chapterDeck, storyDeck } from "@/lib/deck";
import { CHAPTERS, STORIES } from "@/lib/content/ashtavakra";
import { useProgress } from "@/lib/progress-store";
import { useHasMounted } from "@/lib/useHasMounted";
import { StoryDeck } from "./StoryDeck";

type Next = { href: string; title: string } | undefined;

export function TellStory({ story, next }: { story: Story; next: Next }) {
  const deck = useMemo(() => storyDeck(story), [story]);
  const mounted = useHasMounted();
  const done = useProgress((s) => s.storiesDone.includes(story.id));
  const completeStory = useProgress((s) => s.completeStory);
  const onComplete = useCallback(() => completeStory(story.id, story.title, STORIES.length), [completeStory, story]);
  return <StoryDeck deck={deck} next={next} completed={mounted && done} onComplete={onComplete} />;
}

export function TellChapter({ chapter, next }: { chapter: Chapter; next: Next }) {
  const deck = useMemo(() => chapterDeck(chapter), [chapter]);
  const mounted = useHasMounted();
  const done = useProgress((s) => s.chaptersDone.includes(chapter.number));
  const completeChapter = useProgress((s) => s.completeChapter);
  const onComplete = useCallback(() => completeChapter(chapter.number, chapter.title, CHAPTERS.length), [completeChapter, chapter]);
  return <StoryDeck deck={deck} next={next} completed={mounted && done} onComplete={onComplete} />;
}
