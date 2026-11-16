/**
 * The languages Grandpa can tell the stories in. Only the stories change language — titles, pages, his voice —
 * while the app's buttons and menus stay in English. Translations live in content/ashtavakra/<lang>/.
 */
export type Lang = "en" | "te";

/** Grandpa tells the stories in Telugu unless the reader picks English. */
export const DEFAULT_LANG: Lang = "te";

export const LANGUAGES: { id: Lang; label: string; short: string; htmlLang: string }[] = [
  { id: "en", label: "English", short: "EN", htmlLang: "en" },
  { id: "te", label: "తెలుగు", short: "తెలుగు", htmlLang: "te" },
];
