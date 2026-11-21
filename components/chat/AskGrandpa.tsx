"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { clsx } from "clsx";
import { Grandpa } from "@/components/grandpa/Grandpa";
import { fixedReply, type GrandpaReply } from "@/lib/grandpa-replies";
import { useLang } from "@/lib/useLang";
import { T, useTx } from "@/components/ui/T";
import { chapterTitle, storyTitle } from "@/lib/story-titles";
import type { Lang } from "@/lib/i18n";
import { detectPersonalInfo, MAX_QUESTION_LENGTH } from "@/lib/safety";
import { useChat } from "@/lib/chat-store";
import { isStoryScreen } from "@/lib/routes";
import { getChapter, getStory } from "@/lib/content/ashtavakra";
import UPANISHAD_INDEX from "@/lib/content/upanishads/generated/stories-index.json";
import { isTelugu } from "@/lib/narration";

type Msg = { from: "child"; text: string } | ({ from: "grandpa" } & GrandpaReply);

/** Little social niceties Grandpa answers himself, without asking the AI. */
const FRIENDLY: { match: RegExp; reply: GrandpaReply; te: string }[] = [
  {
    match: /^(?:ok(?:ay)?[, ]+)?(?:bye|bye-bye|goodbye|good night|see you|ta-ta|tata|బై|టాటా|వెళ్తా|గుడ్\s*నైట్)(?:\b|\s|$)/i,
    reply: { kind: "story", mood: "bye", text: "Bye-bye, little one! Come back soon for another story from the bag." },
    te: "టాటా బంగారం! సంచిలో ఇంకో కథ కోసం మళ్ళీ త్వరగా రా.",
  },
  {
    match: /^(?:thanks|thank you|thank u|ty|dhanyavad|shukriya|థ్యాంక్స్|థాంక్స్|ధన్యవాదాలు)(?:\b|\s|$)/i,
    reply: { kind: "story", mood: "grateful", text: "You’re most welcome, my dear! Any other story questions?" },
    te: "పర్లేదు బంగారం! కథల గురించి ఇంకేమైనా అడగాలా?",
  },
];

const WELCOME: Record<Lang, GrandpaReply> = {
  en: { kind: "story", mood: "child-namaste", text: "Namaste, little one! Ask me anything about Ashtavakra, King Janaka and their stories." },
  te: { kind: "story", mood: "child-namaste", text: "నమస్తే బంగారం! అష్టావక్రుడి గురించి, జనక మహారాజు గురించి, వాళ్ళ కథల గురించి ఏదైనా అడుగు." },
};

/** What the child is looking at, so Grandpa knows which story "this" means. */
function useContextLabel(lang: Lang): { label?: string; title?: string } {
  const pathname = usePathname();
  const story = pathname.match(/^\/ashtavakra\/stories\/([^/]+)/);
  if (story) {
    const s = getStory(story[1]);
    if (s) return { label: `Story: ${s.title}`, title: storyTitle(s.id, lang, s).title };
  }
  const upanishad = pathname.match(/^\/upanishads\/stories\/([^/]+)/);
  if (upanishad) {
    const s = UPANISHAD_INDEX.find((x) => x.id === upanishad[1]);
    if (s) return { label: `Story: ${s.title}`, title: storyTitle(s.id, lang, s).title };
  }
  const chapter = pathname.match(/^\/ashtavakra\/chapters\/(\d+)/);
  if (chapter) {
    const c = getChapter(Number(chapter[1]));
    if (c) return { label: `Chapter ${c.number}: ${c.title}`, title: lang === "te" ? `${c.number}వ అధ్యాయం (${chapterTitle(c.number, lang, c.title)})` : `Chapter ${c.number}` };
  }
  return {};
}

