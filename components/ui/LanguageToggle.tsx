"use client";

import { clsx } from "clsx";
import { LANGUAGES, type Lang } from "@/lib/i18n";
import { useLang } from "@/lib/useLang";
import { useProgress } from "@/lib/progress-store";

/**
 * English / తెలుగు: the language Grandpa tells the stories in. The app's buttons stay in English. Pass value/onChange
 * for a switch that only changes one part of the page (the welcome pop-up).
 */
export function LanguageToggle({ value, onChange, label = "Story language" }: { value?: Lang; onChange?: (l: Lang) => void; label?: string } = {}) {
  const appLang = useLang();
  const setSetting = useProgress((s) => s.setSetting);
  const lang = value ?? appLang;
  return (
    <div role="group" aria-label={label} className="flex rounded-full bg-surface-2 ring-2 ring-border">
      {LANGUAGES.map((l) => (
        <button
          key={l.id}
          lang={l.htmlLang}
          aria-label={l.label}
          aria-pressed={lang === l.id}
          onClick={() => (onChange ? onChange(l.id) : setSetting("lang", l.id))}
          className={clsx(
            "min-h-11 min-w-11 rounded-full px-3 font-display text-sm font-extrabold transition focus-visible:outline-3 focus-visible:outline-offset-2",
            lang === l.id ? "bg-saffron text-[#3a2210] shadow" : "text-muted hover:text-foreground"
          )}
        >
          {/* Short on narrow phones (EN · తె), full on wider screens (English · తెలుగు). */}
          <span className="min-[431px]:hidden">{l.short}</span>
          <span className="max-[430px]:hidden">{l.label}</span>
        </button>
      ))}
    </div>
  );
}
