import type { GrandpaMood } from "../grandpa";

/**
 * Content model for every scroll (text collection) in the app.
 *
 * All learning content lives in plain data files under `lib/content/<collection>/` so new
 * stories and chapters can be added without touching the UI.
 */

export type SourceKind = "mahabharata" | "purana" | "upanishad" | "later-tradition" | "minor-upanishad";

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
  /** `more`: Grandpa explaining who or what the numbered things are, shown on "Who are they?". */
  steps: { n: number; who: "vandin" | "ashtavakra"; said: string; more?: string }[];
  /** The two debaters' names in the story's language (English when missing). */
  names?: { vandin: string; ashtavakra: string };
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
  /** The asker's and answerer's names in the story's language (English when missing). */
  names?: { asker: string; answerer: string };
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

/** Telugu words for a picture's own text, in the same order as the English (`options` follows `actions`). */
export interface VisualTelugu {
  prompt?: string;
  labels?: string[];
  settled?: string;
  options?: string[];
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
      te?: VisualTelugu;
    }
  | { kind: "sugar" }
  | { kind: "monkey" }
  | { kind: "todo" }
  | { kind: "weather" }
  | { kind: "mud" }
  | { kind: "happily"; actions: { label: string; mood: GrandpaMood }[]; te?: VisualTelugu }
  | { kind: "dream" }
  | { kind: "sleep" }
  | { kind: "lake" }
  | { kind: "thorns"; labels: string[]; te?: VisualTelugu }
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

export interface Collection {
  slug: string;
  title: string;
  subtitle: string;
  blurb: string;
  available: boolean;
  /** Where its path lives (on the Me page). */
  href: string;
  /** The same words in Telugu. */
  te?: { title: string; subtitle: string; blurb: string };
}
