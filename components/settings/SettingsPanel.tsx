"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { useProgress } from "@/lib/progress-store";
import { useHasMounted } from "@/lib/useHasMounted";
import { Button } from "@/components/ui/Button";
import { Grandpa } from "@/components/grandpa/Grandpa";
import type { GrandpaMood } from "@/lib/grandpa";

function Toggle({ label, hint, on, onChange, mood }: { label: string; hint: string; on: boolean; onChange: (v: boolean) => void; mood: GrandpaMood }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <Grandpa mood={mood} size={56} decorative />
      <div className="flex-1">
        <p className="font-display text-lg font-bold">{label}</p>
        <p className="text-sm text-muted">{hint}</p>
      </div>
      <button
        role="switch"
        aria-checked={on}
        aria-label={label}
        onClick={() => onChange(!on)}
        className={clsx("relative h-9 w-16 shrink-0 rounded-full border-2 transition-colors", on ? "border-leaf bg-leaf" : "border-border bg-surface-2")}
      >
        <span className={clsx("absolute top-0.5 size-7 rounded-full bg-white shadow transition-all", on ? "left-7" : "left-0.5")} />
      </button>
    </div>
  );
}

export function SettingsPanel() {
  const mounted = useHasMounted();
  const settings = useProgress((s) => s.settings);
  const setSetting = useProgress((s) => s.setSetting);
  const reset = useProgress((s) => s.reset);
  const [confirm, setConfirm] = useState(false);
  const [wasReset, setWasReset] = useState(false);

  if (!mounted) return <div className="card mt-6 h-64" aria-busy="true" />;

  return (
    <div className="mt-6 space-y-4">
      <section className="card divide-y-2 divide-border px-5">
        <Toggle label="🌙 Night forest" hint="Moonlight, stars and fireflies." on={settings.night} mood={settings.night ? "campfire" : "umbrella"} onChange={(v) => setSetting("night", v)} />
        <Toggle label="🍃 Calm mode" hint="Stops the trees, birds and clouds from moving." on={settings.calm} mood={settings.calm ? "meditating-glow" : "armchair"} onChange={(v) => setSetting("calm", v)} />
        <div className="py-4">
          <p className="flex items-center gap-2 font-display text-lg font-bold">
            <Grandpa mood="binoculars" size={56} decorative /> 🔤 Text size
          </p>
          <div className="mt-2 flex gap-2" role="radiogroup" aria-label="Text size">
            {(["md", "lg", "xl"] as const).map((s, i) => (
              <button
                key={s}
                role="radio"
                aria-checked={settings.textSize === s}
                onClick={() => setSetting("textSize", s)}
                className={clsx("min-h-11 flex-1 rounded-2xl border-2 font-display font-bold", settings.textSize === s ? "border-saffron bg-saffron-soft" : "border-border bg-surface-2")}
                style={{ fontSize: `${1 + i * 0.2}rem` }}
              >
                Aa
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="card p-5">
        <p className="flex items-center gap-2 font-display text-lg font-bold">
          <Grandpa mood={wasReset ? "planting" : confirm ? "worried" : "long-ago"} size={56} decorative /> 🔄 Start my path again
        </p>
        <p className="text-sm text-muted">Clears your lotuses and quiz score on this device. Your settings stay.</p>
        {!confirm ? (
          <Button variant="soft" className="mt-3" onClick={() => setConfirm(true)}>
            Reset progress
          </Button>
        ) : (
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              onClick={() => {
                reset();
                setConfirm(false);
                setWasReset(true);
              }}
            >
              Yes, start again
            </Button>
            <Button variant="soft" onClick={() => setConfirm(false)}>
              Keep my lotuses
            </Button>
          </div>
        )}
        <p aria-live="polite" className="mt-2 text-sm font-bold">{wasReset ? "Your path is fresh and new." : ""}</p>
      </section>
    </div>
  );
}
