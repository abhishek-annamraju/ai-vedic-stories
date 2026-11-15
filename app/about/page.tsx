import { BOOKS, FREE_TEXTS, STORIES, UNCERTAINTIES, SOURCE_KIND_LABEL, RICHARDS_TODO } from "@/lib/content/ashtavakra";

export const metadata = { title: "For grown-ups — Gurukul Stories" };

function SourceList({ items }: { items: { label: string; url?: string }[] }) {
  return (
    <ul className="mt-2 list-disc space-y-1 pl-5">
      {items.map((s) => (
        <li key={s.label}>
          {s.url ? (
            <a href={s.url} target="_blank" rel="noreferrer" className="underline">
              {s.label}
            </a>
          ) : (
            s.label
          )}
        </li>
      ))}
    </ul>
  );
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5 px-4 py-6">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">📚 For parents & teachers</h1>

      <section className="card p-5">
        <h2 className="font-display text-xl font-extrabold">How this app teaches</h2>
        <p className="mt-2">
          Each story is told in short illustrated pages, then the child pauses to think (the “thinking lamp”) before seeing a
          guru’s answer. Each chapter of the Gita moves through five steps: where we are in the conversation → the big idea and a
          key verse → an interactive picture → a thinking question → a tiny practice to try. A lotus blooms on the path only when
          a story or chapter is actually finished. Nothing is locked, and there are no points or streaks.
        </p>
      </section>

      <section className="card p-5">
        <h2 className="font-display text-xl font-extrabold">Translations & honesty about sources</h2>
        <p className="mt-2">
          Every key verse is shown in our own plain-English paraphrase. Where we have it, John Richards’ public-domain wording
          is shown underneath; no other translation is quoted. All stories are retold in original plain English. Every story
          shows where it comes from, and later teaching tales are labelled <em>“{SOURCE_KIND_LABEL["later-tradition"]}”</em>.
        </p>
        <p className="mt-2 text-sm text-muted">
          Still to add (Richards’ wording, once it can be fetched from the source): verses {RICHARDS_TODO.join(", ")}.
        </p>
        <ul className="mt-3 grid gap-1 text-sm">
          {STORIES.map((s) => (
            <li key={s.id}>
              <strong>{s.title}</strong> — {s.sourceBadge}
            </li>
          ))}
        </ul>
      </section>

      <section className="card p-5">
        <h2 className="font-display text-xl font-extrabold">What scholars aren’t sure about</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {UNCERTAINTIES.map((u) => (
            <li key={u}>{u}</li>
          ))}
        </ul>
      </section>

      <section className="card p-5">
        <h2 className="font-display text-xl font-extrabold">Read the text</h2>
        <SourceList items={FREE_TEXTS} />
        <h3 className="mt-4 font-display text-lg font-bold">Books for further reading</h3>
        <SourceList items={BOOKS} />
      </section>
    </div>
  );
}
