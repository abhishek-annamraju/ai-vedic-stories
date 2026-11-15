import type { CharacterId, SceneId, Source, Story, StoryPage } from "../types";
import RAW from "./generated/stories.json";
import type { GrandpaMood } from "../../grandpa";
import { beatKind, splitBeats } from "../beats";

/**
 * Ashtavakra stories. The words come from content/ashtavakra/0{1,2}-stories-*.md (via
 * `npm run content`); this file only adds the staging — which scene and characters each page shows —
 * and turns three pages into small interactions (the riddles, the counting ladder, the lights).
 * Interactive pages copy their text from the markdown word for word.
 */

type RawStory = (typeof RAW)[number];
type Stage = [scene: SceneId, cast: CharacterId[], speaker?: CharacterId];

const GANGULI_132 = { label: "Mahabharata, Vana Parva 132 (Ganguli, public domain)", url: "https://www.wisdomlib.org/hinduism/book/the-mahabharata-mohan/d/doc7411.html" };
const GANGULI_133 = { label: "Mahabharata, Vana Parva 133 (Ganguli, public domain)", url: "https://www.wisdomlib.org/hinduism/book/the-mahabharata-mohan/d/doc7412.html" };
const GANGULI_134 = { label: "Mahabharata, Vana Parva 134 (Ganguli, public domain)", url: "https://www.swaveda.com/texts/mahabharata/3134/" };

