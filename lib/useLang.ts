"use client";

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
  return mounted ? (lang ?? DEFAULT_LANG) : "en";
}
