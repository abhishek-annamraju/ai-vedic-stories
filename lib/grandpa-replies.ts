import type { GrandpaMood } from "@/lib/grandpa";

/** Shared by the server route and the chat window (kept separate so the browser never loads the grounding prompt). */
export type ReplyKind = "story" | "off_topic" | "personal_info" | "needs_grownup" | "napping" | "busy" | "error";

export interface GrandpaReply {
  kind: ReplyKind;
  mood: GrandpaMood;
  text: string;
}

/** Fixed replies. The model never writes these, so an off-topic question can't produce off-topic text. */
export const FIXED_REPLIES: Record<Exclude<ReplyKind, "story">, GrandpaReply> = {
  off_topic: {
    kind: "off_topic",
    mood: "shh",
    text: "Shh, my dear — that’s not in my story bag! I only talk about the stories here: Ashtavakra, King Janaka and their friends. Ask me something about them!",
  },
  personal_info: {
    kind: "personal_info",
    mood: "psst",
    text: "Psst! Let’s keep things like names, ages, schools, phone numbers and addresses a secret — even from Grandpa. Ask me about the stories instead!",
  },
  needs_grownup: {
    kind: "needs_grownup",
    mood: "big-love",
    text: "That sounds important, my dear. Please talk to a grown-up you trust, like your mum, dad or teacher. They will want to help you. 💛",
  },
  napping: {
    kind: "napping",
    mood: "sleeping",
    text: "Zzz… Grandpa is having a little nap right now. Please ask again later!",
  },
  busy: {
    kind: "busy",
    mood: "tea",
    text: "So many questions! Grandpa needs a sip of tea. Ask me again in a minute.",
  },
  error: {
    kind: "error",
    mood: "overwhelmed",
    text: "Oh dear, Grandpa got his words in a tangle. Can you ask that again?",
  },
};