const STAGING: Record<string, { hero: CharacterId; pages: Stage[]; sources: Source[] }> = {
  "s01-voice-from-the-womb": {
    hero: "sujata",
    pages: [
      ["ashram", ["uddalaka", "kahoda", "student"]],
      ["night", ["kahoda", "sujata", "student"], "sujata"],
      ["ashram", ["kahoda", "sujata"], "kahoda"],
      ["court", ["kahoda", "vandin"]],
    ],
    sources: [GANGULI_132],
  },
  "s02-not-your-fathers-lap": {
    hero: "svetaketu",
    pages: [
      ["ashram", ["svetaketu", "ashtavakra"]],
      ["ashram", ["uddalaka", "ashtavakra", "svetaketu"], "svetaketu"],
      ["ashram", ["sujata", "ashtavakra"], "ashtavakra"],
      ["night", ["ashtavakra", "svetaketu"], "ashtavakra"],
    ],
    sources: [GANGULI_132],
  },
  "s03-boy-at-the-gate": {
    hero: "gatekeeper",
    pages: [
      ["road", ["ashtavakra", "svetaketu", "janaka"], "ashtavakra"],
      ["gate", ["gatekeeper", "ashtavakra"], "gatekeeper"],
      ["court", ["janaka", "ashtavakra"], "janaka"],
      ["court", ["janaka", "ashtavakra"], "janaka"],
    ],
    sources: [GANGULI_133],
  },
  "s04-the-great-debate": {
    hero: "vandin",
    pages: [
      ["court", ["vandin", "ashtavakra", "janaka"], "ashtavakra"],
      ["court", ["vandin", "ashtavakra"]],
      ["court", ["vandin", "ashtavakra"]],
      ["court", ["scholar", "ashtavakra", "vandin"], "ashtavakra"],
    ],
    sources: [GANGULI_134],
  },
  "s05-son-of-the-sea": {
    hero: "kahoda",
    pages: [
      ["court", ["scholar", "ashtavakra", "janaka"], "ashtavakra"],
      ["sea", ["vandin"], "vandin"],
      ["sea", ["kahoda", "ashtavakra"], "kahoda"],
      ["river", ["ashtavakra-straight", "kahoda"], "kahoda"],
    ],
    sources: [GANGULI_134],
  },
  "s06-dancers-who-laughed": {
    hero: "apsara",
    pages: [
      ["night", ["arjuna", "vyasa"], "arjuna"],
      ["river", ["apsara", "ashtavakra"], "ashtavakra"],
      ["river", ["apsara", "ashtavakra"], "ashtavakra"],
      ["night", ["vyasa", "arjuna"], "vyasa"],
    ],
    sources: [
      {
        label: "Vishnu Purana, Book 5, Chapter 38 (Wilson 1840, public domain)",
        url: "https://www.wisdomlib.org/hinduism/book/vishnu-purana-wilson/d/doc116060.html",
      },
    ],
  },
  "s07-test-in-the-north": {
    hero: "disa",
    pages: [
      ["ashram", ["ashtavakra-straight", "vadanya"], "vadanya"],
      ["north", ["ashtavakra-straight"]],
      ["north", ["old-woman", "ashtavakra-straight"], "ashtavakra-straight"],
      ["north", ["disa", "ashtavakra-straight"], "disa"],
    ],
    sources: [
      {
        label: "Mahabharata, Anushasana Parva 19–21 (Ganguli, public domain)",
        url: "https://www.wisdomlib.org/hinduism/book/the-mahabharata-mohan/d/doc826344.html",
      },
    ],
  },
  "s08-court-that-laughed": {
    hero: "scholar",
    pages: [
      ["court", ["scholar", "ashtavakra", "student"]],
      ["court", ["janaka", "ashtavakra"], "janaka"],
      ["court", ["ashtavakra", "scholar"], "ashtavakra"],
      ["court", ["janaka", "ashtavakra"], "janaka"],
    ],
    sources: [
      { label: "Osho, Ashtavakra: Mahageeta (Hindi talks, Pune, 1976)" },
      {
        label: "Swami Chinmayananda, Ashtavakra Gita (gentler version)",
        url: "https://www.estudantedavedanta.net/ASHTAVAKRA_GITA_Chinmayananda.pdf",
      },
    ],
  },
  "s09-the-kings-dream": {
    hero: "janaka",
    pages: [
      ["night", ["beggar"]],
      ["court", ["janaka"]],
      ["court", ["janaka", "scholar"], "janaka"],
      ["court", ["ashtavakra", "janaka"], "ashtavakra"],
    ],
    sources: [
      {
        label: "Popular retellings, e.g. Sathya Sai, The Eternal Companion (Vol. 4, Issue 4)",
        url: "https://www.sathyasai.org/eternal-companion/volume4/issue4",
      },
    ],
  },
  "s10-one-foot-in-the-stirrup": {
    hero: "ashtavakra",
    pages: [
      ["court", ["janaka", "scholar"], "janaka"],
      ["road", ["ashtavakra", "janaka"], "ashtavakra"],
      ["road", ["ashtavakra", "janaka"], "ashtavakra"],
      ["night", ["janaka", "ashtavakra"]],
    ],
    sources: [
      { label: "Ramana Maharshi, Spiritual Stories (Sri Ramanasramam); Suri Nagamma, letter of 24 April 1948" },
      {
        label: "Sadhguru, “The Story of Ashtavakra and Janaka”",
        url: "https://isha.sadhguru.org/en/wisdom/audio/the-story-of-ashtavakra-and-janaka",
      },
    ],
  },
  "s11-what-is-your-light": {
    hero: "yajnavalkya",
    pages: [
      ["ashram", ["janaka", "yajnavalkya"]],
      ["night", ["janaka", "yajnavalkya"], "yajnavalkya"],
    ],
    sources: [
      {
        label: "Brihadaranyaka Upanishad 4.3.1–4.3.7",
        url: "https://www.wisdomlib.org/hinduism/book/the-brihadaranyaka-upanishad/d/doc120049.html",
      },
    ],
  },
  "s12-mithila-burning": {
    hero: "janaka",
    pages: [
      ["fire", ["janaka"], "janaka"],
      ["court", ["janaka"]],
      ["court", ["bhishma"], "bhishma"],
    ],
    sources: [
      { label: "Mahabharata, Shanti Parva 12.17 and 12.218 (Ganguli numbering)" },
      {
        label: "“Politics without Fear: King Janaka and Sovereignty in the Mahabharata”, Religions 13 (2022)",
        url: "https://doi.org/10.3390/rel13100898",
      },
    ],
  },
  "s13-sulabha": {
    hero: "sulabha",
    pages: [
      ["road", ["sulabha"]],
      ["court", ["sulabha", "janaka"], "janaka"],
      ["court", ["sulabha", "janaka"], "sulabha"],
      ["court", ["janaka", "sulabha"]],
    ],
    sources: [{ label: "Mahabharata, Shanti Parva 320–321 (Ganguli)", url: "https://sacred-texts.com/hin/m12/m12c020.htm" }],
  },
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
};

