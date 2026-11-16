"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { LadderPage, LightsPage, RiddlePage } from "@/lib/content/types";
import { Button } from "@/components/ui/Button";
import { Inline, RichText } from "@/components/ui/RichText";
import { Grandpa } from "@/components/grandpa/Grandpa";
import { T } from "@/components/ui/T";

/** The three story pages that are small games: guess the riddles, climb the counting ladder, put out the lights. */
/* ---------- interactive page kinds ---------- */

export function Riddle({ page }: { page: RiddlePage }) {
  const [shown, setShown] = useState<number[]>([]);
  return (
    <div className="space-y-5">
      {page.intro && <RichText blocks={page.intro} />}
      {page.riddles.map((r, i) => {
        const open = shown.includes(i);
        // One riddle at a time: the next appears once the previous answer is revealed.
        if (i > 0 && !shown.includes(i - 1)) return null;
        return (
          <section key={r.label} className="rounded-3xl border-2 border-border bg-surface-2 p-4">
            <p className="text-sm font-extrabold uppercase tracking-wider text-muted">{r.label}</p>
            <p className="mt-1 font-display text-xl font-bold leading-snug sm:text-2xl">“{r.question}”</p>
            {!open ? (
              <div className="mt-3">
                <p className="mb-2 font-bold text-muted">
                  <T en="Pause and guess before you read on." te="ఒక్క క్షణం ఆగు. ముందుకు చదివే ముందు ఊహించి చూడు." />
                </p>
                <Button onClick={() => setShown([...shown, i])} lang="en">🤔 I have a guess — show me!</Button>
              </div>
            ) : (
              <motion.div aria-live="polite" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-3 flex items-start gap-3 rounded-2xl bg-leaf-soft p-4">
                <Grandpa mood="eureka" size={56} decorative />
                <RichText blocks={r.answer} />
              </motion.div>
            )}
          </section>
        );
      })}
    </div>
  );
}

/** "**Five senses:** seeing… **Five rivers:** Jhelum…" → one line per group. */
const groupsOf = (text: string) => text.split(/(?=\*\*[^*]+:\*\*)/).map((t) => t.trim()).filter(Boolean);

const OUTLINE_BUTTON =
  "min-h-11 rounded-full border-2 border-[color:var(--card-accent)] px-4 font-display font-bold text-[color:var(--card-accent)] transition hover:bg-saffron-soft/30 focus-visible:outline-3 focus-visible:outline-offset-2";

