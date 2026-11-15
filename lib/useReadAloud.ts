"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Plain words for the speech engine: drop the light markdown the content uses. */
export function toSpeech(blocks: string[]): string {
  return blocks
    .map((b) => b.replace(/^[->]\s+/, "").replace(/\*\*|\*/g, ""))
    .join(". ")
    .replace(/\.\s*\./g, ".");
}

/**
 * "Grandpa reads aloud" using the browser's own speech engine — nothing is sent anywhere. Off by default;
 * if the browser has no speech engine the toggle simply doesn't appear.
 */
export function useReadAloud() {
  const supported = useSyncExternalStore(
    subscribe,
    () => typeof window !== "undefined" && "speechSynthesis" in window,
    () => false
  );
  const [on, setOn] = useState(false);

  const speak = useCallback(
    (text: string) => {
      if (!supported || !on || !text) return;
      const synth = window.speechSynthesis;
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const voices = synth.getVoices();
      u.voice = voices.find((v) => v.lang === "en-IN") ?? voices.find((v) => v.lang.startsWith("en")) ?? null;
      u.rate = 0.92;
      u.pitch = 0.85;
      synth.speak(u);
    },
    [supported, on]
  );

  useEffect(() => {
    if (!on && supported) window.speechSynthesis.cancel();
  }, [on, supported]);
  useEffect(() => () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  return { supported, on, setOn, speak };
}
