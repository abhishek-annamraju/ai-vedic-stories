"use client";

import { motion } from "framer-motion";
import { UPANISHAD_JOURNEY, isDone, nextStop } from "@/lib/journey";
import { UPANISHAD_SECTIONS } from "@/lib/content/upanishads/sections";
import { useProgress } from "@/lib/progress-store";
import { useHasMounted } from "@/lib/useHasMounted";
import { useLang } from "@/lib/useLang";
import { storyTitle } from "@/lib/story-titles";
import { ButtonLink } from "@/components/ui/Button";
import { Grandpa } from "@/components/grandpa/Grandpa";
import { T, useTx } from "@/components/ui/T";
import { Section } from "./JourneyMap";

/** The Upanishad stories as a path of lotuses, grouped by the Upanishad each story comes from. */
export function UpanishadPath() {
  const mounted = useHasMounted();
  const lang = useLang();
  const tx = useTx();
  const storiesDone = useProgress((s) => s.storiesDone);
  const sd = mounted ? storiesDone : [];
  const next = nextStop(sd, [], UPANISHAD_JOURNEY);
  const bloomed = UPANISHAD_JOURNEY.filter((s) => isDone(s, sd, [])).length;
  const states = new Map(UPANISHAD_JOURNEY.map((s) => [s.href, isDone(s, sd, []) ? "done" : s.href === next?.href ? "current" : "upcoming"] as const));
  const total = UPANISHAD_JOURNEY.length;
  const nextTitle = next && next.kind === "story" ? storyTitle(next.id, lang, { title: next.title, subtitle: next.tagline }).title : "";

  return (
    <div>
      <header className="card flex items-center gap-4 p-5">
        <Grandpa mood="telescope" size={110} decorative />
        <div>
          <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
            <T en="Stories from the Upanishads" te="ఉపనిషత్తుల కథలు" />
          </h2>
          <p className="mt-1 text-muted">
            <T
              md
              en="Seekers, teachers and the biggest question of all: **“Who am I?”** — the oldest question-and-answer stories of India."
              te="వెతికేవాళ్ళు, గురువులు, అన్నిటికంటే పెద్ద ప్రశ్న: **“నేను ఎవరిని?”** — మన దేశంలోని అతి పాత ప్రశ్న-జవాబు కథలు."
            />
          </p>
        </div>
      </header>

      <section className="card mt-6 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <Grandpa mood={!mounted ? "binoculars" : !next ? "party" : bloomed === 0 ? "storytime-kids" : "cheer"} size={84} className="self-center" />
        <div className="flex-1">
          <p className="font-display text-lg font-bold">
            🪷 <T en={`${bloomed} of ${total} lotuses bloomed`} te={`${total}లో ${bloomed} తామరలు పూశాయి`} />
          </p>
          <div
            className="mt-2 h-3 w-full overflow-hidden rounded-full bg-surface-2 sm:w-72"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={bloomed}
            aria-label={tx("Upanishad path progress", "ఉపనిషత్తుల దారిలో ఎంత దూరం వచ్చావు")}
          >
            <motion.div className="h-full rounded-full bg-lotus" initial={false} animate={{ width: `${(bloomed / total) * 100}%` }} />
          </div>
        </div>
        {next ? (
          <ButtonLink href={next.href}>
            <span>
              {bloomed === 0 ? "Start" : "Continue"}: <span lang={lang === "te" ? "te" : undefined}>{nextTitle}</span> →
            </span>
          </ButtonLink>
        ) : (
          <p className="font-display text-lg font-bold">
            <T en="You heard every Upanishad story! 🎉" te="ఉపనిషత్తుల కథలన్నీ విన్నావు! 🎉" />
          </p>
        )}
      </section>

      {UPANISHAD_SECTIONS.map((sec) => {
        const stops = UPANISHAD_JOURNEY.slice(sec.from - 1, sec.to);
        return (
          <div key={sec.from}>
            <div className="mx-auto mt-10 mb-6 max-w-md rounded-3xl bg-surface/85 px-4 py-3 text-center backdrop-blur-sm">
              <h3 className="font-display text-xl font-extrabold">
                <span aria-hidden>{sec.icon} </span>
                <T en={sec.en} te={sec.te} />
              </h3>
            </div>
            <Section stops={stops} startIndex={sec.from - 1} states={states} />
          </div>
        );
      })}
    </div>
  );
}
