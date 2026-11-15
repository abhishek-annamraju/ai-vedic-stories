import Link from "next/link";
import { COLLECTIONS } from "@/lib/content/collections";
import { Grandpa } from "@/components/grandpa/Grandpa";
import { ButtonLink } from "@/components/ui/Button";
import { TimeOfDayGreeting } from "@/components/grandpa/TimeOfDayGreeting";
import { AskGrandpaButton } from "@/components/chat/AskGrandpaButton";
import type { GrandpaMood } from "@/lib/grandpa";

const HOW: { mood: GrandpaMood; title: string; text: string }[] = [
  { mood: "big-book", title: "Listen to a story", text: "Grandpa reads it page by page, with pictures." },
  { mood: "pondering-idea", title: "Watch Grandpa’s face", text: "He gasps, giggles and cheers with every moment." },
  { mood: "heart-hands", title: "Bloom a lotus", text: "Every story you finish blooms on your path." },
];

const COMING: { mood: GrandpaMood; label: string }[] = [
  { mood: "tale-archer", label: "an archer’s tale" },
  { mood: "tale-flute", label: "a flute player’s tale" },
  { mood: "tale-leap", label: "a mighty leap" },
  { mood: "tale-tenheads", label: "a ten-headed king" },
  { mood: "temple-dream", label: "old temple tales" },
];

export default function Home() {
  const scroll = COLLECTIONS[0];
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <section className="card relative overflow-hidden p-6 sm:p-10">
        <div className="grid items-center gap-6 sm:grid-cols-[1.2fr_1fr]">
          <div>
            <TimeOfDayGreeting />
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              Grandpa’s <span className="text-saffron">Story Bag</span>
            </h1>
            <p className="mt-3 text-lg leading-relaxed text-muted">
              Come, sit close! Every evening Grandpa opens his old cloth bag and pulls out a story — of wise sages, clever
              children and kind kings — with a big secret hidden inside.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={`/${scroll.slug}`}>🎒 Open the story bag</ButtonLink>
              <AskGrandpaButton />
            </div>
          </div>
          <div className="flex justify-center">
            <Grandpa mood="with-kids" size={300} priority />
          </div>
        </div>
      </section>

      <section aria-labelledby="how" className="mt-8">
        <h2 id="how" className="sr-only">
          How it works
        </h2>
        <ol className="grid gap-3 sm:grid-cols-3">
          {HOW.map((h, i) => (
            <li key={h.title} className="card flex items-center gap-3 p-4">
              <Grandpa mood={h.mood} size={72} decorative />
              <div>
                <p className="font-display text-lg font-extrabold">
                  {i + 1}. {h.title}
                </p>
                <p className="text-sm text-muted">{h.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <h2 className="mt-10 inline-block rounded-full bg-surface/85 px-4 py-1 font-display text-2xl font-extrabold backdrop-blur-sm">
        🎒 What’s in the bag?
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {COLLECTIONS.map((c) => (
          <Link key={c.slug} href={`/${c.slug}`} className="card group flex items-center gap-4 p-5 transition hover:-translate-y-1">
            <Grandpa mood="story-magic" size={96} decorative />
            <div>
              <h3 className="font-display text-2xl font-extrabold group-hover:underline">{c.title}</h3>
              <p className="font-bold text-saffron">{c.subtitle}</p>
              <p className="mt-1 text-muted">{c.blurb}</p>
            </div>
          </Link>
        ))}
        <div className="card border-dashed p-5">
          <h3 className="font-display text-xl font-extrabold">More stories coming soon</h3>
          <p className="text-muted">Grandpa is already dreaming up the next stories for his bag…</p>
          <ul className="mt-3 flex flex-wrap gap-1" aria-label="Stories Grandpa is dreaming about">
            {COMING.map((c) => (
              <li key={c.mood}>
                <Grandpa mood={c.mood} size={64} />
                <span className="sr-only">{c.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