export function Ladder({ page }: { page: LadderPage }) {
  const [step, setStep] = useState(0);
  const [explained, setExplained] = useState(0);
  const reduce = useReducedMotion();
  const current = page.steps[step - 1];
  const finished = step === page.steps.length;
  // While Grandpa explains a step, the number grid steps aside so the card never needs to scroll.
  const explaining = !!current?.more && explained === step;
  const names = page.names ?? { vandin: "Bandi", ashtavakra: "Ashtavakra" };
  return (
    <div>
      {/* Once climbing starts the "tap each step" hint has done its job; the room goes to Grandpa's explanations. */}
      {step === 0 && <RichText blocks={page.intro} />}
      {!explaining && (
        <>
      <ol className="mt-4 grid grid-cols-6 gap-1.5 sm:grid-cols-12" aria-label={`Counting ladder from 1 to ${page.steps.length}`}>
        {page.steps.map((s, i) => {
          const reached = i < step;
          const isNext = i === step;
          return (
            <li key={s.n}>
              <button
                disabled={!isNext}
                onClick={() => setStep(step + 1)}
                aria-label={`Step ${s.n}${reached ? ", climbed" : isNext ? ", tap to climb" : ""}`}
                className={`flex aspect-square w-full min-h-11 items-center justify-center rounded-xl border-2 font-display text-lg font-extrabold transition ${
                  reached
                    ? s.who === "ashtavakra"
                      ? "border-saffron bg-saffron text-[#3a2210]"
                      : "border-river bg-river text-white"
                    : isNext
                      ? "animate-pulse border-saffron bg-surface"
                      : "border-border bg-surface-2 text-muted"
                }`}
              >
                {s.n}
              </button>
            </li>
          );
        })}
      </ol>
      {/* The colour key is only needed while climbing. */}
      {!finished && (
      <p className="mt-2 flex gap-4 text-sm font-bold text-muted">
        <span><span aria-hidden className="mr-1 inline-block size-3 rounded-sm bg-river" />{names.vandin}</span>
        <span><span aria-hidden className="mr-1 inline-block size-3 rounded-sm bg-saffron" />{names.ashtavakra}</span>
      </p>
      )}
        </>
      )}
      <div className="mt-3 min-h-28" aria-live="polite">
        <AnimatePresence mode="wait">
          {current && (
            <motion.div
              key={step}
              initial={reduce ? false : { opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 rounded-2xl bg-surface-2 p-3"
            >
              <span aria-hidden className={`flex size-12 shrink-0 items-center justify-center rounded-full font-display text-xl font-extrabold ${current.who === "ashtavakra" ? "bg-saffron text-[#3a2210]" : "bg-river text-white"}`}>
                {current.n}
              </span>
              <p className="text-lg">
                <strong className="font-display text-2xl">{current.n}</strong>{" "}
                <strong>({names[current.who]}):</strong> {current.said}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
        {current?.more &&
          (explaining ? (
            <motion.div
              key={`more-${step}`}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 flex items-start gap-3 rounded-2xl border-2 border-dashed border-saffron/60 p-3"
            >
              <Grandpa mood="magnifier" size={56} decorative />
              <div>
                <p className="text-sm font-extrabold uppercase tracking-wider text-muted">
                  <T en="Grandpa explains" te="తాతయ్య చెబుతున్నాడు" />
                </p>
                <ul className="mt-1 space-y-1 text-base leading-snug">
                  {groupsOf(current.more).map((g) => (
                    <li key={g}>
                      <Inline text={g} />
                    </li>
                  ))}
                </ul>
                <button onClick={() => setExplained(0)} className={`mt-2 ${OUTLINE_BUTTON}`} lang="en">
                  {finished ? "← Back to the steps" : `← Back to the steps (${step + 1} is next)`}
                </button>
              </div>
            </motion.div>
          ) : (
            <button onClick={() => setExplained(step)} className={`mt-2 ${OUTLINE_BUTTON}`} lang="en">
              🔍 Who are they?
            </button>
          ))}
        {finished && !explaining && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 flex items-center gap-3 rounded-2xl bg-leaf-soft p-3 font-bold">
            <Grandpa mood="yay" size={48} decorative />
            <RichText blocks={page.ending} />
          </motion.div>
        )}
        {step === 0 && (
          <p className="text-muted">
            <T en="Tap the glowing step 1 to begin." te="మెరుస్తున్న 1వ మెట్టును నొక్కి మొదలుపెట్టు." />
          </p>
        )}
      </div>
    </div>
  );
}

export function Lights({ page }: { page: LightsPage }) {
  const [out, setOut] = useState(0);
  const [final, setFinal] = useState(false);
  const all = out === page.lights.length;
  const names = page.names ?? { asker: "Janaka", answerer: "Yajnavalkya" };
  return (
    <div>
      <RichText blocks={page.intro} />
      <ul className="mt-4 flex flex-wrap gap-2">
        {page.lights.map((l, i) => (
          <li key={l.label}>
            <button
              disabled={i !== out}
              onClick={() => setOut(out + 1)}
              className={`flex min-h-14 items-center gap-2 rounded-2xl border-2 px-4 font-bold transition ${
                i < out ? "border-border bg-surface-2 opacity-60" : i === out ? "border-saffron bg-saffron-soft" : "border-border bg-surface"
              }`}
              aria-label={`${l.label}${i < out ? " (asked)" : i === out ? ": tap to ask" : ""}`}
            >
              <span aria-hidden className={`text-2xl ${i < out - 1 ? "grayscale" : ""}`}>{l.emoji}</span> {l.label}
            </button>
          </li>
        ))}
      </ul>
      <div aria-live="polite" className="mt-4 space-y-3">
        {page.lights.slice(0, out).map((l) => (
          <motion.div key={l.label} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="space-y-1 rounded-2xl bg-surface-2 p-3 text-lg">
            <p><strong>{names.asker}:</strong> <Inline text={l.ask} /></p>
            <p><strong>{names.answerer}:</strong> <Inline text={l.answer} /></p>
          </motion.div>
        ))}
        {all && (
          <div className="space-y-3 rounded-2xl bg-[#2b2f6b] p-4 text-[#fff4c9]">
            <p className="text-lg"><strong>{names.asker}:</strong> <Inline text={page.finalAsk} /></p>
            {!final ? (
              <Button onClick={() => setFinal(true)} lang="en">✨ What is left? Think, then tap</Button>
            ) : (
              <motion.p initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="font-display text-xl font-bold">
                <span aria-hidden className="mr-2 drop-shadow-[0_0_12px_#ffe48a]">✨</span>
                <strong>{names.answerer}:</strong> <Inline text={page.finalAnswer} />
              </motion.p>
            )}
          </div>
        )}
        {final && page.after && <RichText blocks={page.after} />}
      </div>
    </div>
  );
}

