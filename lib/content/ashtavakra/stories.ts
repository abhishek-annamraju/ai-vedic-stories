import type { Source, Story, StoryPage } from "../types";
import RAW from "./generated/stories.json";
import type { GrandpaMood } from "../../grandpa";
import { beatKind, splitBeats } from "../beats";

/**
 * Ashtavakra stories. The words come from content/ashtavakra/*-stories-*.md (via
 * `npm run content`); this file adds where each story comes from, Grandpa's face for every page and beat,
 * and turns three pages into small interactions (the riddles, the counting ladder, the lights).
 * Interactive pages copy their text from the markdown word for word.
 */

type RawStory = (typeof RAW)[number];

const GANGULI_132 = { label: "Mahabharata, Vana Parva 132 (Ganguli, public domain)", url: "https://www.wisdomlib.org/hinduism/book/the-mahabharata-mohan/d/doc7411.html" };
const GANGULI_133 = { label: "Mahabharata, Vana Parva 133 (Ganguli, public domain)", url: "https://www.wisdomlib.org/hinduism/book/the-mahabharata-mohan/d/doc7412.html" };
const GANGULI_134 = { label: "Mahabharata, Vana Parva 134 (Ganguli, public domain)", url: "https://www.swaveda.com/texts/mahabharata/3134/" };

/** Where each story comes from (shown to grown-ups). */
const SOURCES: Record<string, Source[]> = {
  "s01-voice-from-the-womb": [GANGULI_132],
  "s02-not-your-fathers-lap": [GANGULI_132],
  "s03-boy-at-the-gate": [GANGULI_133],
  "s04-the-great-debate": [GANGULI_134],
  "s05-son-of-the-sea": [GANGULI_134],
  "s06-dancers-who-laughed": [
      {
        label: "Vishnu Purana, Book 5, Chapter 38 (Wilson 1840, public domain)",
        url: "https://www.wisdomlib.org/hinduism/book/vishnu-purana-wilson/d/doc116060.html",
      },
    ],
  "s07-test-in-the-north": [
      {
        label: "Mahabharata, Anushasana Parva 19–21 (Ganguli, public domain)",
        url: "https://www.wisdomlib.org/hinduism/book/the-mahabharata-mohan/d/doc826344.html",
      },
    ],
  "s08-court-that-laughed": [
      { label: "Osho, Ashtavakra: Mahageeta (Hindi talks, Pune, 1976)" },
      {
        label: "Swami Chinmayananda, Ashtavakra Gita (gentler version)",
        url: "https://www.estudantedavedanta.net/ASHTAVAKRA_GITA_Chinmayananda.pdf",
      },
    ],
  "s09-the-kings-dream": [
      {
        label: "Popular retellings, e.g. Sathya Sai, The Eternal Companion (Vol. 4, Issue 4)",
        url: "https://www.sathyasai.org/eternal-companion/volume4/issue4",
      },
    ],
  "s10-one-foot-in-the-stirrup": [
      { label: "Ramana Maharshi, Spiritual Stories (Sri Ramanasramam); Suri Nagamma, letter of 24 April 1948" },
      {
        label: "Sadhguru, “The Story of Ashtavakra and Janaka”",
        url: "https://isha.sadhguru.org/en/wisdom/audio/the-story-of-ashtavakra-and-janaka",
      },
    ],
  "s11-what-is-your-light": [
      {
        label: "Brihadaranyaka Upanishad 4.3.1–4.3.7",
        url: "https://www.wisdomlib.org/hinduism/book/the-brihadaranyaka-upanishad/d/doc120049.html",
      },
    ],
  "s12-mithila-burning": [
      { label: "Mahabharata, Shanti Parva 12.17 and 12.218 (Ganguli numbering)" },
      {
        label: "“Politics without Fear: King Janaka and Sovereignty in the Mahabharata”, Religions 13 (2022)",
        url: "https://doi.org/10.3390/rel13100898",
      },
    ],
  "s13-sulabha": [{ label: "Mahabharata, Shanti Parva 320–321 (Ganguli)", url: "https://sacred-texts.com/hin/m12/m12c020.htm" }],
  "s14-watching-the-thoughts": [{ label: "A modern teaching tale, putting Ashtavakra Gita 1.4, 1.15, 12.7, 18.33 and 18.41 into story form" }],
  "s15-shuka-and-the-bowl": [
    { label: "Shuka's visit to King Janaka: Mahabharata, Shanti Parva, and the Yoga Vasishtha" },
    { label: "The bowl filled to the brim: a later, popular storytelling detail" },
  ],
  "s16-jealous-disciples": [{ label: "A popular expansion of Janaka's saying “If Mithila burns, nothing of mine burns” (Mahabharata, Shanti Parva)" }],
  "s17-janaka-and-hell": [{ label: "Puranic literature, often cited from the Padma Purana (details vary between retellings)" }],
  "s18-fire-and-sandal": [{ label: "A popular saying about Janaka from oral and modern retellings; no classical source confirmed" }],
};

