import { notFound } from "next/navigation";
import { CHAPTERS, getChapter } from "@/lib/content/ashtavakra";
import { ChapterView } from "@/components/chapters/ChapterView";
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
  return <ChapterView key={chapter.number} chapter={chapter} next={next} />;
}
