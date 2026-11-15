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
import { Inline, RichText } from "@/components/ui/RichText";
import { Grandpa } from "@/components/grandpa/Grandpa";
import { useProgress } from "@/lib/progress-store";
import { useHasMounted } from "@/lib/useHasMounted";
import type { JourneyStop } from "@/lib/journey";

/* ---------- interactive page kinds ---------- */

function Riddle({ page }: { page: RiddlePage }) {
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
                <p className="mb-2 font-bold text-muted">Pause and guess before you read on.</p>
                <Button onClick={() => setShown([...shown, i])}>🤔 I have a guess — show me!</Button>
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

function Ladder({ page }: { page: LadderPage }) {
  const [step, setStep] = useState(0);
  const reduce = useReducedMotion();
  const current = page.steps[step - 1];
  const finished = step === page.steps.length;
  return (
    <div>
      <RichText blocks={page.intro} />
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
      <p className="mt-2 flex gap-4 text-sm font-bold text-muted">
        <span><span aria-hidden className="mr-1 inline-block size-3 rounded-sm bg-river" />Bandi</span>
        <span><span aria-hidden className="mr-1 inline-block size-3 rounded-sm bg-saffron" />Ashtavakra</span>
      </p>
      <div className="mt-3 min-h-28" aria-live="polite">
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
                <strong className="font-display text-2xl">{current.n}</strong>{" "}
                <strong>({current.who === "vandin" ? "Bandi" : "Ashtavakra"}):</strong> {current.said}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
        {finished && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 flex items-center gap-3 rounded-2xl bg-leaf-soft p-4 font-bold">
            <Grandpa mood="yay" size={64} decorative />
            <RichText blocks={page.ending} />
          </motion.div>
        )}
        {step === 0 && <p className="text-muted">Tap the glowing step 1 to begin.</p>}
      </div>
    </div>
  );
}

function Lights({ page }: { page: LightsPage }) {
  const [out, setOut] = useState(0);
  const [final, setFinal] = useState(false);
  const all = out === page.lights.length;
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
            <p><strong>Janaka:</strong> <Inline text={l.ask} /></p>
            <p><strong>Yajnavalkya:</strong> <Inline text={l.answer} /></p>
          </motion.div>
        ))}
        {all && (
          <div className="space-y-3 rounded-2xl bg-[#2b2f6b] p-4 text-[#fff4c9]">
            <p className="text-lg"><strong>Janaka:</strong> <Inline text={page.finalAsk} /></p>
            {!final ? (
              <Button onClick={() => setFinal(true)}>✨ What is left? Think, then tap</Button>
            ) : (
              <motion.p initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="font-display text-xl font-bold">
                <span aria-hidden className="mr-2 drop-shadow-[0_0_12px_#ffe48a]">✨</span>
                <strong>Yajnavalkya:</strong> <Inline text={page.finalAnswer} />
              </motion.p>
            )}
          </div>
        )}
        {final && page.after && <RichText blocks={page.after} />}
      </div>
    </div>
  );
}

function PageBody({ page }: { page: StoryPage }) {
  switch (page.kind) {
    case "text":
      return <RichText blocks={page.body} />;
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
        <p className="mt-1 font-display text-lg font-bold text-saffron">
          {story.subtitle}
        </p>
        <p className="mt-1 flex items-center gap-1 text-sm font-bold text-muted">
          <Grandpa mood="hourglass" size={32} decorative /> {story.readingTime} read
        </p>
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
                <div className="mb-3 flex items-center gap-3">
                  {page.grandpa && <Grandpa mood={page.grandpa} size={68} />}
                  <h2 className="font-display text-2xl font-extrabold">{page.title}</h2>
                </div>
                <PageBody page={page} />
              </div>
            </div>
          )}

          {isThink && (
            <ThinkingLamp question={story.reflection.question} reveal={story.reflection.reveal} revealMood="remember" onRevealed={() => setThought(true)} />
          )}

          {isTeach && (
            <div className="space-y-4">
              <section className="card p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <Grandpa mood="seedling" size={64} decorative />
                  <h2 className="font-display text-2xl font-extrabold">What this story teaches</h2>
                </div>
                <ul className="mt-3 space-y-2">
                  {story.teaches.map((t) => (
                    <li key={t} className="flex gap-2 text-lg">
                      <span aria-hidden>🪷</span>
                      <span>
                        <Inline text={t} />
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              <details className="card p-5">
                <summary className="flex min-h-11 cursor-pointer items-center gap-2 font-display text-lg font-bold">
                  <Grandpa mood="quill" size={44} decorative /> Where this story comes from
                </summary>
                <div className="mt-3 space-y-3 text-sm">
                  <p className="font-bold">{story.sourceBadge}</p>
                  {story.versionNotes.map((n) => (
                    <p key={n} className="rounded-xl bg-surface-2 p-3">
                      <Inline text={n} />
                    </p>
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
                </div>
              </details>

              <div className="card flex flex-col items-center gap-3 p-6 text-center">
                {mounted && done ? (
                  <>
                    <Grandpa mood="thumbs-up" size={96} />
                    <p className="font-display text-xl font-bold">🪷 This lotus has bloomed on your path.</p>
                    {next && <ButtonLink href={next.href}>Next: {next.title} →</ButtonLink>}
                  </>
                ) : (
                  <>
                    <Grandpa mood="hopeful" size={96} />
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
