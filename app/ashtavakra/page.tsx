import Link from "next/link";
import { JourneyMap } from "@/components/journey/JourneyMap";
import { Grandpa } from "@/components/grandpa/Grandpa";
import { T } from "@/components/ui/T";

export const metadata = { title: "Ashtavakra Gita — Grandpa’s Story Bag" };

export default function AshtavakraPath() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <header className="card flex items-center gap-4 p-5">
        <Grandpa mood="read-with-kids" size={110} decorative />
        <div>
          <h1 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
            <T en="The Ashtavakra Gita" te="అష్టావక్ర గీత" />
          </h1>
          <p className="mt-1 text-muted">
            <T
              md
              en="A boy with eight bends, a wise king, and one big question: **“Who am I, really?”**"
              te="ఎనిమిది వంకరల పిల్లవాడు, ఒక తెలివైన రాజు, ఒకే ఒక పెద్ద ప్రశ్న: **“అసలు నేను ఎవరిని?”**"
            />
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
