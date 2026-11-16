import { notFound } from "next/navigation";
import { CHAPTERS, getChapter } from "@/lib/content/ashtavakra";
import { TellChapter } from "@/components/deck/TellStory";
import { getChapterTe } from "@/lib/content/ashtavakra/chapters.te";
import { neighbours } from "@/lib/journey";

export function generateStaticParams() {
  return CHAPTERS.map((c) => ({ n: String(c.number) }));
}

export async function generateMetadata({ params }: PageProps<"/ashtavakra/chapters/[n]">) {
  const { n } = await params;
  const chapter = getChapter(Number(n));
  return { title: chapter ? `Chapter ${chapter.number}: ${chapter.title} — Grandpa’s Story Bag` : "Grandpa’s Story Bag" };
}

export default async function ChapterPage({ params }: PageProps<"/ashtavakra/chapters/[n]">) {
  const { n } = await params;
  const chapter = getChapter(Number(n));
  if (!chapter) notFound();
  const { next } = neighbours(`/ashtavakra/chapters/${chapter.number}`);
  // Only this chapter's translations are sent to the reader.
  const translations = { te: getChapterTe(chapter.number) };
  return <TellChapter key={chapter.number} chapter={chapter} translations={translations} next={next ? { href: next.href, title: next.title } : undefined} />;
}
