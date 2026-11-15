import { notFound } from "next/navigation";
import { STORIES, getStory } from "@/lib/content/ashtavakra";
import { TellStory } from "@/components/deck/TellStory";
import { neighbours } from "@/lib/journey";

export function generateStaticParams() {
  return STORIES.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: PageProps<"/ashtavakra/stories/[id]">) {
  const { id } = await params;
  const story = getStory(id);
  return { title: story ? `${story.title} — Grandpa’s Story Bag` : "Grandpa’s Story Bag" };
}

export default async function StoryPage({ params }: PageProps<"/ashtavakra/stories/[id]">) {
  const { id } = await params;
  const story = getStory(id);
  if (!story) notFound();
  const { next } = neighbours(`/ashtavakra/stories/${id}`);
  // Keyed so moving to the next story fully resets the reader.
  return <TellStory key={id} story={story} next={next ? { href: next.href, title: next.title } : undefined} />;
}
