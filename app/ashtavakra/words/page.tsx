import { GlossaryView } from "@/components/glossary/GlossaryView";

export const metadata = { title: "Wise words — Gurukul Stories" };

export default function WordsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">📜 Wise words</h1>
      <p className="mt-1 text-muted">Sanskrit words from the stories, explained simply.</p>
      <GlossaryView />
    </div>
  );
}
