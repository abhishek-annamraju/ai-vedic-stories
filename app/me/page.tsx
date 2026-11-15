import { MyStoryBag } from "@/components/account/MyStoryBag";
import { GrandpaSays } from "@/components/grandpa/Grandpa";

export const metadata = { title: "My story bag — Grandpa’s Story Bag" };

export default function MePage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-6">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">🎒 My story bag</h1>
      <GrandpaSays mood="safe-shield" className="mt-3">
        Keep your lotuses safe, so they’re waiting for you on any phone or computer.
      </GrandpaSays>
      <MyStoryBag />
    </div>
  );
}
