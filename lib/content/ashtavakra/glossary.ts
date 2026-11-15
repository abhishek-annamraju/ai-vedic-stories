import type { GlossaryTerm } from "../types";

/** Kid-friendly glossary, in our own words. */
export const GLOSSARY: GlossaryTerm[] = [
  { term: "Atman", iast: "Ātman", meaning: "Your true Self — the real “you” that watches everything and never changes." },
  { term: "Brahman", iast: "Brahman", meaning: "The one big reality that everything is made of, like the ocean all waves come from." },
  { term: "Advaita", iast: "Advaita", meaning: "“Not two.” The idea that your Self and the big reality are one, not separate." },
  { term: "Sakshi", iast: "Sākṣī", meaning: "The witness — the quiet watcher inside who sees thoughts and feelings come and go." },
  { term: "Chit", iast: "Cit", meaning: "Pure awareness — the light of knowing that lets you notice anything at all." },
  { term: "Mukti", iast: "Mukti", meaning: "Freedom. Feeling light, open and untied from worries and wanting." },
  { term: "Bandha", iast: "Bandha", meaning: "Being tied up or stuck — usually by wanting, worrying or holding on." },
  { term: "Jivanmukta", iast: "Jīvanmukta", meaning: "Someone who is free while still living — happy whether standing, sitting or walking." },
  { term: "Videhamukti", iast: "Videhamukti", meaning: "Freedom after the body is gone." },
  { term: "Samsara", iast: "Saṃsāra", meaning: "The spinning wheel of wanting, getting, losing and wanting again." },
  { term: "Maya", iast: "Māyā", meaning: "The magic show that makes things look different from what they really are — like a rope looking like a snake." },
  { term: "Ahamkara", iast: "Ahaṃkāra", meaning: "The “me, me, me!” feeling — the little ego that wants to be first." },
  { term: "Vairagya", iast: "Vairāgya", meaning: "Not clinging. Enjoying things without needing to grab them." },
  { term: "Jnana", iast: "Jñāna", meaning: "Wisdom — knowing what is true, deep down." },
  { term: "Samadhi", iast: "Samādhi", meaning: "A very deep, still state of meditation." },
  { term: "Vasana", iast: "Vāsanā", meaning: "An old habit or leftover wish that keeps pulling the mind." },
  { term: "Rope-snake", iast: "Rajju-sarpa", meaning: "Seeing a snake where there is only a rope — mistaking something for what it isn’t." },
  { term: "Shell-silver", iast: "Śukti-rajata", meaning: "Mistaking a shiny shell (mother-of-pearl) for silver — another picture of a mix-up." },
  { term: "Dharma, Artha, Kama", iast: "Dharma / Artha / Kāma", meaning: "Doing what’s right, earning a living, and enjoying life — three goals of a good life." },
  { term: "Ashrama", iast: "Āśrama", meaning: "A forest school or home of a sage — and also a stage of life, like student or elder." },
  { term: "Turiya", iast: "Turīya", meaning: "“The fourth” — the awareness beneath waking, dreaming and deep sleep." },
  { term: "Dhira", iast: "Dhīra", meaning: "A steady, wise person who stays calm whatever happens." },
  { term: "Mudha", iast: "Mūḍha", meaning: "A confused person who hasn’t yet seen the truth." },
  { term: "Apsara", iast: "Apsarā", meaning: "A heavenly dancer in the old stories." },
  { term: "Yajna", iast: "Yajña", meaning: "A sacred fire ceremony — an offering." },
  { term: "Rajarshi", iast: "Rāja-ṛṣi", meaning: "A king who is also a sage — like King Janaka." },
];

/** Strips diacritics and case so "atman" finds "Ātman". */
export function normalize(s: string) {
  return s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

export function searchGlossary(query: string, terms: GlossaryTerm[] = GLOSSARY) {
  const q = normalize(query.trim());
  if (!q) return terms;
  return terms.filter((t) => normalize(`${t.term} ${t.iast} ${t.meaning}`).includes(q));
}
