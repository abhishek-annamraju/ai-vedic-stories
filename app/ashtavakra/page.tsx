import Link from "next/link";
import { JourneyMap } from "@/components/journey/JourneyMap";
import { Character } from "@/components/characters/Character";

export const metadata = { title: "Ashtavakra Gita — Gurukul Stories" };

export default function AshtavakraPath() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <header className="card flex items-center gap-4 p-5">
        <Character id="ashtavakra" size={84} decorative />
        <div>
          <h1 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">The Ashtavakra Gita</h1>
          <p className="mt-1 text-muted">
            A boy with eight bends, a wise king, and one big question: <strong>“Who am I, really?”</strong>
          </p>
        </div>
      </header>

      <div className="mt-6">
        <JourneyMap />
      </div>

      <nav aria-label="More to explore" className="mt-10 grid gap-3 sm:grid-cols-3">
        <Link href="/ashtavakra/words" className="card p-4 text-center font-display text-lg font-bold hover:-translate-y-0.5">
          📜 Wise words
        </Link>
        <Link href="/ashtavakra/quiz" className="card p-4 text-center font-display text-lg font-bold hover:-translate-y-0.5">
          🌟 Take the quiz
        </Link>
        <Link href="/about" className="card p-4 text-center font-display text-lg font-bold hover:-translate-y-0.5">
          📚 For grown-ups
        </Link>
      </nav>
    </div>
  );
}
