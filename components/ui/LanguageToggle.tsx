"use client";

import { clsx } from "clsx";
import { LANGUAGES } from "@/lib/i18n";
import { useLang } from "@/lib/useLang";
import { useProgress } from "@/lib/progress-store";

/** English / తెలుగు: the language Grandpa tells the stories in. The app's buttons stay in English. */
export function LanguageToggle() {
  const lang = useLang();
  const setSetting = useProgress((s) => s.setSetting);
  return (
    <div role="group" aria-label="Story language" className="flex rounded-full bg-surface-2 ring-2 ring-border">
      {LANGUAGES.map((l) => (
        <button
          key={l.id}
          lang={l.htmlLang}
          aria-pressed={lang === l.id}
          onClick={() => setSetting("lang", l.id)}
          className={clsx(
            "min-h-11 min-w-11 rounded-full px-3 font-display text-sm font-extrabold transition focus-visible:outline-3 focus-visible:outline-offset-2",
            lang === l.id ? "bg-saffron text-[#3a2210] shadow" : "text-muted hover:text-foreground"
          )}
        >
          {l.short}
        </button>
      ))}
    </div>
  );
}
