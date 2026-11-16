"use client";

import { useSyncExternalStore } from "react";
import { GrandpaSays } from "./Grandpa";
import type { GrandpaMood } from "@/lib/grandpa";
import { T } from "@/components/ui/T";

/** What Grandpa is up to right now, by the child's own clock. */
const GREETINGS: { until: number; mood: GrandpaMood; text: string; te: string }[] = [
  { until: 5, mood: "blanket-tea", text: "Can’t sleep, little one? One quiet story, then bed!", te: "నిద్ర రావట్లేదా బంగారం? ఒక్క చిన్న కథ, తర్వాత బజ్జో!" },
  { until: 11, mood: "tea", text: "Good morning! Tea first… then a story?", te: "శుభోదయం! ముందు టీ… తర్వాత ఒక కథ?" },
  { until: 14, mood: "chef", text: "Lunch is cooking — just enough time for a story!", te: "అన్నం ఉడుకుతోంది — ఈలోగా ఒక కథ చెప్పేంత టైముంది!" },
  { until: 17, mood: "watering", text: "I’m watering the tulsi plant. Sit, sit — a story?", te: "తులసి మొక్కకి నీళ్ళు పోస్తున్నా. కూర్చో, కూర్చో — ఒక కథ?" },
  { until: 20, mood: "lantern", text: "The lamps are lit. Story time!", te: "దీపాలు వెలిగించేశాం. ఇక కథల టైం!" },
  { until: 24, mood: "blanket-tea", text: "Bedtime story? Just one… or maybe two.", te: "పడుకునే ముందు కథా? ఒక్కటే… లేదంటే రెండు." },
];

const subscribe = () => () => {};

export function TimeOfDayGreeting() {
  // The server doesn't know the child's clock, so it renders the plain wave and the client fills in the time.
  const hour = useSyncExternalStore(subscribe, () => new Date().getHours(), () => -1);
  const g = hour < 0 ? { mood: "wave" as const, text: "Namaste, little one!", te: "నమస్తే బంగారం!" } : GREETINGS.find((x) => hour < x.until)!;
  return (
    <GrandpaSays mood={g.mood} size={84} tone="saffron">
      <T en={g.text} te={g.te} />
    </GrandpaSays>
  );
}