/** Grandpa's feeling on each page, in markdown page order (so a page replaced by an interaction keeps its mood). */
const GRANDPA_MOODS: Record<string, GrandpaMood[]> = {
  "s01-voice-from-the-womb": ["reading-calm", "gasp", "shocked", "sad-tear"],
  "s02-not-your-fathers-lap": ["reading", "worried", "moved", "brave"],
  "s03-boy-at-the-gate": ["wink-point", "attention", "puzzled", "starstruck"],
  "s04-the-great-debate": ["brave", "teaching", "counting", "hero"],
  "s05-son-of-the-sea": ["attention", "magic", "happy-tear", "delighted"],
  "s06-dancers-who-laughed": ["worried", "meditating", "shocked", "hourglass"],
  "s07-test-in-the-north": ["big-love", "cosy-scarf", "brave", "party"],
  "s08-court-that-laughed": ["grumpy", "laugh", "teaching", "namaste"],
  "s09-the-kings-dream": ["sleeping", "gasp", "overwhelmed", "serene"],
  "s10-one-foot-in-the-stirrup": ["reading", "hiker", "shh", "meditating-glow"],
  "s11-what-is-your-light": ["long-ago", "lantern", "awe-light"],
  "s12-mithila-burning": ["shocked", "big-love", "scroll"],
  "s13-sulabha": ["wondering", "grumpy", "heart-hands", "shh"],
  "s14-watching-the-thoughts": ["overwhelmed", "worried", "serene", "meditating-glow"],
  "s15-shuka-and-the-bowl": ["lotus", "arms-crossed", "magnifier", "king"],
  "s16-jealous-disciples": ["grumpy", "shocked", "serene", "explain"],
  "s17-janaka-and-hell": ["quiet-tear", "please", "big-love", "rainbow"],
  "s18-fire-and-sandal": ["scales", "phew"],
};

/**
 * Grandpa's face for every beat (card) of every text page: BEAT_MOODS[story][page][beat]. Pages that are
 * interactive are empty arrays. The build fails if a page's count doesn't match its beats.
 */
