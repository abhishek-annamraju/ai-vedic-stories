"use client";

import { useCallback, useMemo } from "react";
import type { Chapter, Story } from "@/lib/content/types";
import { chapterDeck, storyDeck } from "@/lib/deck";
import { CHAPTERS, STORIES } from "@/lib/content/ashtavakra";
import { useProgress } from "@/lib/progress-store";
import { useHasMounted } from "@/lib/useHasMounted";
import { useLang } from "@/lib/useLang";
import type { Lang } from "@/lib/i18n";
import { chapterTitle, storyTitle } from "@/lib/story-titles";
import { PATH_HREF, UPANISHADS_HREF } from "@/lib/routes";
import { StoryDeck } from "./StoryDeck";

type Next = { href: string; title: string } | undefined;

/**
 * Tells one story in the reader's language. Every translation has exactly the same cards as the English story,
 * so switching language mid-story keeps the child's place.
 */
export function TellStory({
  story,
  translations,
  next,
  collection = "ashtavakra",
}: {
  story: Story;
  translations: Partial<Record<Lang, Story>>;
  next: Next;
  collection?: "ashtavakra" | "upanishads";
}) {
  const lang = useLang();
  const told = translations[lang] ?? story;
  const deck = useMemo(() => storyDeck(told, translations[lang] ? lang : "en"), [told, translations, lang]);
  const nextTold = nextIn(next, lang, !!translations[lang]);
  const mounted = useHasMounted();
  const done = useProgress((s) => s.storiesDone.includes(story.id));
  const completeStory = useProgress((s) => s.completeStory);
  // Only the Story Grove (the Ashtavakra stories) has a whole-path celebration.
  const onComplete = useCallback(
    () => completeStory(story.id, story.title, collection === "ashtavakra" ? STORIES.map((s) => s.id) : undefined),
    [completeStory, story, collection]
  );
  // Until the saved language is known, the card's words stay hidden (see .lang-pending in globals.css) so a
  // Telugu reader never sees a flash of English.
  return (
    <div className={mounted ? undefined : "lang-pending"}>
      <StoryDeck deck={deck} next={nextTold} completed={mounted && done} onComplete={onComplete} backHref={collection === "upanishads" ? UPANISHADS_HREF : PATH_HREF} />
    </div>
  );
}

export function TellChapter({ chapter, translations, next }: { chapter: Chapter; translations: Partial<Record<Lang, Chapter>>; next: Next }) {
  const lang = useLang();
  const told = translations[lang] ?? chapter;
  const deck = useMemo(() => (translations[lang] ? chapterDeck(told, lang, chapter) : chapterDeck(chapter)), [told, translations, lang, chapter]);
  const mounted = useHasMounted();
  const done = useProgress((s) => s.chaptersDone.includes(chapter.number));
  const completeChapter = useProgress((s) => s.completeChapter);
  const onComplete = useCallback(() => completeChapter(chapter.number, chapter.title, CHAPTERS.length), [completeChapter, chapter]);
  const nextTold = nextIn(next, lang, !!translations[lang]);
  return (
    <div className={mounted ? undefined : "lang-pending"}>
      <StoryDeck deck={deck} next={nextTold} completed={mounted && done} onComplete={onComplete} />
    </div>
  );
}

/** "Up next: …" in the reader's language. */
function nextIn(next: Next, lang: Lang, translated: boolean): Next {
  if (!next || !translated) return next;
  const story = next.href.match(/\/stories\/([^/]+)$/)?.[1];
  const chapter = next.href.match(/\/chapters\/(\d+)$/)?.[1];
  if (story) return { ...next, title: storyTitle(story, lang, { title: next.title, subtitle: "" }).title };
  if (chapter) {
    const en = CHAPTERS.find((c) => c.number === Number(chapter));
    const t = chapterTitle(Number(chapter), lang, en?.title ?? "");
    return { ...next, title: lang === "te" ? `${chapter}వ అధ్యాయం: ${t}` : next.title };
  }
  return next;
}
