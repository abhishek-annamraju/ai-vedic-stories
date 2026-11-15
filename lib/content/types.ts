/**
 * Content model for every scroll (text collection) in the app.
 *
 * All learning content lives in plain data files under `lib/content/<collection>/` so new
 * stories and chapters can be added (or the draft retellings replaced) without touching the UI.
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

export interface StoryPageBase {
  scene: SceneId;
  cast: CharacterId[];
  /** Who is talking on this page, if anyone — drawn with a speech bubble. */
  speaker?: CharacterId;
}

export interface TextPage extends StoryPageBase {
  kind: "text";
  text: string;
}

/** A riddle the child tries to answer in their head before revealing. */
export interface RiddlePage extends StoryPageBase {
  kind: "riddle";
  intro?: string;
  question: string;
  answer: string;
}

/** The one-to-thirteen counting debate, climbed one tap at a time. */
export interface LadderPage extends StoryPageBase {
  kind: "ladder";
  intro: string;
  /** Number → what was said, only for the numbers the source actually records. */
  steps: { n: number; who: "vandin" | "ashtavakra"; said: string }[];
  ending: string;
}

/** A sequence of lights that go out one by one until only the last remains. */
export interface LightsPage extends StoryPageBase {
  kind: "lights";
  intro: string;
  lights: { label: string; emoji: string; question: string }[];
  finalAnswer: string;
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
  /** One-line hook shown on the journey map. */
  tagline: string;
  sourceKind: SourceKind;
  /** Short human label for where the story comes from, e.g. "Mahabharata · Vana Parva 132". */
  sourceBadge: string;
  pages: StoryPage[];
  /** Notes on where retellings or the source disagree. */
  versionNotes?: string[];
  teaches: string[];
  reflection: Reflection;
  sources: Source[];
  /** True while the retelling is a short draft waiting for the full text. */
  draft?: boolean;
}

export type Speaker = "Janaka" | "Ashtavakra";

export interface KeyVerse {
  ref: string;
  speaker: Speaker;
  /** John Richards' public-domain translation — quoted exactly, never paraphrased. */
  translation: string;
  /** Child-friendly explanation in our own words. */
  gloss: string;
  sanskritIAST?: string;
}

/** Which interactive picture to show for a chapter. See `components/visuals/`. */
export type VisualSpec =
  | { kind: "witness" }
  | { kind: "wave" }
  | { kind: "rope-snake" }
  | { kind: "space"; mode: "jar" | "smoke" }
  | { kind: "gold" }
  | { kind: "boat" }
  | { kind: "clouds"; labels: string[]; settled: string }
  | { kind: "thorns"; labels: string[] }
  | { kind: "dream" };

export interface Chapter {
  number: number;
  title: string;
  /** Kid-friendly title shown big on the card. */
  kidTitle: string;
  speaker: Speaker;
  /** Shown when editions disagree about who speaks. */
  speakerNote?: string;
  editionsDiffer?: boolean;
  verseCount: number;
  /** Where we are in the conversation, in a sentence or two. */
  context: string;
  /** The big idea, in kid language. */
  overview: string;
  keyVerses: KeyVerse[];
  analogy: { title: string; text: string; visual: VisualSpec };
  reflection: Reflection;
  practice: { title: string; steps: string[] };
  commentatorNotes?: string[];
  /** True while the analogy/reflection/practice are drafts waiting for the full content. */
  draft?: boolean;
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
