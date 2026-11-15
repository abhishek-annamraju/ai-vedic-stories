"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { LadderPage, LightsPage, RiddlePage, Story, StoryPage } from "@/lib/content/types";
import { SOURCE_KIND_LABEL } from "@/lib/content/ashtavakra/stories";
import { STORIES } from "@/lib/content/ashtavakra";
import { SceneArt } from "@/components/scene/SceneArt";
import { Button, ButtonLink, Pill } from "@/components/ui/Button";
import { ThinkingLamp } from "@/components/ui/ThinkingLamp";
import { Character } from "@/components/characters/Character";
import { useProgress } from "@/lib/progress-store";
import { useHasMounted } from "@/lib/useHasMounted";
import type { JourneyStop } from "@/lib/journey";

/* ---------- interactive page kinds ---------- */

function Riddle({ page }: { page: RiddlePage }) {
  const [shown, setShown] = useState(false);
  return (
    <div>
      {page.intro && <p className="text-muted">{page.intro}</p>}
      <p className="mt-1 font-display text-2xl font-bold leading-snug">“{page.question}”</p>
      {!shown ? (
        <div className="mt-4">
          <p className="mb-3 text-muted">Can you guess? Think first, then tap!</p>
          <Button onClick={() => setShown(true)}>🤔 I have a guess — show me!</Button>
        </div>
      ) : (
        <motion.p aria-live="polite" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-2xl bg-leaf-soft p-4 text-lg">
          <strong>Ashtavakra:</strong> {page.answer}
        </motion.p>
      )}
    </div>
  );
}

