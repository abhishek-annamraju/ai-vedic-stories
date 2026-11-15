import { BOOKS, FREE_TEXTS, STORIES, UNCERTAINTIES, SOURCE_KIND_LABEL, RICHARDS_TODO } from "@/lib/content/ashtavakra";

import { Grandpa, GrandpaSays } from "@/components/grandpa/Grandpa";
import type { GrandpaMood } from "@/lib/grandpa";

function H2({ mood, children }: { mood: GrandpaMood; children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 font-display text-xl font-extrabold">
      <Grandpa mood={mood} size={52} decorative /> {children}
    </h2>
  );
}

export const metadata = { title: "For grown-ups — Grandpa’s Story Bag" };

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
      <GrandpaSays mood="namaste" tone="saffron">
        Namaste! Here’s how the story bag works, where every story comes from, and how Ask Grandpa keeps children safe.
      </GrandpaSays>

      <section className="card p-5">
        <H2 mood="teaching">How the stories are told</H2>
        <p className="mt-2">
          Grandpa tells each story as a deck of storybook cards, one moment per card, with his face changing to match the moment
          and a thought bubble showing the scene he is imagining. Each story ends with one gentle question and the story’s moral.
          The 20 chapters of the Ashtavakra Gita are told the same way: where we are, the big idea, the key verses in plain words,
          a picture to play with, one question and one small thing to try. Reaching “The End” blooms a lotus on the path.
          Nothing is locked, and there are no points, quizzes or streaks.
        </p>
        <p className="mt-2">
          <strong>Grandpa’s voice is AI-generated.</strong> “Read to me” plays recordings made once with OpenAI’s
          text-to-speech, directed to sound like a warm Indian grandfather. No child’s voice or data is ever sent anywhere.
        </p>
      </section>

      <section className="card p-5">
        <H2 mood="safe-shield">Saving progress: what we store</H2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Children pick a made-up, one-word story name like “Laddoo”. Typing that name on any device opens their story bag.</li>
          <li>We store only that story name and which stories are finished. There are no passwords or codes to forget.</li>
          <li>No real names, emails, ages or phone numbers: names that look like a real person’s name, a phone number or an email are refused.</li>
          <li>Anyone who knows a story name can open that story bag, so keep it a little secret, like a family nickname.</li>
        </ul>
      </section>

      <section className="card p-5">
        <H2 mood="listening">Ask Grandpa: how the chat keeps children safe</H2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Grandpa only answers questions about the stories, characters and teachings in this app. Anything else gets a fixed, friendly “that’s not in my story bag” reply — the AI’s own words are only shown for story questions.</li>
          <li>Names, ages, schools, addresses, phone numbers, emails and links are caught in the browser and on the server, and are never sent to the AI.</li>
          <li>If a child seems sad, scared or unsafe, Grandpa gently suggests talking to a trusted grown-up.</li>
          <li>Answers are grounded in the app’s own story text and checked again before they’re shown.</li>
          <li>Nothing is stored: no accounts, no saved chats, and questions are never logged. Closing the chat window forgets it.</li>
        </ul>
      </section>

      <section className="card p-5">
        <H2 mood="scroll">Translations & honesty about sources</H2>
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
        <H2 mood="daydream">What scholars aren’t sure about</H2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {UNCERTAINTIES.map((u) => (
            <li key={u}>{u}</li>
          ))}
        </ul>
      </section>

      <section className="card p-5">
        <H2 mood="globe">Read the text</H2>
        <SourceList items={FREE_TEXTS} />
        <h3 className="mt-4 font-display text-lg font-bold">Books for further reading</h3>
        <SourceList items={BOOKS} />
      </section>
    </div>
  );
}