/** Pages rebuilt as interactions. Text is copied verbatim from the markdown page it replaces. */
const INTERACTIVE: Record<string, Record<number, StoryPage | null>> = {
  "s03-boy-at-the-gate": {
    2: {
      kind: "riddle",
      title: "Janaka’s riddles",
      scene: "court",
      cast: ["janaka", "ashtavakra"],
      speaker: "janaka",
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
      scene: "court",
      cast: ["vandin", "ashtavakra"],
      intro: ["Here is how it went, simplified. Tap each step to climb the numbers with them!"],
      steps: [
        { n: 1, who: "vandin", said: "There is one fire, though it burns in many forms. One sun lights the whole world. One Indra rules the gods. One Yama rules the dead." },
        { n: 2, who: "ashtavakra", said: "Two friends, Indra and Agni, move together. The divine Ashvins are two. A chariot has two wheels. Husband and wife are two, joined together." },
        { n: 3, who: "vandin", said: "Three worlds. Three Vedas. Three times a day the sacred rites are done. Three kinds of beings, born from different actions." },
        { n: 4, who: "ashtavakra", said: "Four stages of life. Four directions. A cow stands on four legs." },
        { n: 5, who: "vandin", said: "Five sacred fires. Five senses. Five rivers." },
        { n: 6, who: "ashtavakra", said: "Six seasons in a year. The six stars of the Krittika (Pleiades)." },
        { n: 7, who: "vandin", said: "Seven great sages. Seven notes, as on the seven strings of the vina." },
        { n: 8, who: "ashtavakra", said: "Eight Vasus, the shining gods. Eight legs of the mythical sharabha." },
        { n: 9, who: "vandin", said: "Nine verses to kindle the sacred fire." },
        { n: 10, who: "ashtavakra", said: "Ten directions. Ten hundreds make a thousand. A child grows ten (lunar) months in the womb." },
        { n: 11, who: "vandin", said: "Eleven Rudras, the storm-gods." },
        { n: 12, who: "ashtavakra", said: "Twelve months in a year. Twelve Adityas, the sun-gods." },
      ],
      ending: ["The hall held its breath. Back and forth they went, neither one slipping."],
    },
  },
  "s11-what-is-your-light": {
    1: {
      kind: "lights",
      title: "The question",
      scene: "night",
      cast: ["janaka", "yajnavalkya"],
      speaker: "yajnavalkya",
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

function build(raw: RawStory): Story {
  const stage = STAGING[raw.id];
  if (!stage) throw new Error(`No staging for story ${raw.id}`);
  const overrides = INTERACTIVE[raw.id] ?? {};
  const pages: StoryPage[] = [];
  const moods = GRANDPA_MOODS[raw.id];
  if (!moods || moods.length !== raw.pages.length) throw new Error(`Grandpa moods don't match pages for ${raw.id}`);
  raw.pages.forEach((p, i) => {
    if (i in overrides) {
      const o = overrides[i];
      if (o) pages.push({ ...o, grandpa: moods[i] });
      return;
    }
    const [scene, cast, speaker] = stage.pages[i] ?? stage.pages[stage.pages.length - 1];
    const chunks = splitBeats(p.body);
    const beatMoods = BEAT_MOODS[raw.id]?.[i] ?? [];
    if (beatMoods.length !== chunks.length)
      throw new Error(`${raw.id} page ${i + 1}: ${chunks.length} beats but ${beatMoods.length} moods`);
    const beats = chunks.map((blocks, b) => ({ blocks, mood: beatMoods[b], kind: beatKind(blocks) }));
    pages.push({ kind: "text", title: p.title, body: p.body, beats, scene, cast, speaker, grandpa: moods[i] });
  });
  return {
    id: raw.id,
    title: raw.title,
    subtitle: raw.subtitle,
    sourceKind: raw.sourceKind as Story["sourceKind"],
    sourceBadge: raw.sourceBadge,
    readingTime: raw.readingTime,
    hero: stage.hero,
    pages,
    reflection: raw.reflection,
    teaches: raw.teaches,
    versionNotes: raw.versionNotes,
    sources: stage.sources,
  };
}

export const STORIES: Story[] = RAW.map(build);

export function getStory(id: string) {
  return STORIES.find((s) => s.id === id);
}

export const SOURCE_KIND_LABEL: Record<Story["sourceKind"], string> = {
  mahabharata: "From the Mahabharata",
  purana: "From the Puranas",
  upanishad: "From the Upanishads",
  "later-tradition": "Later teaching tale — not in the Mahabharata",
};
