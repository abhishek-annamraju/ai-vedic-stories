import type { Source } from "../types";

export { STORIES, getStory, SOURCE_KIND_LABEL } from "./stories";
export { CHAPTERS, getChapter, TOTAL_VERSES, VERSE_COUNTS, RICHARDS_TODO, RICHARDS_URL } from "./chapters";
export { GLOSSARY } from "./glossary";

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

/** The same, in Telugu, for grown-ups reading in Telugu. */
export const UNCERTAINTIES_TE: string[] = [
  "అష్టావక్ర గీతను ఎప్పుడు, ఎవరు రాశారో ఎవరికీ సరిగ్గా తెలియదు. పండితుల అంచనాలు క్రీ.పూ. 500 నుంచి క్రీ.శ. 14వ శతాబ్దం వరకు ఉన్నాయి.",
  "అష్టావక్ర గీత మహాభారతంలో భాగం కాదు. కథల్లోని ముని, గీతను చెప్పిన ముని ఒక్కరే అనేది సంప్రదాయం చెప్పే మాట.",
  "“జనకుడు” అనేది మిథిల రాజుల వంశపు బిరుదు, కాబట్టి వేర్వేరు కథలు వేర్వేరు రాజుల గురించి కావచ్చు.",
  "4వ, 6వ అధ్యాయాలు ఎవరు చెప్పారనే విషయంలో పుస్తకాలు ఏకీభవించవు. ఈ యాప్ సంస్కృత పాఠాన్ని (జనకుడు) అనుసరిస్తుంది, “పుస్తకాల్లో తేడా ఉంది” అని చూపిస్తుంది.",
  "శ్లోకాల సంఖ్యలు పుస్తకాన్ని బట్టి కొంచెం మారవచ్చు.",
  "అష్టావక్ర గీత కథల్లోని సంఘటనలను ఎక్కడా ప్రస్తావించదు. జనకుడికి బోధించిన ముని అష్టావక్రుడే అని సంప్రదాయం నమ్ముతుంది.",
];
