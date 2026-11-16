import type { Chapter, VisualSpec } from "../types";
import RAW from "./generated/chapters.json";

/**
 * The 20 chapters of the Ashtavakra Gita (298 verses).
 *
 * Words come from content/ashtavakra/0{3,4,5}-chapters-*.md (via `npm run content`). Every key verse
 * has our own plain-English paraphrase. This file adds:
 *  - the interactive picture for each chapter's analogy, and
 *  - John Richards' public-domain wording, ONLY for the excerpts supplied with the original research
 *    (quoted from realization.org). Every other verse is a TODO until Richards' text can be fetched —
 *    never fill these in from memory.
 */

export const RICHARDS_URL =
  "https://realization.org/p/ashtavakra-gita/richards.ashtavakra-gita/richards.ashtavakra-gita.html";

/** Richards excerpts we hold, by verse. "…" marks where the excerpt is partial. */
export const RICHARDS: Record<string, string> = {
  "1.11": "If one thinks of oneself as free, one is free…",
  "1.15": "The cause of your bondage is that you are still resorting to stilling the mind.",
  "2.1": "…All this time I have been afflicted by delusion.",
  "2.22": "…It was my thirst for living that was my bondage.",
  "3.3": "…why run around like someone in need?",
  "4.3": "…just as space is not touched by smoke.",
  "6.1": "I am infinite like space, and the natural world is like a jar…",
  "7.1": "…The world boat drifts… I am not put out by that.",
  "8.4": "When there is no ‘me,’ that is liberation…",
  "9.8": "…One’s desires are samsara…",
  "10.8": "…Now at last, stop!",
  "11.5": "…Suffering arises from nothing other than thought…",
  "13.3": "…I live as I please, just doing what presents itself to be done.",
  "14.1": "…like one awakened from a dream…",
  "15.4": "You are not the body… in need of nothing — so live happily.",
  "15.8": "Have faith, my son, have faith…",
  "16.1": "…You will not be established within until you can forget everything.",
  "18.59": "Happy he stands, happy he sits…",
  "18.99": "Not pleased when praised nor upset when blamed…",
  "19.1": "…tweezers of the knowledge of the truth… the painful thorn of endless opinions…",
};

const VISUALS: Record<number, VisualSpec> = {
  1: { kind: "screen" },
  2: { kind: "gold" },
  3: {
    kind: "let-go",
    icon: "🚦",
    prompt: "Real life brings traffic! Tap each one to drive calmly through it.",
    labels: ["Wealth", "Praise", "Blame", "Desire"],
    centerBefore: "🚗",
    centerAfter: "🏁",
    settled: "Steady through wealth, praise, blame and desire. Test passed!",
    te: {
      prompt: "జీవితంలో ట్రాఫిక్ వస్తూనే ఉంటుంది! ఒక్కోదాన్ని నొక్కి, ప్రశాంతంగా దాటి వెళ్లు.",
      labels: ["డబ్బు", "పొగడ్త", "నింద", "కోరిక"],
      settled: "డబ్బు, పొగడ్త, నింద, కోరిక — అన్నిటి మధ్యా నిలకడగా ఉన్నావు. పరీక్ష పాసయ్యావు!",
    },
  },
  4: { kind: "space", mode: "smoke" },
  5: { kind: "sugar" },
  6: { kind: "space", mode: "room" },
  7: { kind: "boat" },
  8: { kind: "monkey" },
  9: { kind: "todo" },
  10: {
    kind: "let-go",
    icon: "🏠",
    prompt: "You’re a loving tenant. Tap each worry to care for it — then let it go.",
    labels: ["A scratch on the wall", "A chipped cup", "Fading paint", "A dripping tap"],
    centerBefore: "😰",
    centerAfter: "😌",
    settled: "Cared for, not clung to. Enough. For this moment, enough.",
    te: {
      prompt: "నువ్వు ఈ ఇంట్లో ప్రేమగా అద్దెకు ఉంటున్నావు. ఒక్కో దిగులును నొక్కి దాన్ని చూసుకో — తర్వాత వదిలేయ్.",
      labels: ["గోడ మీద గీత", "పెచ్చు ఊడిన కప్పు", "వెలిసిపోతున్న రంగు", "కారుతున్న కుళాయి"],
      settled: "జాగ్రత్తగా చూసుకున్నావు, పట్టుకుని వేలాడలేదు. చాలు. ఈ క్షణానికి ఇది చాలు.",
    },
  },
  11: { kind: "weather" },
  12: { kind: "mud" },
  13: {
    kind: "happily",
    actions: [
      { label: "Playing", mood: "kite" },
      { label: "Eating", mood: "chef" },
      { label: "Sleeping", mood: "sleeping" },
      { label: "Helping", mood: "watering" },
    ],
    te: { options: ["ఆడుకోవడం", "తినడం", "నిద్రపోవడం", "సాయం చేయడం"] },
  },
  14: { kind: "dream" },
  15: { kind: "gold" },
  16: { kind: "sleep" },
  17: { kind: "lake" },
  18: { kind: "lake" },
  19: {
    kind: "thorns",
    labels: ["This should be like this!", "That person is wrong!", "My life ought to look different!", "Which philosophy is correct?"],
    te: { labels: ["ఇది ఇలాగే ఉండాలి!", "ఆ మనిషిదే తప్పు!", "నా జీవితం వేరేలా ఉండాలి!", "ఏ సిద్ధాంతం సరైనది?"] },
  },
  20: { kind: "play" },
};

type RawChapter = (typeof RAW)[number];

function build(raw: RawChapter): Chapter {
  const visual = VISUALS[raw.number];
  if (!visual) throw new Error(`No visual for chapter ${raw.number}`);
  return {
    number: raw.number,
    title: raw.title,
    altTitles: raw.altTitles,
    speaker: raw.speaker as Chapter["speaker"],
    speakerNote: "speakerNote" in raw ? raw.speakerNote : undefined,
    editionsDiffer: "editionsDiffer" in raw ? raw.editionsDiffer : undefined,
    verseCount: raw.verseCount,
    inOneLine: raw.inOneLine,
    whereWeAre: raw.whereWeAre,
    overview: raw.overview,
    keyVerses: raw.keyVerses.map((v) => ({
      ref: v.ref,
      speaker: v.speaker as Chapter["speaker"],
      paraphrase: v.paraphrase,
      richards: RICHARDS[v.ref],
      sanskritIAST: "sanskritIAST" in v ? v.sanskritIAST : undefined,
    })),
    analogy: { title: raw.analogy.title, text: raw.analogy.text, visual },
    reflection: raw.reflection,
    practice: raw.practice,
    commentatorNotes: raw.commentatorNotes,
  };
}

export const CHAPTERS: Chapter[] = RAW.map(build);
export const VERSE_COUNTS = CHAPTERS.map((c) => c.verseCount);
export const TOTAL_VERSES = VERSE_COUNTS.reduce((a, b) => a + b, 0);

/** Key verses still waiting for Richards' wording (shown as TODO in the For grown-ups page). */
export const RICHARDS_TODO = CHAPTERS.flatMap((c) => c.keyVerses.filter((v) => !v.richards).map((v) => v.ref));

export function getChapter(n: number) {
  return CHAPTERS.find((c) => c.number === n);
}