const BEAT_MOODS: Record<string, GrandpaMood[][]> = {
  "s01-voice-from-the-womb": [
    ["long-ago", "approve", "big-love", "content-glow"],
    ["heart-eyes", "campfire", "comfort-child", "attention", "oh", "shocked"],
    ["worried", "drama-cape", "sad-tear"],
    ["map", "gasp", "quiet-tear", "comfort-child"],
  ],
  "s02-not-your-fathers-lap": [
    ["read-with-kids", "bright-idea", "shh"],
    ["attention", "hug-child", "oops", "quiet-tear"],
    ["sad-tear", "moved"],
    ["courage", "explain", "point-with-kid", "hiker"],
  ],
  "s03-boy-at-the-gate": [
    ["king", "arms-crossed", "scales", "approve"],
    ["skeptical", "grumpy", "teaching", "starstruck"],
    [],
    ["surprised", "worried"],
  ],
  "s04-the-great-debate": [
    ["drama-cape", "courage", "wink-point"],
    ["counting", "gasp"],
    [],
    ["tell-dramatic", "oh", "sparkler", "trophy"],
  ],
  "s05-son-of-the-sea": [
    ["scales", "explain"],
    ["surprised", "magic"],
    ["jazz-hands", "happy-tear", "hug-child", "bye"],
    ["hiker", "point-with-kid", "rainbow", "lotus"],
  ],
  "s06-dancers-who-laughed": [
    ["tell-dramatic", "rain-cloud", "worried", "storybook"],
    ["meditating", "music", "heart-hands", "please", "approve"],
    ["gasp", "oops", "grumpy", "hopeful"],
    ["hourglass"],
  ],
  "s07-test-in-the-north": [
    ["heart-eyes", "map"],
    ["dream-mountains", "arms-crossed"],
    ["shh", "worried", "courage", "safe-shield"],
    ["awe-light", "party-horn"],
  ],
  "s08-court-that-laughed": [
    ["king", "worried", "grumpy"],
    ["laugh", "wondering"],
    ["attention", "teaching", "temple-dream"],
    ["shh", "namaste", "story-magic"],
  ],
  "s09-the-kings-dream": [
    ["yawn", "shocked", "sad-tear", "oops", "gasp"],
    ["wake-up", "king", "puzzled"],
    ["gears", "overwhelmed", "wondering", "shrug", "worried"],
    ["listening", "explain", "bright-idea", "serene"],
  ],
  "s10-one-foot-in-the-stirrup": [
    ["reading", "skeptical", "grumpy"],
    ["brave", "hiker", "attention", "king"],
    ["explain", "namaste", "shh", "meditating-glow"],
    ["happy-tear", "starry-night"],
  ],
  "s11-what-is-your-light": [["king", "wink-point"], [], []],
  "s12-mithila-burning": [
    ["shocked", "overwhelmed", "serene", "content-glow"],
    ["skeptical", "big-love"],
    ["scroll"],
  ],
  "s13-sulabha": [
    ["king", "wondering", "magnifier"],
    ["magic", "drama-cape"],
    ["listening", "scales", "hug-world"],
    ["oh", "shh"],
  ],
  "s14-watching-the-thoughts": [
    ["meditating", "shh", "oops", "overwhelmed", "yawn"],
    ["please", "worried", "warm-laugh", "gears"],
    ["hiker", "laugh", "bright-idea", "teaching"],
    ["meditating", "daydream", "wink-point", "chuckle", "meditating-glow", "happy-tear", "approve"],
  ],
  "s15-shuka-and-the-bowl": [
    ["lotus", "attention", "king", "puzzled", "hiker"],
    ["arms-crossed", "jazz-hands", "binoculars"],
    ["skeptical", "oh", "magnifier", "trophy", "wink-point", "chuckle"],
    ["content-glow", "king", "teaching", "namaste"],
  ],
  "s16-jealous-disciples": [
    ["teaching", "king", "grumpy"],
    ["shh", "shocked", "oops", "meditating"],
    ["gasp", "worried", "serene"],
    ["phew", "explain"],
  ],
  "s17-janaka-and-hell": [
    ["quiet-tear", "worried"],
    ["surprised", "wondering", "heart-hands", "please"],
    ["attention", "arms-crossed", "big-love"],
    ["rainbow"],
  ],
  "s18-fire-and-sandal": [
    ["attention", "scales", "explain"],
    ["phew", "serene"],
  ],
};

