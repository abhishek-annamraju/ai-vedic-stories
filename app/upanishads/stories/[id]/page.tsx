import { notFound } from "next/navigation";
import { UPANISHAD_STORIES, getUpanishadStory } from "@/lib/content/upanishads/stories";
import { getUpanishadStoryTe } from "@/lib/content/upanishads/stories.te";
import { TellStory } from "@/components/deck/TellStory";
import { neighbours } from "@/lib/journey";

export function generateStaticParams() {
  return UPANISHAD_STORIES.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: PageProps<"/upanishads/stories/[id]">) {
  const { id } = await params;
  const story = getUpanishadStory(id);
  return { title: story ? `${story.title} — Grandpa’s Story Bag` : "Grandpa’s Story Bag" };
}

export default async function UpanishadStoryPage({ params }: PageProps<"/upanishads/stories/[id]">) {
  const { id } = await params;
  const story = getUpanishadStory(id);
  if (!story) notFound();
  const { next } = neighbours(`/upanishads/stories/${id}`);
  // Only this story's translations are sent to the reader.
  const translations = { te: getUpanishadStoryTe(id) };
  return (
    <TellStory key={id} collection="upanishads" story={story} translations={translations} next={next ? { href: next.href, title: next.title } : undefined} />
  );
}
