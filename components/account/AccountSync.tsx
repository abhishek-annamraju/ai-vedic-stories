"use client";

import { useEffect, useRef } from "react";
import { useAccount } from "@/lib/account-store";
import { useProgress } from "@/lib/progress-store";
import { mergeProgress, type SavedProgress } from "@/lib/account";

export async function pushProgress(p: SavedProgress) {
  await fetch("/api/account/progress", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(p),
  }).catch(() => {});
}

/** Loads the logged-in child's saved lotuses, merges them with this device's, and saves the result. */
export async function syncAfterLogin() {
  const res = await fetch("/api/account/me")
    .then((r) => r.json())
    .catch(() => null);
  if (!res?.enabled) return useAccount.getState().set({ status: "off" });
  if (!res.user) return useAccount.getState().set({ status: "out" });
  const local = useProgress.getState();
  const merged = mergeProgress({ storiesDone: local.storiesDone, chaptersDone: local.chaptersDone }, res.progress);
  useProgress.getState().setDone(merged);
  useAccount.getState().set({ status: "in", name: res.user.name });
  await pushProgress(merged);
}

/** Mounted once in the layout: checks who is logged in, then saves every new lotus to their account. */
export function AccountSync() {
  const status = useAccount((s) => s.status);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    syncAfterLogin();
  }, []);

  useEffect(() => {
    if (status !== "in") return;
    return useProgress.subscribe((s, prev) => {
      if (s.storiesDone === prev.storiesDone && s.chaptersDone === prev.chaptersDone) return;
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => pushProgress({ storiesDone: s.storiesDone, chaptersDone: s.chaptersDone }), 600);
    });
  }, [status]);

  return null;
}