/** Pages rebuilt as interactions. Text is copied verbatim from the markdown page it replaces. */
const INTERACTIVE: Record<string, Record<number, StoryPage | null>> = {
  "s03-boy-at-the-gate": {
    2: {
      kind: "riddle",
      title: "Janaka’s riddles",
      intro: [
        "King Janaka wanted to test this unusual boy himself. He asked him riddles, the kind that hide a deep truth behind simple words.",
      ],
      riddles: [
        {
          label: "First riddle",
          question: "Who truly understands the thing that has 30 parts, 12 parts, 24 parts and 360 spokes?",
          answer: [
            "**Ashtavakra's answer:** the **year**. A month has 30 days. A year has 12 months and 24 half-months (fortnights), and 360 days turn like the spokes of a wheel. Time itself is a turning wheel.",
          ],
        },
        {
          label: "Second riddle",
          question:
            "Who knows the two that run together like a pair of mares yoked to one chariot, swooping down like hawks? Who gives birth to them?",
          answer: [
            "**Ashtavakra's answer:** they are like **thunder and lightning**, a pair born together from the cloud. (Teachers often add a deeper reading: the \"pair\" are the troubles that run through every life, and both are born of the mind.)",
          ],
        },
        {
          label: "Third riddle, four questions at once",
          question:
            "What does not close its eyes even when it sleeps? What does not move after it is born? What has no heart? And what grows by its own speed?",
          answer: [
            "**Ashtavakra's answer:**",
            "- A **fish** sleeps with its eyes open.",
            "- An **egg** does not move after it is born.",
            "- A **stone** has no heart.",
            "- A **river** grows by its own rushing.",
          ],
        },
      ],
    },
  },
  "s04-the-great-debate": {
    2: {
      kind: "ladder",
      title: "The numbers climb",
      intro: ["Here is how it went, simplified. Tap each step to climb the numbers with them!"],
      steps: [
        { n: 1, who: "vandin", said: "There is one fire, though it burns in many forms. One sun lights the whole world. One Indra rules the gods. One Yama rules the dead.", more: "**Indra** is the king of the gods, who brings rain and thunder. **Yama** is the god who rules over the dead." },
        { n: 2, who: "ashtavakra", said: "Two friends, Indra and Agni, move together. The divine Ashvins are two. A chariot has two wheels. Husband and wife are two, joined together.", more: "**Agni** is the god of fire. The **Ashvins** are twin horsemen, the doctors of the gods, who ride out at dawn." },
        { n: 3, who: "vandin", said: "Three worlds. Three Vedas. Three times a day the sacred rites are done. Three kinds of beings, born from different actions.", more: "**Three worlds:** the earth, the sky and heaven. **Three Vedas:** the Rig Veda, the Yajur Veda and the Sama Veda. **Three times a day:** at sunrise, at noon and at sunset." },
        { n: 4, who: "ashtavakra", said: "Four stages of life. Four directions. A cow stands on four legs.", more: "**Four stages of life:** student, householder, forest-dweller and wandering monk. **Four directions:** north, south, east and west." },
        { n: 5, who: "vandin", said: "Five sacred fires. Five senses. Five rivers.", more: "**Five sacred fires:** the home fire, the offering fire, the southern fire, the hall fire and the guest fire. **Five senses:** seeing, hearing, smelling, tasting and touching. **Five rivers:** many tellers take these to be the rivers of Punjab, the \"land of five waters\": Jhelum, Chenab, Ravi, Beas and Sutlej." },
        { n: 6, who: "ashtavakra", said: "Six seasons in a year. The six stars of the Krittika (Pleiades).", more: "**Six seasons:** spring, summer, the rains, autumn, early winter and late winter. The **Krittikas** are a little cluster of stars. In the old stories, these star-mothers looked after baby Kartikeya." },
        { n: 7, who: "vandin", said: "Seven great sages. Seven notes, as on the seven strings of the vina.", more: "**Seven great sages:** one old list names Gautama, Bharadvaja, Vishvamitra, Jamadagni, Vasishtha, Kashyapa and Atri (other books give other names). At night they shine as the seven bright stars of the Big Dipper. **Seven notes:** Sa, Re, Ga, Ma, Pa, Dha, Ni." },
        { n: 8, who: "ashtavakra", said: "Eight Vasus, the shining gods. Eight legs of the mythical sharabha.", more: "**Eight Vasus:** the Upanishad told at Janaka's own court names them as fire, earth, wind, sky, sun, heaven, moon and stars. The **sharabha** is a make-believe giant beast with eight legs, said to be stronger than a lion." },
        { n: 9, who: "vandin", said: "Nine verses to kindle the sacred fire.", more: "As each stick of wood is laid on the fire, the priest chants a verse, as if gently waking the flames up." },
        { n: 10, who: "ashtavakra", said: "Ten directions. Ten hundreds make a thousand. A child grows ten (lunar) months in the womb.", more: "**Ten directions:** north, south, east and west; the four corners in between; and up and down. A **lunar month** is the time from one full moon to the next, about four weeks." },
        { n: 11, who: "vandin", said: "Eleven Rudras, the storm-gods.", more: "**Eleven Rudras:** the Upanishad told at Janaka's court says they are the ten life-powers in a person, with the mind as the eleventh. *Rudra* comes from a word meaning \"to make cry\", because when they leave the body, people weep." },
        { n: 12, who: "ashtavakra", said: "Twelve months in a year. Twelve Adityas, the sun-gods.", more: "The **Adityas** are the shining sons of Aditi, such as Mitra, Varuna, Indra and Vishnu. The Upanishad told at Janaka's court says the twelve Adityas *are* the twelve months, carrying the whole world along through the year." },
      ],
      ending: ["The hall held its breath. Back and forth they went, neither one slipping."],
    },
  },
  "s11-what-is-your-light": {
    1: {
      kind: "lights",
      title: "The question",
      intro: ["One day Janaka asked Yajnavalkya a simple-sounding question. Tap each light to hear the next question and answer."],
      lights: [
        {
          label: "Sun",
          emoji: "☀️",
          ask: "\"**What is the light of a person?** By what light does a person sit, go out, work and come home?\"",
          answer: "\"**The sun**. By the light of the sun a person sits, goes out, works and returns.\"",
        },
        { label: "Moon", emoji: "🌙", ask: "\"And when the sun has set?\"", answer: "\"Then **the moon** is his light.\"" },
        { label: "Fire", emoji: "🔥", ask: "\"And when the sun has set, and the moon has set?\"", answer: "\"Then **fire** is his light.\"" },
        {
          label: "Speech",
          emoji: "🗣️",
          ask: "\"And when the sun has set, the moon has set, and the fire has gone out?\"",
          answer: "\"Then **speech** is his light. Even in darkness, when someone calls out, you can go towards the voice.\"",
        },
      ],
      finalAsk:
        "\"And when the sun has set, the moon has set, the fire has gone out, and **speech is silent**, what is the light of a person then?\"",
      finalAnswer: "\"**Then the Self itself is his light.** By the light of the Self he sits, goes out, works and returns.\"",
      after: [
        "Think of a dream. There is no sun in your bedroom, no lamp, no voice. Yet in the dream you see whole cities, faces, colours. What is lighting them up? Your own awareness. That light never goes out.",
      ],
    },
    // Page 3 ("The last light") is folded into the lights interaction above.
    2: null,
  },
};

