import type { GrandpaMood } from "@/lib/grandpa";
import { feelingOf, type Feeling } from "@/lib/grandpa-voice";

/**
 * Grandpa's recorded voice (OpenAI gpt-4o-mini-tts, generated once by scripts/voice/generate.mjs and served
 * from public/voice/). Every clip is identified by a hash of exactly what was recorded — voice, acting
 * directions and words — so changing a story re-records only the cards that changed.
 */

export const TTS_MODEL = "gpt-4o-mini-tts";
export const TTS_VOICE = "ash";

const PERSONA = `Accent: a clear, authentic INDIAN English accent — an elderly grandfather from India, not American or British. Syllable-timed Indian rhythm, soft dental "t" and "d", lightly rolled "r", warm rounded vowels, the gentle sing-song lilt of an Indian dadaji telling stories. Pronounce every Indian and Sanskrit name the way an Indian speaker naturally would.
Voice: a warm, loving Indian grandfather in his seventies telling a story to his grandchildren sitting close at his feet. Every word should hold their complete attention.
Delivery: spellbinding and intimate, a smile in the voice; lean on the important words, take small pauses before surprises, and change your voice a little for each character who speaks. Never sound like a newsreader, an audiobook narrator or a robot.`;

const PERSONA_TE = `Language: speak in natural, fluent TELUGU, exactly as written (Telugu script). Never translate or switch to English.
Accent: a native Telugu speaker from Andhra / Telangana — an elderly Telugu thatayya (grandfather), with the warm, musical rhythm of spoken Telugu, clear consonants and long vowels where they are written.
Voice: a loving Telugu grandfather in his seventies telling a bedtime story (katha) to his grandchildren sitting close at his feet. Every word should hold their complete attention.
Delivery: spellbinding and intimate, a smile in the voice; lean on the important words, take small pauses before surprises, and change your voice a little for each character who speaks. Never sound like a newsreader or a robot.`;

/** Telugu letters: a card in Telugu gets the Telugu storyteller. */
export const isTelugu = (text: string) => /[\u0C00-\u0C7F]/.test(text);

const MOMENT: Record<Feeling, string> = {
  warm: "This moment: warm and cosy, gently drawing the children in.",
  excited: "This moment: joyful and exciting! Brighter and a little quicker, eyes twinkling, celebrate with the children.",
  wonder: "This moment: a surprise or a marvel. Drop to an awed half-whisper, pause, then let the wonder bloom in your voice.",
  sad: "This moment: sad or tender. Slow down and soften, with a gentle catch in the voice; comfort the children as you tell it.",
  calm: "This moment: peaceful and still. Slow, soft and soothing, like the calm after the story's storm.",
  dramatic: "This moment: dramatic and important. Lower, slower and firmer; let the tension build, and give stern characters a strong voice.",
  funny: "This moment: funny! Let a chuckle come through, playful and light.",
  mysterious: "This moment: a secret or a mystery. Hushed and slow, as if sharing something only the children may hear.",
};

/**
 * How Grandpa should *say* Indian names (sent to the voice only — the screen always shows the real spelling).
 * Hyphens split syllables; doubled vowels mark the long "aa"/"ee" sounds.
 */
export const SAY_LIKE: [RegExp, string][] = [
  [/\bAshtavakra\b/g, "Ashtaa-vakra"],
  [/\bUddalaka\b/g, "Uddaa-laka"],
  [/\bKahoda\b/g, "Ka-hoda"],
  [/\bKahola\b/g, "Ka-hola"],
  [/\bSujata\b/g, "Su-jaata"],
  [/\bSvetaketu\b/g, "Shvetha-kethu"],
  [/\bMithila\b/g, "Mithi-laa"],
  [/\bVandin\b/g, "Vun-dhin"],
  [/\bBandi\b/g, "Bun-dhi"],
  [/\bVaruna\b/g, "Varu-naa"],
  [/\bSamanga\b/g, "Sa-maanga"],
  [/\bYajnavalkya\b/g, "Yaagya-valkya"],
  [/\bSulabha\b/g, "Sula-bhaa"],
  [/\bSuprabha\b/g, "Supra-bhaa"],
  [/\bVadanya\b/g, "Vadaan-ya"],
  [/\bDisha\b/g, "Dishaa"],
  [/\bKubera\b/g, "Ku-bera"],
  [/\bAtichhandas\b/g, "Ati-chhandaas"],
  [/\bKeshi\b/g, "Kay-shee"],
  [/\bVyasa\b/g, "Vyaa-sa"],
  [/\bShuka\b/g, "Shuka"],
  [/\bYudhishthira\b/g, "Yudhish-thira"],
  [/\bBhishma\b/g, "Bheeshma"],
  [/\bApsaras?\b/g, "Apsaraas"],
  [/\bAshvins\b/g, "Ashvins"],
  [/\bAdityas\b/g, "Aadityaas"],
  [/\bVasus\b/g, "Vasus"],
  [/\bRudras\b/g, "Rudraas"],
  [/\bKrittika\b/g, "Krittikaa"],
  [/\bYama\b/g, "Yama"],
  [/\bVedas\b/g, "Vedaas"],
  [/\bGita\b/g, "Geetaa"],
  [/\bMahabharata\b/g, "Mahaa-bhaarata"],
  [/\bsamsara\b/gi, "samsaara"],
  [/\bsamadhi\b/gi, "samaadhi"],
];

