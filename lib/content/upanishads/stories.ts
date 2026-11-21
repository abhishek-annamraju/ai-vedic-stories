import type { Source, Story } from "../types";
import RAW from "./generated/stories.json";
import { makeStoryBuilder, type RawStory } from "../story-builder";
import { PAGE_MOODS, BEAT_MOODS } from "./moods";

/**
 * Stories from the Upanishads. The words come from content/upanishads/*-stories-*.md (retold in original plain
 * English, converted from the deliveries in content/upanishads/incoming/); this file adds where each story comes from
 * and Grandpa's face for every page and card (moods.ts).
 */

const SBE_1 = { label: "Max Müller, Sacred Books of the East, vol. 1 (public domain)", url: "https://sacred-texts.com/hin/sbe01/index.htm" };
const SBE_15 = { label: "Max Müller, Sacred Books of the East, vol. 15 (public domain)", url: "https://sacred-texts.com/hin/sbe15/index.htm" };
const HUME = { label: "R. E. Hume, The Thirteen Principal Upanishads (public domain)" };
const AIYAR = { label: "K. N. Aiyar, Thirty Minor Upanishads (public domain)", url: "https://www.sacred-texts.com/hin/tmu/index.htm" };
const ADYAR = { label: "Adyar Library translations of the minor Upanishads (Vedanta Spiritual Library)", url: "https://www.celextel.org/" };

/** Which public-domain translation to check each Upanishad against. */
const CHECK_AGAINST: [RegExp, Source[]][] = [
  [/^(Chandogya|Kena|Aitareya|Kaushitaki)\b/, [SBE_1, HUME]],
  [/^(Katha|Mundaka|Taittiriya|Brihadaranyaka|Prashna|Maitri)\b/, [SBE_15, HUME]],
];

/** "- Source: Chandogya Upanishad 6.1–6.2." (the first version note) → the story's sources. */
function sourcesOf(raw: RawStory): Source[] {
  const line = raw.versionNotes[0]?.replace(/^Source:\s*/, "").replace(/\.$/, "") ?? "";
  if (!line) throw new Error(`${raw.id}: no source note`);
  const check = raw.sourceKind === "minor-upanishad" ? [AIYAR, ADYAR] : CHECK_AGAINST.find(([re]) => re.test(line))?.[1];
  if (!check) throw new Error(`${raw.id}: don't know which translation to check "${line}" against`);
  return [{ label: line }, ...check];
}

const SOURCES: Record<string, Source[]> = Object.fromEntries((RAW as RawStory[]).map((r) => [r.id, sourcesOf(r)]));

export const buildUpanishadStory = makeStoryBuilder({ sources: SOURCES, pageMoods: PAGE_MOODS, beatMoods: BEAT_MOODS, leadIns: true });

export const RAW_UPANISHAD_STORIES = RAW as RawStory[];
export const UPANISHAD_STORIES: Story[] = RAW_UPANISHAD_STORIES.map((r) => buildUpanishadStory(r));

export function getUpanishadStory(id: string) {
  return UPANISHAD_STORIES.find((s) => s.id === id);
}

export { UPANISHAD_SECTIONS } from "./sections";
