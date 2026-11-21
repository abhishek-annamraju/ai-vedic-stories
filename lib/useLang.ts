"use client";

import { createContext, useContext } from "react";
import { DEFAULT_LANG, type Lang } from "./i18n";
import { useProgress } from "./progress-store";
import { useHasMounted } from "./useHasMounted";

/**
 * The story language the reader chose — Telugu unless they picked English. Before the saved settings load (the
 * server render and the first client render) it is English, and the words stay hidden for Telugu readers
 * (data-lang on <html>, set before paint), so nobody sees a flash of the wrong language.
 */
export function useLang(): Lang {
  const mounted = useHasMounted();
  const lang = useProgress((s) => s.settings.lang);
  const local = useContext(LocalLang);
  if (local) return local;
  return mounted ? (lang ?? DEFAULT_LANG) : "en";
}

/**
 * A part of the page with its own language (the welcome pop-up opens in English with its own switch). Everything
 * inside that reads useLang() — <T>, account messages — follows it; the rest of the app keeps the reader's choice.
 */
export const LocalLang = createContext<Lang | null>(null);
