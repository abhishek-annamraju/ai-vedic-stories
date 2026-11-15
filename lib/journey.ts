import { CHAPTERS, STORIES } from "@/lib/content/ashtavakra";

export type JourneyStop =
  | { kind: "story"; id: string; title: string; tagline: string; href: string; index: number }
  | { kind: "chapter"; number: number; title: string; tagline: string; href: string; index: number };

/** The suggested path: the stories first (who Ashtavakra and Janaka are), then the Gita itself. */
export const JOURNEY: JourneyStop[] = [
  ...STORIES.map((s, i) => ({
    kind: "story" as const,
    id: s.id,
    title: s.title,
    tagline: s.tagline,
    href: `/ashtavakra/stories/${s.id}`,
    index: i,
  })),
  ...CHAPTERS.map((c, i) => ({
    kind: "chapter" as const,
    number: c.number,
    title: c.kidTitle,
    tagline: `Chapter ${c.number} · ${c.verseCount} verses`,
    href: `/ashtavakra/chapters/${c.number}`,
    index: STORIES.length + i,
  })),
];

export function isDone(stop: JourneyStop, storiesDone: string[], chaptersDone: number[]) {
  return stop.kind === "story" ? storiesDone.includes(stop.id) : chaptersDone.includes(stop.number);
}

/** The first stop not yet completed — where the little rishi sits on the map. Never locks anything. */
export function nextStop(storiesDone: string[], chaptersDone: number[]) {
  return JOURNEY.find((s) => !isDone(s, storiesDone, chaptersDone)) ?? null;
}

/** Previous / next neighbours along the path, for the "continue" buttons. */
export function neighbours(href: string) {
  const i = JOURNEY.findIndex((s) => s.href === href);
  return { prev: i > 0 ? JOURNEY[i - 1] : null, next: i >= 0 && i < JOURNEY.length - 1 ? JOURNEY[i + 1] : null };
}
