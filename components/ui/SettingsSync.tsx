"use client";

import { useEffect } from "react";
import { useProgress } from "@/lib/progress-store";
import { DEFAULT_LANG } from "@/lib/i18n";

/** Mirrors the saved settings onto <html> so CSS can theme (night), pause scenery (calm) and scale text. */
export function SettingsSync() {
  const settings = useProgress((s) => s.settings);
  useEffect(() => {
    const el = document.documentElement;
    el.dataset.theme = settings.night ? "night" : "day";
    el.dataset.calm = String(settings.calm);
    el.dataset.text = settings.textSize;
    el.dataset.lang = settings.lang ?? DEFAULT_LANG;
  }, [settings]);
  return null;
}

/** Runs before first paint so the saved theme doesn't flash. Mirrors the persisted store shape. */
export const SETTINGS_INIT = `try{var s=JSON.parse(localStorage.getItem('vedic-stories-progress')||'null');var t=s&&s.state&&s.state.settings;var e=document.documentElement;e.dataset.lang=(t&&t.lang)||'${DEFAULT_LANG}';if(t){e.dataset.theme=t.night===false&&s.version>=3?'day':'night';e.dataset.calm=String(!!t.calm);e.dataset.text=t.textSize||'md';}}catch(e){}`;
