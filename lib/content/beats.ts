import type { Beat, RichText } from "./types";
import type { GrandpaMood } from "../grandpa";

/**
 * Splits a page's paragraphs into story beats — one card each. A line ending in ":" keeps its list with it,
 * and consecutive list items stay together.
 */
const SHORT = 70;
const LEAD_IN = 90;
const isLine = (s: string) => /^["“]/.test(s.replace(/^\*+/, "")) || /^\w+ (paused|laughed)\b/.test(s);

export function splitBeats(body: RichText, opts: { leadIns?: boolean } = {}): RichText[] {
  const beats: RichText[] = [];
  for (const b of body) {
    const prev = beats[beats.length - 1];
    const last = prev?.[prev.length - 1];
    if (b.startsWith("- ") && last && (last.endsWith(":") || last.startsWith("- "))) prev.push(b);
    // A short lead-in ("Svetaketu thought about it and said, honestly:") stays with what it introduces.
    // (Used by the Upanishad stories; the Ashtavakra cards were cut before this rule and keep their shape.)
    else if (opts.leadIns && prev && prev.length === 1 && last && last.endsWith(":") && last.length <= LEAD_IN && !last.startsWith("- ") && !b.startsWith("> ")) prev.push(b);
    // A quick back-and-forth ("And who is trying?" / "I am.") stays together as one conversation card.
    else if (prev && last && last.length < SHORT && b.length < SHORT && isLine(last) && isLine(b) && prev.join("").length < 260) prev.push(b);
    else beats.push([b]);
  }
  return beats;
}

export function beatKind(blocks: RichText): Beat["kind"] {
  const first = blocks[0] ?? "";
  if (first.startsWith("> ")) return "callout";
  return /^["“]/.test(first.replace(/^\*+/, "")) ? "dialogue" : "narration";
}

/** For teaching text (chapter overviews) without hand-picked moods: pick a fitting face from the words. */
const CUES: [RegExp, GrandpaMood][] = [
  [/\baho\b|how wonderful/i, "starstruck"],
  [/\bwhere is\b/i, "daydream"],
  [/dissolve|melt|rest\b|stillness|still\b/i, "meditating"],
  [/ocean|wave|sea\b|lake/i, "serene"],
  [/\bgold\b|bangle|bracelet/i, "starstruck"],
  [/\bfool\b/i, "oops"],
  [/happ(y|ily)|joy/i, "delighted"],
  [/desire|crav|wanting|grab|cling/i, "skeptical"],
  [/free(dom)?\b|liberat/i, "kite"],
  [/witness|aware/i, "lotus"],
  [/\?/, "wondering"],
];
const ROTATION: GrandpaMood[] = ["explain", "teaching", "remember", "wink-point", "point-with-kid"];

export function moodForTeaching(blocks: RichText, i: number): GrandpaMood {
  const text = blocks.join(" ");
  return CUES.find(([re]) => re.test(text))?.[1] ?? ROTATION[i % ROTATION.length];
}
