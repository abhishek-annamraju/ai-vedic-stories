"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { Grandpa, GrandpaSays } from "./Grandpa";
import { GRANDPA, GRANDPA_MOODS, type GrandpaMood } from "@/lib/grandpa";
import { T } from "@/components/ui/T";

/** Every face Grandpa can make. Tap one to see how he feels. */
export function StickerBook() {
  const [picked, setPicked] = useState<GrandpaMood>("bye");
  return (
    <div>
      <div className="sticky top-16 z-10 mt-3 rounded-3xl bg-surface/95 p-2 backdrop-blur" aria-live="polite">
        <GrandpaSays mood={picked} size={96} tone="saffron">
          <T en={`${GRANDPA[picked].label}!`} te={`${GRANDPA[picked].te}!`} />
        </GrandpaSays>
      </div>
      <p className="mt-3 text-muted">
        <T
          en={`Grandpa has ${GRANDPA_MOODS.length} faces. Tap one to see how he feels.`}
          te={`తాతయ్యకి ${GRANDPA_MOODS.length} ముఖాలు ఉన్నాయి. ఆయనకి ఎలా అనిపిస్తోందో చూడాలంటే ఒకదాన్ని నొక్కు.`}
        />
      </p>
      <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-8">
        {GRANDPA_MOODS.map((m) => (
          <li key={m}>
            <button
              onClick={() => setPicked(m)}
              aria-pressed={picked === m}
              className={clsx(
                "flex w-full flex-col items-center rounded-2xl border-2 p-1 transition hover:-translate-y-0.5",
                picked === m ? "border-saffron bg-saffron-soft" : "border-border bg-surface"
              )}
            >
              <Grandpa mood={m} size={80} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
