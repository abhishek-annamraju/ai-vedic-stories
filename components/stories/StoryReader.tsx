"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { clsx } from "clsx";
import type { Story, StoryPage, TextPage } from "@/lib/content/types";
import { SOURCE_KIND_LABEL } from "@/lib/content/ashtavakra/stories";
import { STORIES } from "@/lib/content/ashtavakra";
import type { GrandpaMood } from "@/lib/grandpa";
import { SceneArt } from "@/components/scene/SceneArt";
import { LOOKS } from "@/components/characters/Character";
import { Button, ButtonLink, Pill } from "@/components/ui/Button";
import { ThinkingLamp } from "@/components/ui/ThinkingLamp";
import { Inline, RichText } from "@/components/ui/RichText";
import { Grandpa } from "@/components/grandpa/Grandpa";
import { Narrator } from "@/components/grandpa/Narrator";
import { Riddle, Ladder, Lights } from "./Interactive";
import { useProgress } from "@/lib/progress-store";
import { useHasMounted } from "@/lib/useHasMounted";
import { toSpeech, useReadAloud } from "@/lib/useReadAloud";
import type { JourneyStop } from "@/lib/journey";

/* ---------------- the deck: every moment of the story is one card ---------------- */

type Slide =
  | { type: "cover"; mood: GrandpaMood }
  | { type: "part"; page: number; mood: GrandpaMood }
  | { type: "beat"; page: number; beat: number; mood: GrandpaMood }
  | { type: "game"; page: number; mood: GrandpaMood }
  | { type: "think"; mood: GrandpaMood }
  | { type: "teach"; mood: GrandpaMood }
  | { type: "finish"; mood: GrandpaMood };

function buildSlides(story: Story): Slide[] {
  const slides: Slide[] = [{ type: "cover", mood: "tell-dramatic" }];
  story.pages.forEach((p, i) => {
    const mood = p.grandpa ?? "storybook";
    slides.push({ type: "part", page: i, mood });
    if (p.kind === "text") p.beats.forEach((b, j) => slides.push({ type: "beat", page: i, beat: j, mood: b.mood }));
    else slides.push({ type: "game", page: i, mood });
  });
  slides.push({ type: "think", mood: "wondering" }, { type: "teach", mood: "seedling" }, { type: "finish", mood: "hopeful" });
  return slides;
}

function pageOf(slide: Slide): number | null {
  return "page" in slide ? slide.page : null;
}

function speechFor(slide: Slide, story: Story): string {
  switch (slide.type) {
    case "cover":
      return `${story.title}. ${story.subtitle}.`;
    case "part":
      return `Part ${slide.page + 1}. ${story.pages[slide.page].title}.`;
    case "beat":
      return toSpeech((story.pages[slide.page] as TextPage).beats[slide.beat].blocks);
    case "game":
      return story.pages[slide.page].title;
    case "think":
      return toSpeech([story.reflection.question]);
    case "teach":
      return `What this story teaches. ${toSpeech(story.teaches)}`;
    case "finish":
      return "You reached the end of the story!";
  }
}

/* ---------------- small pieces ---------------- */

function Sparkles() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {["✨", "🌸", "⭐", "✨", "🪷"].map((e, i) => (
        <motion.span
          key={i}
          className="absolute text-xl"
          style={{ left: `${10 + i * 19}%`, top: `${15 + ((i * 37) % 60)}%` }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 1, 0], scale: [0, 1.2, 0.6], y: [0, -24] }}
          transition={{ duration: 1.8, delay: 0.15 + i * 0.12 }}
        >
          {e}
        </motion.span>
      ))}
    </div>
  );
}

function BeatCard({ page, beat, first }: { page: TextPage; beat: number; first: boolean }) {
  const b = page.beats[beat];
  if (b.kind === "dialogue") {
    return (
      <div className="relative rounded-[2rem] rounded-bl-md border-2 border-river bg-river-soft px-6 py-5 sm:px-8 sm:py-7">
        <span aria-hidden className="absolute -left-1 -top-5 font-display text-7xl leading-none text-river">“</span>
        <RichText blocks={b.blocks} className="font-display text-xl font-bold sm:text-2xl" />
      </div>
    );
  }
  if (b.kind === "callout") {
    return (
      <div className="rounded-3xl bg-saffron-soft px-6 py-8 text-center font-display text-2xl font-extrabold">
        <Inline text={b.blocks[0].slice(2)} />
      </div>
    );
  }
  return (
    <RichText
      blocks={b.blocks}
      className={clsx("text-xl leading-relaxed sm:text-[1.4rem]", first && "first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-6xl first-letter:font-extrabold first-letter:leading-[0.85] first-letter:text-saffron")}
    />
  );
}

