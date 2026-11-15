import { GlossaryView } from "@/components/glossary/GlossaryView";
import { GrandpaSays } from "@/components/grandpa/Grandpa";

export const metadata = { title: "Wise words — Grandpa’s Story Bag" };

export default function WordsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">📜 Wise words</h1>
      <GrandpaSays mood="remember" className="mt-3">
        Sanskrit words from the stories, explained simply. Which one will you look up?
      </GrandpaSays>
      <GlossaryView />
    </div>
  );
}
