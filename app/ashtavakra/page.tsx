import Link from "next/link";
import { JourneyMap } from "@/components/journey/JourneyMap";
import { Character } from "@/components/characters/Character";
import { Grandpa } from "@/components/grandpa/Grandpa";

export const metadata = { title: "Ashtavakra Gita — Grandpa’s Story Bag" };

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

      <p className="mt-10 text-center">
        <Link href="/about" className="inline-flex items-center gap-2 rounded-full bg-surface/85 px-4 py-2 font-bold underline backdrop-blur-sm">
          <Grandpa mood="reading-calm" size={40} decorative /> For grown-ups: where these stories come from
        </Link>
      </p>
    </div>
  );
}
