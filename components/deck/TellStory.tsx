"use client";

import { useCallback, useMemo } from "react";
import type { Chapter, Story } from "@/lib/content/types";
import { chapterDeck, storyDeck } from "@/lib/deck";
import { CHAPTERS, STORIES } from "@/lib/content/ashtavakra";
import { useProgress } from "@/lib/progress-store";
import { useHasMounted } from "@/lib/useHasMounted";
import { useLang } from "@/lib/useLang";
import type { Lang } from "@/lib/i18n";
import { storyTitle } from "@/lib/story-titles";
import { StoryDeck } from "./StoryDeck";

type Next = { href: string; title: string } | undefined;

/**
 * Tells one story in the reader's language. Every translation has exactly the same cards as the English story,
 * so switching language mid-story keeps the child's place.
 */
export function TellStory({ story, translations, next }: { story: Story; translations: Partial<Record<Lang, Story>>; next: Next }) {
  const lang = useLang();
  const told = translations[lang] ?? story;
  const deck = useMemo(() => storyDeck(told, translations[lang] ? lang : "en"), [told, translations, lang]);
  const nextId = next?.href.match(/\/stories\/([^/]+)$/)?.[1];
  const nextTold = next && nextId && translations[lang] ? { ...next, title: storyTitle(nextId, lang, { title: next.title, subtitle: "" }).title } : next;
  const mounted = useHasMounted();
  const done = useProgress((s) => s.storiesDone.includes(story.id));
  const completeStory = useProgress((s) => s.completeStory);
  const onComplete = useCallback(() => completeStory(story.id, story.title, STORIES.length), [completeStory, story]);
  // Until the saved language is known, the card's words stay hidden (see .lang-pending in globals.css) so a
  // Telugu reader never sees a flash of English.
  return (
    <div className={mounted ? undefined : "lang-pending"}>
      <StoryDeck deck={deck} next={nextTold} completed={mounted && done} onComplete={onComplete} />
    </div>
  );
}

export function TellChapter({ chapter, next }: { chapter: Chapter; next: Next }) {
  const deck = useMemo(() => chapterDeck(chapter), [chapter]);
  const mounted = useHasMounted();
  const done = useProgress((s) => s.chaptersDone.includes(chapter.number));
  const completeChapter = useProgress((s) => s.completeChapter);
  const onComplete = useCallback(() => completeChapter(chapter.number, chapter.title, CHAPTERS.length), [completeChapter, chapter]);
  return <StoryDeck deck={deck} next={next} completed={mounted && done} onComplete={onComplete} />;
}