/** A translation's words (generated/stories.<lang>.json): same pages and paragraphs as the English story. */
export interface StoryWords {
  id: string;
  title: string;
  subtitle: string;
  sourceBadge: string;
  pages: { title: string; body: string[] }[];
  reflection: { question: string; reveal: string };
  teaches: string[];
}

/** Translated interactive pages, by story id and page index (null = folded into another page, as in English). */
export type InteractivePages = Record<string, Record<number, StoryPage | null>>;

const opensWith = (b: string) => (b.startsWith("- ") ? "list" : b.startsWith("> ") ? "callout" : /^["“]/.test(b.replace(/^\*+/, "")) ? "quote" : "text");

/**
 * Builds a story. With a translation, Grandpa's faces, beats, sources and interactive pages keep the English
 * structure exactly — paragraph i of a page is card-for-card the same moment in every language.
 */
export function buildStory(raw: RawStory, words?: StoryWords, interactive?: InteractivePages): Story {
  const sources = SOURCES[raw.id];
  if (!sources) throw new Error(`No sources for story ${raw.id}`);
  const overrides = INTERACTIVE[raw.id] ?? {};
  const pages: StoryPage[] = [];
  const moods = GRANDPA_MOODS[raw.id];
  if (!moods || moods.length !== raw.pages.length) throw new Error(`Grandpa moods don't match pages for ${raw.id}`);
  if (words && words.teaches.length !== raw.teaches.length) throw new Error(`${raw.id}: translation teaches ${words.teaches.length} things, English ${raw.teaches.length}`);
  if (words && words.pages.length !== raw.pages.length) throw new Error(`${raw.id}: translation has ${words.pages.length} pages, English has ${raw.pages.length}`);
  raw.pages.forEach((p, i) => {
    if (i in overrides) {
      const o = words ? interactive?.[raw.id]?.[i] : overrides[i];
      if (words && o === undefined) throw new Error(`${raw.id} page ${i + 1}: missing translated interactive page`);
      if (o) pages.push({ ...o, grandpa: moods[i] });
      return;
    }
    const chunks = splitBeats(p.body);
    const beatMoods = BEAT_MOODS[raw.id]?.[i] ?? [];
    if (beatMoods.length !== chunks.length)
      throw new Error(`${raw.id} page ${i + 1}: ${chunks.length} beats but ${beatMoods.length} moods`);
    let title = p.title;
    let body = p.body;
    let blocks = chunks;
    if (words) {
      const t = words.pages[i];
      if (t.body.length !== p.body.length) throw new Error(`${raw.id} page ${i + 1}: translation has ${t.body.length} paragraphs, English has ${p.body.length}`);
      t.body.forEach((b, k) => {
        if (opensWith(b) !== opensWith(p.body[k])) throw new Error(`${raw.id} page ${i + 1} paragraph ${k + 1}: translation is a ${opensWith(b)}, English is a ${opensWith(p.body[k])}`);
      });
      let at = 0;
      blocks = chunks.map((c) => t.body.slice(at, (at += c.length)));
      title = t.title;
      body = t.body;
    }
    const beats = blocks.map((b, n) => ({ blocks: b, mood: beatMoods[n], kind: beatKind(b) }));
    pages.push({ kind: "text", title, body, beats, grandpa: moods[i] });
  });
  return {
    id: raw.id,
    title: words?.title ?? raw.title,
    subtitle: words?.subtitle ?? raw.subtitle,
    sourceKind: raw.sourceKind as Story["sourceKind"],
    sourceBadge: words?.sourceBadge ?? raw.sourceBadge,
    readingTime: raw.readingTime,
    pages,
    reflection: words?.reflection ?? raw.reflection,
    teaches: words?.teaches ?? raw.teaches,
    versionNotes: raw.versionNotes,
    sources,
  };
}

/** The English words of every story, for building translations. */
export const RAW_STORIES = RAW;

export const STORIES: Story[] = RAW.map((r) => buildStory(r));

export function getStory(id: string) {
  return STORIES.find((s) => s.id === id);
}

export const SOURCE_KIND_LABEL: Record<Story["sourceKind"], string> = {
  mahabharata: "From the Mahabharata",
  purana: "From the Puranas",
  upanishad: "From the Upanishads",
  "later-tradition": "Later teaching tale — not in the Mahabharata",
};
