import type { GrandpaMood } from "../grandpa";

/**
 * Content model for every scroll (text collection) in the app.
 *
 * All learning content lives in plain data files under `lib/content/<collection>/` so new
 * stories and chapters can be added without touching the UI.
 */

/** Characters the illustrated scenes know how to draw. See `components/characters/Character.tsx`. */
export type CharacterId =
  | "ashtavakra"
  | "ashtavakra-straight"
  | "janaka"
  | "uddalaka"
  | "kahoda"
  | "sujata"
  | "svetaketu"
  | "vandin"
  | "gatekeeper"
  | "apsara"
  | "vyasa"
  | "arjuna"
  | "old-woman"
  | "disa"
  | "sulabha"
  | "yajnavalkya"
  | "vadanya"
  | "scholar"
  | "beggar"
  | "bhishma"
  | "student";

/** Backdrops the illustrated scenes know how to draw. See `components/scene/SceneArt.tsx`. */
export type SceneId =
  | "ashram"
  | "road"
  | "gate"
  | "court"
  | "sea"
  | "river"
  | "sky"
  | "north"
  | "night"
  | "fire";

export type SourceKind = "mahabharata" | "purana" | "upanishad" | "later-tradition";

/**
 * Rich text used in story pages and chapter overviews: each entry is one paragraph.
 * Lines starting with "- " are grouped into a bullet list, "> " is a callout, and **bold** / *italic* work inline.
 */
export type RichText = string[];

export interface StoryPageBase {
  /** Short heading for the page, e.g. "The night of recitation". */
  title: string;
  /** How Grandpa feels telling this page — one of the moods in lib/grandpa.ts. */
  grandpa?: GrandpaMood;
  scene: SceneId;
  cast: CharacterId[];
  /** Who is talking on this page, if anyone — drawn with a speech bubble. */
  speaker?: CharacterId;
}

/** One moment of a story, shown as one sliding card with Grandpa's face for that moment. */
export interface Beat {
  /** RichText blocks for this card (a paragraph, or a lead-in line plus its list). */
  blocks: RichText;
  mood: GrandpaMood;
  /** "dialogue" when the card is mainly someone speaking, "callout" for prompts like "Pause and guess". */
  kind: "narration" | "dialogue" | "callout";
}

export interface TextPage extends StoryPageBase {
  kind: "text";
  body: RichText;
  beats: Beat[];
}

/** Riddles the child tries to answer in their head before revealing, one at a time. */
export interface RiddlePage extends StoryPageBase {
  kind: "riddle";
  intro?: RichText;
  riddles: { label: string; question: string; answer: RichText }[];
}

/** The one-to-thirteen counting debate, climbed one tap at a time. */
export interface LadderPage extends StoryPageBase {
  kind: "ladder";
  intro: RichText;
  steps: { n: number; who: "vandin" | "ashtavakra"; said: string }[];
  ending: RichText;
}

/** A sequence of lights that go out one by one until only the last remains. */
export interface LightsPage extends StoryPageBase {
  kind: "lights";
  intro: RichText;
  lights: { label: string; emoji: string; ask: string; answer: string }[];
  finalAsk: string;
  finalAnswer: string;
  after?: RichText;
}

export type StoryPage = TextPage | RiddlePage | LadderPage | LightsPage;

export interface Source {
  label: string;
  url?: string;
}

export interface Reflection {
  question: string;
  reveal: string;
}

export interface Story {
  id: string;
  title: string;
  subtitle: string;
  sourceKind: SourceKind;
  /** Short human label for where the story comes from, e.g. "From the Mahabharata · Vana Parva 132". */
  sourceBadge: string;
  readingTime: string;
  /** The character shown for this story on the journey map. */
  hero: CharacterId;
  pages: StoryPage[];
  reflection: Reflection;
  teaches: string[];
  /** Notes on where retellings or the source disagree. */
  versionNotes: string[];
  sources: Source[];
}

export type Speaker = "Janaka" | "Ashtavakra";

export interface KeyVerse {
  ref: string;
  speaker: Speaker;
  /** Original plain-English paraphrase (ours, not a quotation). */
  paraphrase: string;
  /** John Richards' public-domain translation, quoted exactly — only when fetched from the source. */
  richards?: string;
  sanskritIAST?: string;
}

/** Which interactive picture to show for a chapter. See `components/visuals/`. */
export type VisualSpec =
  | { kind: "screen" }
  | { kind: "gold" }
  | { kind: "space"; mode: "room" | "smoke" }
  | { kind: "boat" }
  | {
      kind: "let-go";
      labels: string[];
      icon: string;
      prompt: string;
      centerBefore: string;
      centerAfter: string;
      settled: string;
    }
  | { kind: "sugar" }
  | { kind: "monkey" }
  | { kind: "todo" }
  | { kind: "weather" }
  | { kind: "mud" }
  | { kind: "happily"; who: CharacterId; actions: { label: string; emoji: string }[] }
  | { kind: "dream" }
  | { kind: "sleep" }
  | { kind: "lake" }
  | { kind: "thorns"; labels: string[] }
  | { kind: "play" };

export interface Chapter {
  number: number;
  title: string;
  altTitles: string[];
  speaker: Speaker;
  /** Shown when the speaker needs explaining (chapter 1) or editions disagree (4 and 6). */
  speakerNote?: string;
  editionsDiffer?: boolean;
  verseCount: number;
  inOneLine: string;
  whereWeAre: string;
  overview: RichText;
  /** Chapter 18 only: its four movements. */
  movements?: { title: string; verses: string; body: RichText }[];
  keyVerses: KeyVerse[];
  analogy: { title: string; text: string; visual: VisualSpec };
  reflection: Reflection;
  practice: { title: string; text: string };
  commentatorNotes: RichText;
}

export interface GlossaryTerm {
  term: string;
  iast: string;
  meaning: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  answer: number;
  /** Shown after answering — why the right answer is right. */
  why: string;
  /** What the question is about, so feedback can point back to a story or chapter. */
  link?: { label: string; href: string };
}

export interface Collection {
  slug: string;
  title: string;
  subtitle: string;
  blurb: string;
  available: boolean;
}
