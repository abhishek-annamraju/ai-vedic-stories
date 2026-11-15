"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { GrandpaMood } from "@/lib/grandpa";
import { pickGrandpaVoice, voicePlan } from "@/lib/grandpa-voice";

export { toSpeech } from "./speech";

const subscribe = () => () => {};

/**
 * "Grandpa reads aloud" with the browser's own speech engine (nothing is sent anywhere). Each card is read as a
 * series of phrases with their own speed, pitch, loudness and pauses, following Grandpa's mood (see
 * lib/grandpa-voice.ts). Off by default; if the browser has no speech engine the button doesn't appear.
 */
export function useReadAloud() {
  const supported = useSyncExternalStore(
    subscribe,
    () => typeof window !== "undefined" && "speechSynthesis" in window,
    () => false
  );
  const [on, setOn] = useState(false);
  const run = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stop = useCallback(() => {
    run.current++;
    if (timer.current) clearTimeout(timer.current);
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  const speak = useCallback(
    (text: string, mood?: GrandpaMood) => {
      if (!supported || !on || !text) return;
      stop();
      const id = run.current;
      const synth = window.speechSynthesis;
      const voice = pickGrandpaVoice(synth.getVoices());
      const plan = voicePlan(text, mood);
      // Phrases are spoken one at a time so the pauses between them can be real silences.
      const say = (i: number) => {
        if (id !== run.current || i >= plan.length) return;
        const p = plan[i];
        const u = new SpeechSynthesisUtterance(p.text);
        if (voice) {
          u.voice = voice as SpeechSynthesisVoice;
          u.lang = voice.lang;
        }
        u.rate = p.rate;
        u.pitch = p.pitch;
        u.volume = p.volume;
        u.onend = () => {
          if (id === run.current) timer.current = setTimeout(() => say(i + 1), p.pauseAfter);
        };
        synth.speak(u);
      };
      // A small breath before Grandpa starts.
      timer.current = setTimeout(() => say(0), 250);
    },
    [supported, on, stop]
  );

  // Voices load asynchronously on some browsers; asking for them early makes the first card use the right one.
  useEffect(() => {
    if (!supported) return;
    window.speechSynthesis.getVoices();
    const noop = () => {};
    window.speechSynthesis.addEventListener?.("voiceschanged", noop);
    return () => window.speechSynthesis.removeEventListener?.("voiceschanged", noop);
  }, [supported]);

  useEffect(() => {
    if (!on) stop();
  }, [on, stop]);
  useEffect(() => stop, [stop]);

  return { supported, on, setOn, speak };
}