export function AskGrandpa() {
  const pathname = usePathname();
  const { open, setOpen } = useChat();
  const lang = useLang();
  const tx = useTx();
  const [messages, setMessages] = useState<Msg[]>([{ from: "grandpa", ...WELCOME.en }]);
  // Grandpa's first hello follows the story language until the child starts talking.
  const shown: Msg[] = messages.length === 1 ? [{ from: "grandpa", ...WELCOME[lang] }] : messages;
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { label, title } = useContextLabel(lang);

  const suggestions =
    lang === "te"
      ? title
        ? [`${title}లో ఏం జరుగుతుంది?`, `${title} ఏం నేర్పిస్తుంది?`, "అష్టావక్రుడు ఎవరు?"]
        : ["అష్టావక్రుడు ఎవరు?", "ఆయనకు ఎనిమిది వంకరలు అనే పేరు ఎందుకు వచ్చింది?", "జనక మహారాజు ఎవరు?"]
      : title
        ? [`What happens in ${title}?`, `What does ${title} teach?`, "Who was Ashtavakra?"]
        : ["Who was Ashtavakra?", "Why was he called Eight Bends?", "Who was King Janaka?"];

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [messages, busy, reduce]);

  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  async function send(text: string) {
    const question = text.trim().slice(0, MAX_QUESTION_LENGTH);
    if (!question || busy) return;
    setDraft("");
    const next: Msg[] = [...shown, { from: "child", text: question }];
    const friendly = FRIENDLY.find((f) => f.match.test(question));
    if (friendly) {
      setMessages([...next, { from: "grandpa", ...friendly.reply, ...(lang === "te" ? { text: friendly.te } : {}), kind: "off_topic" }]);
      return;
    }
    // Personal details never leave the device.
    if (detectPersonalInfo(question)) {
      setMessages([...next, { from: "grandpa", ...fixedReply("personal_info", lang) }]);
      return;
    }
    setMessages(next);
    setBusy(true);
    // Only on-topic exchanges are sent back as history.
    const history: { role: "user" | "assistant"; content: string }[] = [];
    for (let i = 1; i < shown.length - 1; i++) {
      const q = shown[i];
      const a = shown[i + 1];
      if (q.from === "child" && a.from === "grandpa" && a.kind === "story") {
        history.push({ role: "user", content: q.text }, { role: "assistant", content: a.text });
      }
    }
    try {
      const res = await fetch("/api/ask-grandpa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, history: history.slice(-6), context: label, lang }),
      });
      const reply = (await res.json()) as Partial<GrandpaReply>;
      setMessages([
        ...next,
        reply.text && reply.mood && reply.kind ? { from: "grandpa", ...(reply as GrandpaReply) } : { from: "grandpa", ...fixedReply("error", lang) },
      ]);
    } catch {
      setMessages([...next, { from: "grandpa", ...fixedReply("error", lang) }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        ref={buttonRef}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="ask-grandpa"
        className={clsx(
          "fixed bottom-20 right-3 z-40 flex items-center gap-1 rounded-full border-2 border-border bg-surface p-1 font-display font-extrabold shadow-lg transition hover:-translate-y-0.5 sm:bottom-6 sm:right-6 sm:pr-4",
          (open || isStoryScreen(pathname) || pathname.startsWith("/admin")) && "hidden",
          open && !isStoryScreen(pathname) && "sm:flex"
        )}
      >
        <Grandpa mood="greeting" size={52} decorative priority />
        <span className="sr-only sm:not-sr-only">Ask Grandpa</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="ask-grandpa"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ask-grandpa-title"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="card fixed inset-x-2 bottom-2 top-16 z-50 flex flex-col overflow-hidden sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[600px] sm:max-h-[calc(100vh-8rem)] sm:w-[400px]"
          >
            <header className="flex items-center gap-2 border-b-2 border-border bg-saffron-soft px-3 py-2">
              <Grandpa mood="listening" size={48} decorative />
              <div className="flex-1">
                <h2 id="ask-grandpa-title" className="font-display text-xl font-extrabold leading-tight">
                  Ask Grandpa
                </h2>
                <p className="text-xs font-bold text-muted">
                  <T en="Only about the stories in the bag" te="సంచిలోని కథల గురించి మాత్రమే" />
                </p>
              </div>
              <button onClick={close} aria-label="Close Ask Grandpa" className="flex size-11 items-center justify-center rounded-full text-xl hover:bg-surface">
                ✕
              </button>
            </header>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-3" aria-live="polite">
              {shown.map((m, i) =>
                m.from === "child" ? (
                  <p key={i} lang={isTelugu(m.text) ? "te" : undefined} className="ml-10 rounded-2xl rounded-br-sm bg-river-soft px-3 py-2 text-right">
                    <span className="sr-only">You asked: </span>
                    {m.text}
                  </p>
                ) : (
                  <div key={i} className="mr-6 flex items-end gap-2">
                    <Grandpa mood={m.mood} size={56} />
                    <p lang={isTelugu(m.text) ? "te" : undefined} className="rounded-2xl rounded-bl-sm bg-surface-2 px-3 py-2">
                      <span className="sr-only">Grandpa: </span>
                      {m.text}
                    </p>
                  </div>
                )
              )}
              {busy && (
                <div className="flex items-end gap-2" role="status">
                  <Grandpa mood="long-ago" size={56} decorative />
                  <p className="rounded-2xl bg-surface-2 px-3 py-2 font-bold text-muted">
                    <T en="Grandpa is remembering…" te="తాతయ్య గుర్తు చేసుకుంటున్నాడు…" />
                  </p>
                </div>
              )}
              {shown.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {suggestions.map((s) => (
                    <button key={s} onClick={() => send(s)} className="min-h-11 rounded-full border-2 border-saffron bg-surface px-3 text-sm font-bold hover:bg-saffron-soft">
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(draft);
              }}
              className="border-t-2 border-border p-2"
            >
              <p className="mb-1 px-1 text-[11px] font-bold text-muted">
                🔒 <T en="Never share your name, age, school, address or phone number." te="నీ పేరు, వయసు, స్కూలు, అడ్రస్, ఫోన్ నంబర్ ఎప్పుడూ చెప్పొద్దు." />
              </p>
              <div className="flex gap-2">
                <label htmlFor="ask-grandpa-input" className="sr-only">
                  Your question for Grandpa
                </label>
                <input
                  ref={inputRef}
                  id="ask-grandpa-input"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  maxLength={MAX_QUESTION_LENGTH}
                  autoComplete="off"
                  placeholder={tx("Ask about a story…", "ఏదైనా కథ గురించి అడుగు…")}
                  className="min-h-11 flex-1 rounded-full border-2 border-border bg-surface-2 px-4"
                />
                <button type="submit" disabled={busy || !draft.trim()} className="min-h-11 rounded-full bg-saffron px-4 font-display font-extrabold text-[#3a2210] disabled:opacity-50">
                  Ask
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
