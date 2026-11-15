"use client";

import { useState } from "react";
import { searchGlossary } from "@/lib/content/ashtavakra";

export function GlossaryView() {
  const [q, setQ] = useState("");
  const results = searchGlossary(q);
  return (
    <div className="mt-5">
      <label htmlFor="word-search" className="font-display font-bold">
        🔎 Find a word
      </label>
      <input
        id="word-search"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Try “atman” or “rope”"
        className="mt-1 min-h-12 w-full rounded-full border-2 border-border bg-surface px-5 text-lg"
      />
      <p aria-live="polite" className="mt-2 text-sm text-muted">
        {results.length} word{results.length === 1 ? "" : "s"}
      </p>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {results.map((t) => (
          <li key={t.term} className="card p-4">
            <p className="font-display text-xl font-extrabold">{t.term}</p>
            <p lang="sa-Latn" className="text-sm font-bold italic text-saffron">
              {t.iast}
            </p>
            <p className="mt-1">{t.meaning}</p>
          </li>
        ))}
      </ul>
      {results.length === 0 && <p className="mt-4 text-center text-lg">No words found. Try another spelling!</p>}
    </div>
  );
}
