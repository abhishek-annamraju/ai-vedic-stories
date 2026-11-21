"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { GrandpaSays } from "@/components/grandpa/Grandpa";
import { useAccount } from "@/lib/account-store";
import { AccountForms } from "./MyStoryBag";
import { T } from "@/components/ui/T";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { LocalLang } from "@/lib/useLang";
import type { Lang } from "@/lib/i18n";

const DISMISSED = "story-bag-welcome-later";

function wasDismissed() {
  try {
    return sessionStorage.getItem(DISMISSED) === "1";
  } catch {
    return false;
  }
}

/**
 * Grandpa's welcome for anyone who isn't logged in: pick a name (or log back in) so the lotuses are saved.
 * Always skippable ("Maybe later" closes it until the next visit) — stories are never blocked.
 */
export function WelcomeGate() {
  const status = useAccount((s) => s.status);
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [later, setLater] = useState(false);
  const [popupLang, setPopupLang] = useState<Lang>("en");
  const closeRef = useRef<HTMLButtonElement>(null);

  // Read the "maybe later" choice once we're in the browser.
  const [checked, setChecked] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => {
      setLater(wasDismissed());
      setChecked(true);
    }, 0);
    return () => clearTimeout(t);
  }, []);

  const open = checked && status === "out" && !later && !pathname.startsWith("/me") && !pathname.startsWith("/admin");

  const dismiss = () => {
    try {
      sessionStorage.setItem(DISMISSED, "1");
    } catch {}
    setLater(true);
  };

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && dismiss();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-[#0b0f2a]/60 p-3 backdrop-blur-sm sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <LocalLang.Provider value={popupLang}>
          <motion.div
            role="dialog"
            lang={popupLang}
            aria-modal="true"
            aria-labelledby="welcome-title"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 40 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="card max-h-[calc(100dvh-1.5rem)] w-full max-w-lg overflow-y-auto p-5 sm:p-6"
          >
            <div className="flex items-start justify-between gap-2">
              <h2 id="welcome-title" className="font-display text-2xl font-extrabold">
                <T en="Welcome to Grandpa’s Story Bag!" te="తాతయ్య కథల సంచికి స్వాగతం!" />
              </h2>
              {/* The pop-up opens in English; this switch only changes the pop-up. */}
              <div className="flex shrink-0 items-center gap-1">
              <LanguageToggle value={popupLang} onChange={setPopupLang} label="Welcome language" />
              <button
                ref={closeRef}
                onClick={dismiss}
                aria-label="Maybe later"
                className="flex size-11 shrink-0 items-center justify-center rounded-full text-xl hover:bg-surface-2"
              >
                ✕
              </button>
              </div>
            </div>
            <GrandpaSays mood="child-namaste" size={84} tone="saffron" className="mt-2">
              <T
                en="Namaste, little one! Pick a story name so Grandpa can keep your lotuses safe. Been here before? Just type your story name."
                te="నమస్తే బంగారం! నీకంటూ ఒక కథల పేరు పెట్టుకో, తాతయ్య నీ తామర పువ్వుల్ని జాగ్రత్తగా దాచి పెడతాడు. ఇంతకు ముందు వచ్చావా? నీ కథల పేరు టైప్ చెయ్యి చాలు."
              />
            </GrandpaSays>
            <AccountForms className="mt-4" />
            <button onClick={dismiss} className="mt-4 min-h-11 w-full rounded-full font-display font-bold text-muted underline hover:text-foreground">
              Maybe later — just tell me a story!
            </button>
          </motion.div>
          </LocalLang.Provider>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
