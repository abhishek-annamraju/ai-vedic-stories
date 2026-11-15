"use client";

import { useSyncExternalStore } from "react";
import { GrandpaSays } from "./Grandpa";
import type { GrandpaMood } from "@/lib/grandpa";

/** What Grandpa is up to right now, by the child's own clock. */
const GREETINGS: { until: number; mood: GrandpaMood; text: string }[] = [
  { until: 5, mood: "blanket-tea", text: "Can’t sleep, little one? One quiet story, then bed!" },
  { until: 11, mood: "tea", text: "Good morning! Tea first… then a story?" },
  { until: 14, mood: "chef", text: "Lunch is cooking — just enough time for a story!" },
  { until: 17, mood: "watering", text: "I’m watering the tulsi plant. Sit, sit — a story?" },
  { until: 20, mood: "lantern", text: "The lamps are lit. Story time!" },
  { until: 24, mood: "blanket-tea", text: "Bedtime story? Just one… or maybe two." },
];

const subscribe = () => () => {};

export function TimeOfDayGreeting() {
  // The server doesn't know the child's clock, so it renders the plain wave and the client fills in the time.
  const hour = useSyncExternalStore(subscribe, () => new Date().getHours(), () => -1);
  const g = hour < 0 ? { mood: "wave" as const, text: "Namaste, little one!" } : GREETINGS.find((x) => hour < x.until)!;
  return (
    <GrandpaSays mood={g.mood} size={84} tone="saffron">
      {g.text}
    </GrandpaSays>
  );
}