function Ladder({ page }: { page: LadderPage }) {
  const [step, setStep] = useState(0);
  const reduce = useReducedMotion();
  const current = page.steps[step - 1];
  const finished = step === page.steps.length;
  return (
    <div>
      <p className="text-lg">{page.intro}</p>
      <ol className="mt-4 grid grid-cols-7 gap-1.5 sm:grid-cols-13" aria-label="Counting ladder from 1 to 13">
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
                      ? "border-saffron bg-surface animate-pulse"
                      : "border-border bg-surface-2 text-muted"
                }`}
              >
                {s.n === 13 && reached ? "½" : s.n}
              </button>
            </li>
          );
        })}
      </ol>
      <div className="mt-4 min-h-28" aria-live="polite">
        <AnimatePresence mode="wait">
          {current && (
            <motion.div
              key={step}
              initial={reduce ? false : { opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 rounded-2xl bg-surface-2 p-3"
            >
              <Character id={current.who} size={56} decorative bob={false} />
              <p className="text-lg">
                <strong>{current.who === "vandin" ? "Vandin" : "Ashtavakra"}:</strong> {current.said}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
        {finished && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 rounded-2xl bg-leaf-soft p-4 text-lg font-bold">
            🎉 {page.ending}
          </motion.p>
        )}
        {step === 0 && <p className="text-muted">Tap the glowing step 1 to begin.</p>}
      </div>
    </div>
  );
}

function Lights({ page }: { page: LightsPage }) {
  const [out, setOut] = useState(0);
  const all = out === page.lights.length;
  return (
    <div>
      <p className="text-lg">{page.intro}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {page.lights.map((l, i) => (
          <li key={l.label}>
            <button
              disabled={i !== out}
              onClick={() => setOut(out + 1)}
              className={`flex min-h-14 items-center gap-2 rounded-2xl border-2 px-4 font-bold transition ${
                i < out ? "border-border bg-surface-2 opacity-40 grayscale" : i === out ? "border-saffron bg-saffron-soft" : "border-border bg-surface"
              }`}
              aria-label={`${l.label}${i < out ? " (gone)" : i === out ? ": tap to put it out" : ""}`}
            >
              <span aria-hidden className="text-2xl">{l.emoji}</span> {l.label}
            </button>
          </li>
        ))}
      </ul>
      <div aria-live="polite" className="mt-4 min-h-20">
        {out > 0 && !all && <p className="text-lg italic">{page.lights[out - 1].question} … Tap the next light.</p>}
        {all && (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex items-center gap-3 rounded-2xl bg-[#2b2f6b] p-4 text-[#fff4c9]">
            <span aria-hidden className="text-4xl drop-shadow-[0_0_12px_#ffe48a]">✨</span>
            <p className="font-display text-xl font-bold">{page.finalAnswer}</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function PageBody({ page }: { page: StoryPage }) {
  switch (page.kind) {
    case "text":
      return <p className="text-lg leading-relaxed sm:text-xl">{page.text}</p>;
    case "riddle":
      return <Riddle page={page} />;
    case "ladder":
      return <Ladder page={page} />;
    case "lights":
      return <Lights page={page} />;
  }
}

/* ---------- the reader ---------- */

export function StoryReader({ story, next }: { story: Story; next: JourneyStop | null }) {
  // Steps: every story page, then "Think", then "What this teaches".
  const total = story.pages.length + 2;
  const [step, setStep] = useState(0);
  const reduce = useReducedMotion();
  const mounted = useHasMounted();
  const done = useProgress((s) => s.storiesDone.includes(story.id));
  const completeStory = useProgress((s) => s.completeStory);
  const [thought, setThought] = useState(false);

  const isPage = step < story.pages.length;
  const isThink = step === story.pages.length;
  const isTeach = step === story.pages.length + 1;
  const page = isPage ? story.pages[step] : null;

  const go = (n: number) => {
    setStep(n);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-6">
      <Link href="/ashtavakra" className="inline-flex min-h-11 items-center font-bold text-muted hover:text-foreground">
        ← Back to my path
      </Link>
      <header className="mt-2">
        <div className="flex flex-wrap gap-2">
          <Pill tone={story.sourceKind === "later-tradition" ? "lotus" : "leaf"}>{SOURCE_KIND_LABEL[story.sourceKind]}</Pill>
          <Pill tone="river">{story.sourceBadge}</Pill>
          {mounted && done && <Pill tone="saffron">🪷 Finished</Pill>}
        </div>
        <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-4xl">{story.title}</h1>
      </header>

      {/* progress dots */}
      <div className="mt-4 flex items-center gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={step + 1} aria-label="Story progress">
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={`h-2.5 flex-1 rounded-full transition-colors ${i < step ? "bg-saffron" : i === step ? "bg-lotus" : "bg-border"}`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={reduce ? false : { opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduce ? undefined : { opacity: 0, x: -30 }}
          transition={{ duration: 0.25 }}
          className="mt-5"
        >
          {page && (
            <div className="card overflow-hidden">
              <SceneArt scene={page.scene} cast={page.cast} speaker={page.speaker} className="h-52 rounded-b-none border-0 border-b-2 sm:h-64" />
              <div className="p-5 sm:p-7">
                <PageBody page={page} />
              </div>
            </div>
          )}

          {isThink && (
            <ThinkingLamp question={story.reflection.question} reveal={story.reflection.reveal} onRevealed={() => setThought(true)} />
          )}

          {isTeach && (
            <div className="space-y-4">
              <section className="card p-5 sm:p-6">
                <h2 className="font-display text-2xl font-extrabold">🌱 What this story teaches</h2>
                <ul className="mt-3 space-y-2">
                  {story.teaches.map((t) => (
                    <li key={t} className="flex gap-2 text-lg">
                      <span aria-hidden>🪷</span> {t}
                    </li>
                  ))}
                </ul>
              </section>

              <details className="card p-5">
                <summary className="min-h-11 cursor-pointer font-display text-lg font-bold">📜 For grown-ups: where this story comes from</summary>
                <div className="mt-3 space-y-3 text-sm">
                  {story.versionNotes?.map((n) => (
                    <p key={n} className="rounded-xl bg-surface-2 p-3">{n}</p>
                  ))}
                  <ul className="list-disc space-y-1 pl-5">
                    {story.sources.map((s) =>
                      s.url ? (
                        <li key={s.label}>
                          <a href={s.url} target="_blank" rel="noreferrer" className="underline">
                            {s.label}
                          </a>
                        </li>
                      ) : (
                        <li key={s.label}>{s.label}</li>
                      )
                    )}
                  </ul>
                  {story.draft && <p className="text-muted">This is a short first retelling — the full story is coming soon.</p>}
                </div>
              </details>

              <div className="card flex flex-col items-center gap-3 p-6 text-center">
                {mounted && done ? (
                  <>
                    <p className="font-display text-xl font-bold">🪷 This lotus has bloomed on your path.</p>
                    {next && <ButtonLink href={next.href}>Next: {next.title} →</ButtonLink>}
                  </>
                ) : (
                  <>
                    <p className="font-display text-xl font-bold">You reached the end of the story!</p>
                    <Button variant="leaf" onClick={() => completeStory(story.id, story.title, STORIES.length)}>
                      🪷 Bloom my lotus
                    </Button>
                  </>
                )}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <nav aria-label="Story pages" className="mt-6 flex items-center justify-between gap-3">
        <Button variant="soft" onClick={() => go(step - 1)} disabled={step === 0}>
          ← Back
        </Button>
        <span className="text-sm font-bold text-muted">
          {isPage ? `Page ${step + 1} of ${story.pages.length}` : isThink ? "Think" : "The end"}
        </span>
        {step < total - 1 ? (
          <Button onClick={() => go(step + 1)} disabled={isThink && !thought}>
            {isThink ? "Next →" : step === story.pages.length - 1 ? "Think about it →" : "Next →"}
          </Button>
        ) : (
          <span className="w-24" />
        )}
      </nav>
    </article>
  );
}