/** Comic sound effects are marked ~like this!~ in the stories. */
export const SOUND_EFFECT = /~([^~]+)~/g;
export const soundEffectsIn = (text: string) => [...text.matchAll(SOUND_EFFECT)].map((m) => m[1].trim());

/** Words that tell the narrator HOW a character speaks ("boomed in a deep voice", "whispered"). */
const VOICE_TAG =
  /\b(?:in a [a-z, -]*voice|whisper(?:ed|s)?|boom(?:ed|s)?|roar(?:ed|s)?|squeak(?:ed|s)?|growl(?:ed|s)?|thunder(?:ed|s)|bellow(?:ed|s)?|grumbl(?:ed|es)|mutter(?:ed|s)?|snapp?(?:ed|s)|sneer(?:ed|s)?|giggl(?:ed|es)|chuckl(?:ed|es)|squeal(?:ed|s)?|shout(?:ed|s)?|yell(?:ed|s)?|sobb(?:ed|s)|stammer(?:ed|s)?|hiss(?:ed|es)|scoff(?:ed|s)?|huff(?:ed|s)?)\b/i;

export function spokenText(text: string) {
  return SAY_LIKE.reduce((t, [re, say]) => t.replace(re, say), text.replace(SOUND_EFFECT, "$1"));
}

/** Acting directions for one card: Grandpa's persona, the feeling of the moment, and any comic effects in it. */
export function narrationInstructions(mood: GrandpaMood | undefined, text = "") {
  const lines = [isTelugu(text) ? PERSONA_TE : PERSONA, MOMENT[feelingOf(mood)]];
  const sounds = soundEffectsIn(text);
  if (sounds.length)
    lines.push(
      `Sound effects: ${sounds.map((s) => `"${s}"`).join(", ")}. PERFORM each one as a real, theatrical sound the way a grandpa hamming it up for children would — growl a "Grrr", groan an "Argh", gasp a gasp, laugh a "Ha ha" as a real belly laugh, make a "Splash" or "Whoosh" sound big and wet or windy, gulp a "Gulp". Never read them flatly as words. Then slip straight back into Grandpa's storytelling voice.`
    );
  if (isTelugu(text) || VOICE_TAG.test(spokenText(text)))
    lines.push(
      "Character voices: when the words say how someone speaks (a deep voice, a whisper, a roar, a squeak, a grumble), give that character's line exactly that voice: big and booming, tiny and squeaky, hushed, grumpy. Exaggerate it playfully, like a comic storyteller."
    );
  return lines.join("\n");
}

/** Small, stable, sync hash (two FNV-1a passes → 16 hex chars). Same result in Node and the browser. */
export function clipId(text: string, mood: GrandpaMood | undefined) {
  const s = `${TTS_MODEL}|${TTS_VOICE}|${narrationInstructions(mood, text)}|${spokenText(text)}`;
  let a = 0x811c9dc5;
  let b = 0x01000193 ^ 0x5bd1e995;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    a = Math.imul(a ^ c, 0x01000193);
    b = Math.imul(b ^ c, 0x5bd1e995) ^ (b >>> 13);
  }
  return ((a >>> 0).toString(16).padStart(8, "0") + (b >>> 0).toString(16).padStart(8, "0")).slice(0, 16);
}
