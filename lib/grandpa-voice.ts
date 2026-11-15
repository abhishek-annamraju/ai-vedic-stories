import type { GrandpaMood } from "@/lib/grandpa";

/**
 * Grandpa's reading voice. The browser's speech engine can't "act", so we do it ourselves: split the card into
 * phrases and give each its own speed, pitch, loudness and pause, following Grandpa's mood for the card and what
 * each sentence is (a quoted line, a question, an exclamation, a trailing "…").
 *
 * Pure and deterministic (tests cover it); `lib/useReadAloud.ts` plays the plan.
 */

export type Feeling = "warm" | "excited" | "sad" | "calm" | "dramatic" | "funny" | "mysterious" | "wonder";

export interface Phrase {
  text: string;
  rate: number; // 0.1–10, 1 = normal
  pitch: number; // 0–2, 1 = normal
  volume: number; // 0–1
  pauseAfter: number; // ms of silence after the phrase
}

const FEELINGS: Record<Feeling, GrandpaMood[]> = {
  excited: ["yay", "cheer", "party", "party-horn", "birthday", "sparkler", "jazz-hands", "trophy", "ta-da", "kite", "proud", "heart-eyes", "delighted", "thumbs-up", "approve", "kid-surprise"],
  wonder: ["starstruck", "awe-light", "gasp", "oh", "surprised", "shocked", "eureka", "bright-idea", "idea", "rainbow", "lotus", "magic", "story-magic"],
  sad: ["sad-tear", "quiet-tear", "worried", "moved", "comfort-child", "rain-cloud", "overwhelmed", "please", "hopeful"],
  calm: ["serene", "meditating", "meditating-glow", "content-glow", "sleeping", "starry-night", "yawn", "tea", "blanket-tea", "armchair", "namaste", "grateful", "arms-crossed", "daydream", "dream-mountains"],
  dramatic: ["drama-cape", "courage", "brave", "hero", "grumpy", "king", "scales", "tell-dramatic", "attention", "skeptical"],
  funny: ["laugh", "lol", "chuckle", "silly", "oops", "wink-point", "sparkle-wink", "warm-laugh", "happy-tear"],
  mysterious: ["shh", "psst", "long-ago", "hourglass", "temple-dream", "map", "scroll", "telescope", "binoculars", "magnifier", "gears", "pondering-idea", "wondering", "puzzled"],
  warm: [],
};

export function feelingOf(mood: GrandpaMood | undefined): Feeling {
  if (!mood) return "warm";
  for (const [f, moods] of Object.entries(FEELINGS) as [Feeling, GrandpaMood[]][]) if (moods.includes(mood)) return f;
  return "warm";
}

