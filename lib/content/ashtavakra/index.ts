import type { Source } from "../types";

export { STORIES, getStory, SOURCE_KIND_LABEL } from "./stories";
export { CHAPTERS, getChapter, TOTAL_VERSES, VERSE_COUNTS, RICHARDS_TODO, RICHARDS_URL } from "./chapters";
export { GLOSSARY, searchGlossary } from "./glossary";
export { QUIZ } from "./quiz";

export const FREE_TEXTS: Source[] = [
  {
    label: "John Richards’ translation (public domain) — the one quoted in this app",
    url: "https://realization.org/p/ashtavakra-gita/richards.ashtavakra-gita/richards.ashtavakra-gita.html",
  },
  { label: "Ashtavakra Gita on Wikisource", url: "https://en.wikisource.org/wiki/Ashtavakra_Gita" },
  {
    label: "Sanskrit text on Wisdom Library",
    url: "https://www.wisdomlib.org/hinduism/book/ashtavakra-gita-sanskrit/d/doc345795.html",
  },
];

export const BOOKS: Source[] = [
  { label: "Swami Nityaswarupananda, Astavakra Samhita (Advaita Ashrama)" },
  { label: "Swami Chinmayananda, Ashtavakra Gita (Central Chinmaya Mission Trust, 2016)" },
  { label: "Thomas Byrom, The Heart of Awareness" },
  { label: "Radhakamal Mukerjee, The Song of the Self Supreme (Motilal Banarsidass, 1971)" },
];

/** Things grown-ups should know the scholars aren’t sure about. */
export const UNCERTAINTIES: string[] = [
  "Nobody knows exactly when the Ashtavakra Gita was written, or by whom. Scholars’ guesses range from about 500 BCE to the 14th century CE.",
  "The Ashtavakra Gita is not part of the Mahabharata. Linking the sage of the stories to the Gita comes from tradition.",
  "“Janaka” is a family title for the kings of Mithila, so different stories may be about different kings.",
  "Editions disagree about who speaks chapters 4 and 6. This app follows the Sanskrit text (Janaka) and shows an “editions differ” label.",
  "Verse numbers can differ slightly between editions.",
  "The Ashtavakra Gita itself never mentions the events of the stories. Tradition assumes the sage who teaches King Janaka is the same Ashtavakra.",
];
