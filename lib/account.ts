import { detectPersonalInfo } from "@/lib/safety";

/**
 * Story Bag accounts — made for children: a unique username plus a very simple code the app gives them
 * (a word and a number, like "mango 42"). Pure helpers here are shared by the browser and the server.
 */

/** Easy, friendly words a child can remember (and picture). */
export const CODE_WORDS = [
  { word: "mango", emoji: "🥭" },
  { word: "tiger", emoji: "🐯" },
  { word: "lotus", emoji: "🪷" },
  { word: "moon", emoji: "🌙" },
  { word: "star", emoji: "⭐" },
  { word: "kite", emoji: "🪁" },
  { word: "drum", emoji: "🥁" },
  { word: "parrot", emoji: "🦜" },
  { word: "peacock", emoji: "🦚" },
  { word: "banana", emoji: "🍌" },
  { word: "apple", emoji: "🍎" },
  { word: "rainbow", emoji: "🌈" },
  { word: "rocket", emoji: "🚀" },
  { word: "turtle", emoji: "🐢" },
  { word: "rabbit", emoji: "🐰" },
  { word: "monkey", emoji: "🐒" },
  { word: "elephant", emoji: "🐘" },
  { word: "flower", emoji: "🌸" },
  { word: "sun", emoji: "☀️" },
  { word: "boat", emoji: "⛵" },
  { word: "bell", emoji: "🔔" },
  { word: "cake", emoji: "🎂" },
  { word: "lion", emoji: "🦁" },
  { word: "panda", emoji: "🐼" },
  { word: "butterfly", emoji: "🦋" },
  { word: "cherry", emoji: "🍒" },
  { word: "candle", emoji: "🕯️" },
  { word: "fish", emoji: "🐟" },
  { word: "owl", emoji: "🦉" },
  { word: "frog", emoji: "🐸" },
] as const;

export interface StoryCode {
  word: string;
  number: number;
}

export function formatCode(c: StoryCode) {
  return `${c.word} ${c.number}`;
}

export function codeEmoji(word: string) {
  return CODE_WORDS.find((w) => w.word === word)?.emoji ?? "🔑";
}

/** Reads what a child typed: "Mango 42", "mango42", "MANGO-42", " mango  42 " all work. */
export function parseCode(input: string): StoryCode | null {
  const m = input
    .toLowerCase()
    .replace(/[^a-z0-9]/g, " ")
    .trim()
    .match(/^([a-z]+)\s*(\d{1,2})$/);
  if (!m) return null;
  const number = Number(m[2]);
  if (!CODE_WORDS.some((w) => w.word === m[1]) || number < 1 || number > 99) return null;
  return { word: m[1], number };
}

export function randomCode(rand: () => number = Math.random): StoryCode {
  const w = CODE_WORDS[Math.floor(rand() * CODE_WORDS.length)];
  return { word: w.word, number: 1 + Math.floor(rand() * 99) };
}

/* ---------------- usernames ---------------- */

export const NAME_MIN = 3;
export const NAME_MAX = 14;

/** How a name is compared: case doesn't matter, so "Laddoo" and "laddoo" are the same name. */
export function nameKey(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "");
}

/** Names are one word: no spaces. */
export function cleanName(name: string) {
  return name.replace(/\s+/g, "").trim();
}

const NOT_ALLOWED = /^(admin|grandpa|moderator|teacher|official)|f+u+c+k|s+h+i+t|b+i+t+c+h|sex|porn/i;

/** Returns a friendly reason the name can't be used, or null if it's fine. */
export function checkName(raw: string): string | null {
  const name = cleanName(raw);
  if (name.length < NAME_MIN) return `Make it at least ${NAME_MIN} letters long.`;
  if (name.length > NAME_MAX) return `Keep it to ${NAME_MAX} letters or fewer.`;
  if (/\d{3,}/.test(name) || detectPersonalInfo(name)) return "That looks like a phone number or secret — pick a fun name instead!";
  if (!/^[A-Za-z]+[0-9]{0,2}$/.test(name)) return "Use one word: just letters (a small number at the end is OK).";
  if (NOT_ALLOWED.test(name)) return "Let’s pick a different name.";
  return null;
}