/** Base voice for each feeling. Grandpa is always a little slow and a little low. */
const BASE: Record<Feeling, Omit<Phrase, "text">> = {
  warm: { rate: 0.86, pitch: 0.72, volume: 1, pauseAfter: 380 },
  excited: { rate: 0.98, pitch: 0.86, volume: 1, pauseAfter: 260 },
  wonder: { rate: 0.82, pitch: 0.8, volume: 0.95, pauseAfter: 480 },
  sad: { rate: 0.74, pitch: 0.64, volume: 0.8, pauseAfter: 620 },
  calm: { rate: 0.76, pitch: 0.68, volume: 0.85, pauseAfter: 560 },
  dramatic: { rate: 0.8, pitch: 0.6, volume: 1, pauseAfter: 520 },
  funny: { rate: 0.94, pitch: 0.82, volume: 1, pauseAfter: 300 },
  mysterious: { rate: 0.74, pitch: 0.62, volume: 0.78, pauseAfter: 640 },
};

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Splits on sentence ends and around quoted speech, keeping the punctuation. */
export function splitPhrases(text: string): { text: string; quoted: boolean }[] {
  const out: { text: string; quoted: boolean }[] = [];
  // Quoted parts ("…" or “…”) become their own phrases, said in a slightly different voice.
  const parts = text.split(/(["“][^"”]+["”])/g).filter((p) => p.trim());
  for (const part of parts) {
    const quoted = /^["“]/.test(part.trim());
    const clean = part.replace(/["“”]/g, "").trim();
    for (const s of clean.match(/[^.!?…]+(?:[.!?…]+|$)/g) ?? []) {
      const t = s.trim();
      if (t && /[A-Za-z0-9]/.test(t)) out.push({ text: t, quoted });
    }
  }
  return out;
}

/** A tiny, repeatable wobble so two sentences in a row never sound identical. */
function wobble(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  return ((Math.abs(h) % 1000) / 1000 - 0.5) * 0.06; // ±0.03
}

export function voicePlan(text: string, mood?: GrandpaMood): Phrase[] {
  const base = BASE[feelingOf(mood)];
  // Comic sound effects (~Grrrr!~) become their own phrases, said bigger and slower.
  const sounds = new Set([...text.matchAll(/~([^~]+)~/g)].map((m) => m[1].replace(/["“”]/g, "").trim()));
  const clean = text.replace(/~([^~]+)~/g, (_, s: string) => (/[.!?…]$/.test(s.trim()) ? s : `${s}!`));
  return splitPhrases(clean).map(({ text: t, quoted }, i) => {
    let { rate, pitch, volume, pauseAfter } = base;
    const w = wobble(`${t}${i}`);
    rate += w;
    pitch += w;
    if (sounds.has(t) || sounds.has(t.replace(/!$/, ""))) {
      // Growls and groans go low and slow; everything else (laughs, splashes, gasps) goes big and bright.
      const low = /^(g+r+|a+r+g+h*|h+m+p*h*|u+g+h+|g+u+l+p+)/i.test(t);
      return {
        text: t,
        rate: +clamp(base.rate - 0.15, 0.6, 1.2).toFixed(2),
        pitch: +clamp(low ? base.pitch - 0.3 : base.pitch + 0.25, 0.4, 1.4).toFixed(2),
        volume: 1,
        pauseAfter: Math.round(pauseAfter + 250),
      };
    }
    if (quoted) {
      // Someone in the story is talking: a touch brighter and quicker than Grandpa's narration.
      pitch += 0.12;
      rate += 0.04;
    }
    if (t.endsWith("?")) {
      pitch += 0.08;
      pauseAfter += 250; // let the question hang
    } else if (t.endsWith("!")) {
      rate += 0.05;
      pitch += 0.06;
      volume = Math.max(volume, 0.95);
    } else if (t.endsWith("…") || t.endsWith("...")) {
      rate -= 0.06;
      pauseAfter += 450; // a storyteller's dramatic pause
    }
    if (t.split(/\s+/).length <= 3) pauseAfter += 150; // short lines ("Kahoda lost.") land with weight
    return {
      text: t,
      rate: +clamp(rate, 0.6, 1.2).toFixed(2),
      pitch: +clamp(pitch, 0.4, 1.2).toFixed(2),
      volume: +clamp(volume, 0.5, 1).toFixed(2),
      pauseAfter: Math.round(pauseAfter),
    };
  });
}

/**
 * Picks the most grandfatherly voice the device has: Indian-English male voices first, then warm male
 * English voices; never a voice known to be female. Returns null to let the browser choose.
 */
const PREFERRED = [/rishi/i, /prabhat/i, /ravi/i, /hemant/i, /madhur/i, /daniel/i, /arthur/i, /george/i, /\bfred\b/i, /guy/i, /ryan/i, /thomas/i, /aaron/i, /uk english male/i, /\bmale\b/i];
const FEMALE = /female|woman|samantha|victoria|karen|moira|tessa|veena|heera|neerja|swara|kalpana|zira|susan|hazel|serena|kate|fiona|sonia|libby|aria|jenny|ava|allison|google us english|google uk english female/i;

export function pickGrandpaVoice<V extends { name: string; lang: string }>(voices: V[]): V | null {
  const english = voices.filter((v) => /^en/i.test(v.lang) && !FEMALE.test(v.name));
  for (const re of PREFERRED) {
    const hit = english.filter((v) => re.test(v.name)).sort((a, b) => Number(b.lang === "en-IN") - Number(a.lang === "en-IN"))[0];
    if (hit) return hit;
  }
  return english.find((v) => v.lang === "en-IN") ?? english[0] ?? null;
}