function GameBody({ page }: { page: StoryPage }) {
  if (page.kind === "riddle") return <Riddle page={page} />;
  if (page.kind === "ladder") return <Ladder page={page} />;
  if (page.kind === "lights") return <Lights page={page} />;
  return null;
}

/* ---------------- the reader ---------------- */

export function StoryReader({ story, next }: { story: Story; next: JourneyStop | null }) {
  const slides = useMemo(() => buildSlides(story), [story]);
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const [thought, setThought] = useState(false);
  const reduce = useReducedMotion();
  const mounted = useHasMounted();
  const done = useProgress((s) => s.storiesDone.includes(story.id));
  const completeStory = useProgress((s) => s.completeStory);
  const reader = useReadAloud();

  const slide = slides[index];
  const blocked = slide.type === "think" && !thought;
  const pageIndex = pageOf(slide) ?? (index === 0 ? 0 : story.pages.length - 1);
  const page = story.pages[pageIndex];

  const go = useCallback(
    (to: number) => {
      if (to < 0 || to >= slides.length) return;
      setState(([cur]) => [to, to > cur ? 1 : -1]);
    },
    [slides.length]
  );
  const nextSlide = useCallback(() => !blocked && go(index + 1), [blocked, go, index]);
  const prevSlide = useCallback(() => go(index - 1), [go, index]);

  // Keyboard: ← → to turn the cards (not while typing).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, [role=dialog]")) return;
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [nextSlide, prevSlide]);

  // If the new card starts above the sticky header (long cards on phones), bring its top back into view.
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const top = stageRef.current?.getBoundingClientRect().top;
    if (top !== undefined && top < 72) window.scrollBy({ top: top - 88, behavior: reduce ? "auto" : "smooth" });
  }, [index, reduce]);

  const { speak } = reader;
  useEffect(() => {
    speak(speechFor(slide, story));
  }, [slide, story, speak]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -70 || info.velocity.x < -500) nextSlide();
    else if (info.offset.x > 70 || info.velocity.x > 500) prevSlide();
  };
  const draggable = slide.type !== "game" && slide.type !== "think" && !reduce;

  const variants = {
    enter: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: d * 240, rotate: d * 7, scale: 0.92 }),
    center: { opacity: 1, x: 0, rotate: 0, scale: 1 },
    exit: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: d * -240, rotate: d * -7, scale: 0.92 }),
  };

  const partNumber = pageOf(slide);
  const beatsInPage = page.kind === "text" ? page.beats.length : 1;

  let content: ReactNode;
  switch (slide.type) {
    case "cover":
      content = (
        <div className="relative flex flex-col items-center text-center">
          <Sparkles />
          <Grandpa mood="tell-dramatic" size={150} className="lg:hidden" />
          <div className="flex flex-wrap justify-center gap-2">
            <Pill tone={story.sourceKind === "later-tradition" ? "lotus" : "leaf"}>{SOURCE_KIND_LABEL[story.sourceKind]}</Pill>
            <Pill tone="river">{story.sourceBadge}</Pill>
          </div>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight sm:text-5xl">{story.title}</h1>
          <p className="mt-2 font-display text-xl font-bold text-saffron">{story.subtitle}</p>
          <p className="mt-3 flex items-center gap-1 font-bold text-muted">
            <Grandpa mood="hourglass" size={36} decorative /> {story.readingTime} · {story.pages.length} parts
          </p>
          <p className="mt-6 rounded-full bg-saffron-soft px-4 py-2 font-display font-bold">
            Come, sit close… <span className="hidden sm:inline">Press → or</span> swipe to turn the cards!
          </p>
        </div>
      );
      break;
    case "part":
      content = (
        <div className="relative text-center">
          <Sparkles />
          <p className="font-display text-lg font-extrabold uppercase tracking-widest text-saffron">
            Part {slide.page + 1} of {story.pages.length}
          </p>
          <h2 className="mt-2 font-display text-4xl font-extrabold leading-tight">{page.title}</h2>
          <SceneArt scene={page.scene} cast={page.cast} speaker={page.speaker} className="mx-auto mt-5 h-52 max-w-xl sm:h-60 lg:hidden" />
        </div>
      );
      break;
    case "beat":
      content = <BeatCard page={page as TextPage} beat={slide.beat} first={slide.beat === 0} />;
      break;
    case "game":
      content = (
        <div>
          <h2 className="mb-3 font-display text-2xl font-extrabold">{page.title}</h2>
          <GameBody page={page} />
        </div>
      );
      break;
    case "think":
      content = <ThinkingLamp question={story.reflection.question} reveal={story.reflection.reveal} revealMood="remember" onRevealed={() => setThought(true)} bare />;
      break;
    case "teach":
      content = (
        <div className="space-y-4">
          <h2 className="flex items-center gap-3 font-display text-3xl font-extrabold">
            <Grandpa mood="seedling" size={64} decorative className="lg:hidden" /> What this story teaches
          </h2>
          <ol className="space-y-3">
            {story.teaches.map((t, i) => (
              <motion.li
                key={t}
                initial={reduce ? false : { opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.12 }}
                className="flex gap-3 rounded-2xl bg-leaf-soft p-3 text-lg"
              >
                <span aria-hidden className="text-2xl">🪷</span>
                <span>
                  <Inline text={t} />
                </span>
              </motion.li>
            ))}
          </ol>
          <details className="rounded-2xl bg-surface-2 p-4">
            <summary className="flex min-h-11 cursor-pointer items-center gap-2 font-display text-lg font-bold">
              <Grandpa mood="quill" size={40} decorative /> Where this story comes from
            </summary>
            <div className="mt-2 space-y-2 text-sm">
              {story.versionNotes.map((n) => (
                <p key={n}>
                  <Inline text={n} />
                </p>
              ))}
              <ul className="list-disc pl-5">
                {story.sources.map((s) => (
                  <li key={s.label}>{s.url ? <a href={s.url} target="_blank" rel="noreferrer" className="underline">{s.label}</a> : s.label}</li>
                ))}
              </ul>
            </div>
          </details>
        </div>
      );
      break;
    case "finish":
      content = (
        <div className="relative flex flex-col items-center gap-3 text-center">
          {mounted && done ? (
            <>
              <Sparkles />
              <Grandpa mood="kite" size={140} />
              <p className="font-display text-2xl font-extrabold">🪷 This lotus has bloomed on your path!</p>
              {next && (
                <div className="mt-2 flex items-center gap-3 rounded-3xl bg-saffron-soft p-3">
                  <Grandpa mood="kid-surprise" size={72} decorative />
                  <div className="text-left">
                    <p className="text-sm font-bold text-muted">Up next</p>
                    <ButtonLink href={next.href}>{next.title} →</ButtonLink>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <Grandpa mood="hopeful" size={140} className="lg:hidden" />
              <p className="font-display text-2xl font-extrabold">You reached the end of the story!</p>
              <Button variant="leaf" onClick={() => completeStory(story.id, story.title, STORIES.length)}>
                🪷 Bloom my lotus
              </Button>
            </>
          )}
        </div>
      );
      break;
  }

  // Grandpa's face for this card (the finish card shows his reaction to the lotus).
  const mood: GrandpaMood = slide.type === "finish" && mounted && done ? "kite" : slide.mood;
  const parts = story.pages.map((p, i) => ({ title: p.title, at: slides.findIndex((s) => s.type === "part" && s.page === i) }));

  return (
    <article className="mx-auto max-w-[90rem] px-4 py-4 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)_19rem] lg:gap-8 xl:grid-cols-[18rem_minmax(0,1fr)_22rem]">
      {/* Left: Grandpa telling the story */}
      <aside className="hidden lg:block">
        <div className="sticky top-24 flex flex-col items-center gap-3">
          <Narrator mood={mood} size={240} />
          <p className="rounded-2xl bg-surface/90 px-3 py-1 text-center text-sm font-bold text-muted backdrop-blur-sm">
            Grandpa is telling <em>{story.title}</em>
          </p>
          {reader.supported && (
            <Button variant={reader.on ? "primary" : "soft"} aria-pressed={reader.on} onClick={() => reader.setOn(!reader.on)}>
              {reader.on ? "🔊 Grandpa is reading aloud" : "🔈 Read it to me"}
            </Button>
          )}
        </div>
      </aside>

      {/* Middle: the cards */}
      <div className="min-w-0">
        <div className="flex items-center justify-between gap-2">
          <Link href="/ashtavakra" className="inline-flex min-h-11 items-center font-bold text-muted hover:text-foreground">
            ← My path
          </Link>
          {reader.supported && (
            <Button className="lg:hidden" variant={reader.on ? "primary" : "soft"} aria-pressed={reader.on} onClick={() => reader.setOn(!reader.on)}>
              {reader.on ? "🔊 Reading" : "🔈 Read to me"}
            </Button>
          )}
        </div>

        {/* progress: one bead per card, grouped into parts */}
        <div className="mt-2 flex items-center gap-1" role="progressbar" aria-label="Story progress" aria-valuemin={1} aria-valuemax={slides.length} aria-valuenow={index + 1}>
          {slides.map((s, i) => (
            <span
              key={i}
              className={clsx(
                "h-2 flex-1 rounded-full transition-colors duration-300",
                s.type === "part" && "ml-1.5",
                i < index ? "bg-saffron" : i === index ? "bg-lotus" : "bg-border"
              )}
            />
          ))}
        </div>

        {/* Mobile: the scene above the card, Grandpa beside it */}
        {slide.type !== "cover" && slide.type !== "part" && partNumber !== null && (
          <div className="relative mt-3 lg:hidden">
            <SceneArt scene={page.scene} cast={page.cast} speaker={page.speaker} className="h-32 sm:h-40" />
          </div>
        )}

        <div ref={stageRef} className="relative mt-4">
          {/* the deck behind the card */}
          <div aria-hidden className="absolute inset-x-3 -bottom-2 top-3 rotate-[1.5deg] rounded-[2rem] border-2 border-border bg-surface-2" />
          <div aria-hidden className="absolute inset-x-6 -bottom-4 top-6 -rotate-[1.5deg] rounded-[2rem] border-2 border-border bg-surface-2/70" />

          <AnimatePresence custom={dir} mode="popLayout" initial={false}>
            <motion.section
              key={index}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              drag={draggable ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              onDragEnd={onDragEnd}
              aria-live="polite"
              aria-roledescription="story card"
              className={clsx(
                "card relative min-h-[22rem] touch-pan-y p-6 sm:p-10",
                (slide.type === "beat" || slide.type === "part") && "flex flex-col justify-center",
                draggable && "cursor-grab active:cursor-grabbing"
              )}
            >
              {slide.type === "beat" && (
                <div className="mb-4 flex items-center gap-3 lg:hidden">
                  <Narrator mood={mood} size={76} />
                  <p className="font-display text-sm font-extrabold uppercase tracking-wider text-muted">
                    {page.title}
                  </p>
                </div>
              )}
              {slide.type === "beat" && (
                <p className="mb-4 hidden font-display text-sm font-extrabold uppercase tracking-wider text-muted lg:block">
                  Part {slide.page + 1} · {page.title}
                </p>
              )}
              {content}
            </motion.section>
          </AnimatePresence>
        </div>

        <nav aria-label="Turn the story cards" className="mt-8 flex items-center justify-between gap-3">
          <Button variant="soft" onClick={prevSlide} disabled={index === 0} aria-label="Previous card">
            ← Back
          </Button>
          <span className="text-center text-sm font-bold text-muted">
            {slide.type === "beat" ? `Part ${slide.page + 1} · ${slide.beat + 1} of ${beatsInPage}` : `${index + 1} / ${slides.length}`}
          </span>
          {index < slides.length - 1 ? (
            <Button onClick={nextSlide} disabled={blocked} aria-label="Next card">
              {blocked ? "Light the lamp first" : slide.type === "cover" ? "Begin →" : "Next →"}
            </Button>
          ) : (
            <span className="w-24" />
          )}
        </nav>
      </div>

      {/* Right: the scene, who's in it, and the story map */}
      <aside className="hidden lg:block">
        <div className="sticky top-24 space-y-4">
          <SceneArt scene={page.scene} cast={page.cast} speaker={page.speaker} className="h-56 shadow-[var(--card-shadow)]" />
          <div className="card p-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-muted">In this part</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {page.cast.map((c) => (
                <li key={c}>
                  <Pill tone={c === page.speaker ? "saffron" : "river"}>
                    {c === page.speaker && "💬 "}
                    {LOOKS[c].name}
                  </Pill>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Story map" className="card p-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-muted">Story map</p>
            <ol className="mt-2 space-y-1">
              {parts.map((p, i) => {
                const here = partNumber === i;
                const passed = index > p.at && !here;
                return (
                  <li key={p.title}>
                    <button
                      onClick={() => go(p.at)}
                      className={clsx(
                        "flex min-h-11 w-full items-center gap-2 rounded-xl px-2 text-left text-sm font-bold",
                        here ? "bg-saffron-soft" : "hover:bg-surface-2"
                      )}
                      aria-current={here ? "step" : undefined}
                    >
                      <span aria-hidden>{passed ? "🪷" : here ? "📖" : "○"}</span> {p.title}
                    </button>
                  </li>
                );
              })}
              <li>
                <button onClick={() => go(slides.findIndex((s) => s.type === "think"))} className="flex min-h-11 w-full items-center gap-2 rounded-xl px-2 text-left text-sm font-bold hover:bg-surface-2">
                  <span aria-hidden>🪔</span> Think & learn
                </button>
              </li>
            </ol>
          </nav>
        </div>
      </aside>
    </article>
  );
}