/** Cute one-word names Grandpa suggests: sweets, fruits, animals and little things — never people's names. */
export const NAME_WORDS = [
  "Laddoo", "Jalebi", "Kulfi", "Barfi", "Peda", "Halwa", "Rasgulla", "Samosa", "Pakoda", "Chutney", "Pista", "Kaju",
  "Badam", "Kheer", "Payasam", "Modak", "Murukku", "Chakli", "Idli", "Dosa", "Vada", "Paneer", "Lassi", "Chikki",
  "Mango", "Papaya", "Guava", "Jamun", "Chikoo", "Coconut", "Banana", "Lychee", "Cherry", "Berry", "Melon", "Kiwi",
  "Peacock", "Parrot", "Sparrow", "Myna", "Cuckoo", "Owl", "Swan", "Duck", "Robin", "Kingfisher", "Hornbill", "Pigeon",
  "Tiger", "Panda", "Koala", "Bunny", "Squirrel", "Elephant", "Monkey", "Deer", "Zebra", "Giraffe", "Turtle", "Dolphin",
  "Otter", "Penguin", "Hippo", "Camel", "Puppy", "Kitten", "Lamb", "Fox", "Bear", "Butterfly", "Ladybug", "Firefly",
  "Lotus", "Tulip", "Daisy", "Jasmine", "Marigold", "Sunflower", "Pebble", "Acorn", "Clover", "Maple", "Willow", "Banyan",
  "Rainbow", "Comet", "Rocket", "Kite", "Drum", "Bell", "Lantern", "Diya", "Rangoli", "Bubble", "Button", "Biscuit",
  "Cookie", "Cupcake", "Muffin", "Popcorn", "Pickle", "Noodle", "Toffee", "Candy", "Sprinkle", "Snowflake", "Raindrop", "Breeze",
] as const;

/**
 * A one-word name like "Laddoo". When `taken` is given, picks words nobody has yet; once a word is taken it
 * gets a small number instead ("Laddoo7"), so suggestions are always free.
 */
export function funName(rand: () => number = Math.random, taken: Set<string> = new Set()) {
  for (let i = 0; i < 40; i++) {
    const w = NAME_WORDS[Math.floor(rand() * NAME_WORDS.length)];
    const plain = i < 20 ? w : `${w}${1 + Math.floor(rand() * 99)}`;
    if (!taken.has(nameKey(plain))) return plain;
  }
  return `${NAME_WORDS[0]}${1 + Math.floor(rand() * 99)}`;
}

/* ---------------- progress ---------------- */

export interface SavedProgress {
  storiesDone: string[];
  chaptersDone: number[];
}

export function mergeProgress(a: SavedProgress, b: SavedProgress): SavedProgress {
  return {
    storiesDone: [...new Set([...a.storiesDone, ...b.storiesDone])],
    chaptersDone: [...new Set([...a.chaptersDone, ...b.chaptersDone])].sort((x, y) => x - y),
  };
}

/** Accepts only well-formed progress from the outside world. */
export function sanitizeProgress(raw: unknown): SavedProgress | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (!Array.isArray(r.storiesDone) || !Array.isArray(r.chaptersDone)) return null;
  const stories = r.storiesDone.filter((s): s is string => typeof s === "string" && /^[a-z0-9-]{1,60}$/.test(s)).slice(0, 200);
  const chapters = r.chaptersDone.filter((n): n is number => Number.isInteger(n) && n >= 1 && n <= 100).slice(0, 100);
  return { storiesDone: [...new Set(stories)], chaptersDone: [...new Set(chapters)] };
}

/**
 * What to keep when an account opens on this device:
 *  - the device's lotuses belong to this same account, or to a guest (read before logging in) → merge them in;
 *  - they belong to a different account → don't mix them: use only this account's saved lotuses.
 * `carried` is how many of the device's lotuses were added (shown to the child after signing up).
 */
export function progressOnLogin(
  device: SavedProgress,
  deviceOwner: string | null | undefined,
  account: SavedProgress,
  accountKey: string
): { progress: SavedProgress; carried: number } {
  if (deviceOwner && deviceOwner !== accountKey) return { progress: account, carried: 0 };
  const progress = mergeProgress(account, device);
  const carried =
    progress.storiesDone.length + progress.chaptersDone.length - (account.storiesDone.length + account.chaptersDone.length);
  return { progress, carried };
}
