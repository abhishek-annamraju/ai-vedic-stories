"use client";

import type { Lang } from "./i18n";
import { useProgress } from "./progress-store";
import { useHasMounted } from "./useHasMounted";

/** The story language the reader chose (English until the saved settings have loaded). */
export function useLang(): Lang {
  const mounted = useHasMounted();
  const lang = useProgress((s) => s.settings.lang);
  return mounted && lang ? lang : "en";
}
