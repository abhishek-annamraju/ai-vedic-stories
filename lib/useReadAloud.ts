"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { GrandpaMood } from "@/lib/grandpa";
import { pickGrandpaVoice, voicePlan } from "@/lib/grandpa-voice";
import { clipId, isTelugu } from "@/lib/narration";
import RECORDED from "@/lib/voice-manifest.json";

export { toSpeech } from "./speech";

const subscribe = () => () => {};
const recorded = new Set<string>(RECORDED as string[]);

/**
 * "Read to me". Plays Grandpa's recorded voice (public/voice/<clip>.mp3) when a card has a recording; otherwise
 * falls back to the browser's own speech engine, acted out phrase by phrase (lib/grandpa-voice.ts).
 */
export function useReadAloud() {
  const hasSpeech = useSyncExternalStore(
    subscribe,
    () => typeof window !== "undefined" && "speechSynthesis" in window,
    () => false
  );
  const supported = hasSpeech || recorded.size > 0;
  const [on, setOnState] = useState(false);
  const run = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // One audio element for the whole story, so phones keep allowing playback after the first tap.
  const audio = useRef<HTMLAudioElement | null>(null);

  const stop = useCallback(() => {
    run.current++;
    if (timer.current) clearTimeout(timer.current);
    audio.current?.pause();
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  const setOn = useCallback((value: boolean) => {
    if (value && !audio.current && typeof Audio !== "undefined") {
      audio.current = new Audio();
      audio.current.preload = "auto";
      // Unlock audio on iOS/Android inside the child's tap.
      audio.current.play().catch(() => {});
    }
    setOnState(value);
  }, []);

  const browserVoice = useCallback(
    (text: string, mood: GrandpaMood | undefined, id: number) => {
      if (!hasSpeech) return;
      const synth = window.speechSynthesis;
      // A Telugu card needs a Telugu voice; an English voice reading Telugu letters would only spell nonsense.
      const telugu = isTelugu(text);
      const voice = telugu ? (synth.getVoices().find((v) => v.lang.toLowerCase().startsWith("te")) ?? null) : pickGrandpaVoice(synth.getVoices());
      if (telugu && !voice) return;
      const plan = voicePlan(text, mood);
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
      timer.current = setTimeout(() => say(0), 250);
    },
    [hasSpeech]
  );

  const speak = useCallback(
    (text: string, mood?: GrandpaMood) => {
      if (!supported || !on || !text) return;
      stop();
      const id = run.current;
      const clip = clipId(text, mood);
      if (recorded.has(clip) && audio.current) {
        const a = audio.current;
        a.src = `/voice/${clip}.mp3`;
        // If the file can't play (offline, old browser), Grandpa's browser voice takes over.
        timer.current = setTimeout(() => a.play().catch(() => id === run.current && browserVoice(text, mood, id)), 200);
        return;
      }
      browserVoice(text, mood, id);
    },
    [supported, on, stop, browserVoice]
  );

  // Voices load asynchronously on some browsers; asking early makes the first card use the right one.
  useEffect(() => {
    if (hasSpeech) window.speechSynthesis.getVoices();
  }, [hasSpeech]);

  useEffect(() => {
    if (!on) stop();
  }, [on, stop]);
  useEffect(() => stop, [stop]);

  return { supported, on, setOn, speak };
}
