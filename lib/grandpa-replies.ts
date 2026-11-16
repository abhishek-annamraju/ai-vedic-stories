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


/** The same fixed replies in Telugu, for children reading in Telugu. */
export const FIXED_REPLIES_TE: Record<Exclude<ReplyKind, "story">, GrandpaReply> = {
  off_topic: {
    kind: "off_topic",
    mood: "shh",
    text: "ష్, బంగారం — అది నా కథల సంచిలో లేదు! నేను ఇక్కడి కథల గురించే మాట్లాడతా: అష్టావక్రుడు, జనక మహారాజు, వాళ్ళ స్నేహితులు. వాళ్ళ గురించి ఏదైనా అడుగు!",
  },
  personal_info: {
    kind: "personal_info",
    mood: "psst",
    text: "ష్ష్! పేర్లు, వయసు, స్కూలు, ఫోన్ నంబర్లు, అడ్రస్‌లు — ఇవన్నీ రహస్యంగానే ఉంచుదాం, తాతయ్యకు కూడా చెప్పొద్దు. కథల గురించి అడుగు!",
  },
  needs_grownup: {
    kind: "needs_grownup",
    mood: "big-love",
    text: "అది చాలా ముఖ్యమైన విషయంలా ఉంది బంగారం. నువ్వు నమ్మే పెద్దవాళ్ళతో — అమ్మ, నాన్న, టీచర్ లాంటివాళ్ళతో — మాట్లాడు. వాళ్ళు నీకు తప్పకుండా సాయం చేస్తారు. 💛",
  },
  napping: {
    kind: "napping",
    mood: "sleeping",
    text: "ఖుర్ర్… తాతయ్య ఇప్పుడు కాస్త కునుకు తీస్తున్నాడు. కొంచెం తర్వాత అడుగు!",
  },
  busy: {
    kind: "busy",
    mood: "tea",
    text: "ఎన్ని ప్రశ్నలో! తాతయ్యకి ఒక గుక్క టీ కావాలి. ఒక్క నిమిషం ఆగి మళ్ళీ అడుగు.",
  },
  error: {
    kind: "error",
    mood: "overwhelmed",
    text: "అయ్యో, తాతయ్య మాటలు చిక్కుపడిపోయాయి. ఇంకోసారి అడుగుతావా?",
  },
};

/** A fixed reply in the child's language. */
export function fixedReply(kind: Exclude<ReplyKind, "story">, lang: "en" | "te" = "en"): GrandpaReply {
  return (lang === "te" ? FIXED_REPLIES_TE : FIXED_REPLIES)[kind];
}
