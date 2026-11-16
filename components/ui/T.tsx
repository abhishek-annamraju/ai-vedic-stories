"use client";

import { useCallback } from "react";
import { useLang } from "@/lib/useLang";
import { useHasMounted } from "@/lib/useHasMounted";
import { Inline } from "./RichText";

/**
 * A piece of the app's own words (not a button) in the reader's language: <T en="…" te="…" />. `md` renders
 * **bold**. Until the saved language is known the words stay hidden for Telugu readers (see [data-lang-pending]
 * in globals.css), so nobody sees a flash of English.
 */
export function T({ en, te, md }: { en: string; te: string; md?: boolean }) {
  const lang = useLang();
  const mounted = useHasMounted();
  const text = lang === "te" ? te : en;
  return (
    <span lang={lang === "te" ? "te" : undefined} data-lang-pending={mounted ? undefined : ""}>
      {md ? <Inline text={text} /> : text}
    </span>
  );
}

/** The same, for words that go into props (aria-labels, titles): tx("Hello", "నమస్తే"). */
export function useTx() {
  const lang = useLang();
  return useCallback((en: string, te: string) => (lang === "te" ? te : en), [lang]);
}
