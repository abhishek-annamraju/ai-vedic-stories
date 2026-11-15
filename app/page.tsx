import Link from "next/link";
import { COLLECTIONS } from "@/lib/content/collections";
import { Character } from "@/components/characters/Character";
import { ButtonLink } from "@/components/ui/Button";

export default function Home() {
  const scroll = COLLECTIONS[0];
  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <section className="card relative overflow-hidden p-6 sm:p-10">
        <div className="grid items-center gap-6 sm:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="font-display text-lg font-bold text-saffron">Namaste, little learner! 🙏</p>
            <h1 className="mt-1 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              Welcome to the forest <span className="text-leaf">gurukul</span>
            </h1>
            <p className="mt-3 text-lg leading-relaxed text-muted">
              Long ago, children learned under the trees from wise rishis. Sit with us, hear the old stories, and discover
              the big secrets hidden inside them.
            </p>
            <div className="mt-6">
              <ButtonLink href={`/${scroll.slug}`}>🪷 Begin with {scroll.title}</ButtonLink>
            </div>
          </div>
          <div role="img" className="flex items-end justify-center gap-1" aria-label="The guru Uddalaka with his students, including little Ashtavakra">
            <Character id="student" size={78} decorative />
            <Character id="uddalaka" size={128} decorative />
            <Character id="ashtavakra" size={86} decorative />
          </div>
        </div>
      </section>

      <h2 className="mt-10 inline-block rounded-full bg-surface/85 px-4 py-1 font-display text-2xl font-extrabold backdrop-blur-sm">📜 Choose a scroll</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {COLLECTIONS.map((c) => (
          <Link key={c.slug} href={`/${c.slug}`} className="card group flex gap-4 p-5 transition hover:-translate-y-1">
            <div className="shrink-0">
              <Character id="ashtavakra" size={70} decorative bob={false} />
            </div>
            <div>
              <h3 className="font-display text-2xl font-extrabold group-hover:underline">{c.title}</h3>
              <p className="font-bold text-saffron">{c.subtitle}</p>
              <p className="mt-1 text-muted">{c.blurb}</p>
            </div>
          </Link>
        ))}
        <div className="card flex items-center gap-4 border-dashed p-5 opacity-80">
          <span className="text-5xl" aria-hidden>🎁</span>
          <div>
            <h3 className="font-display text-xl font-extrabold">More scrolls coming soon</h3>
            <p className="text-muted">New stories from the Vedas, Upanishads and epics will appear on this shelf.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
