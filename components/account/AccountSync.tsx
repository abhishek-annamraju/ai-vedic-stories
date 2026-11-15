"use client";

import { useEffect, useRef } from "react";
import { useAccount } from "@/lib/account-store";
import { useProgress } from "@/lib/progress-store";
import { nameKey, progressOnLogin, type SavedProgress } from "@/lib/account";

export async function pushProgress(p: SavedProgress) {
  await fetch("/api/account/progress", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(p),
  }).catch(() => {});
}

/** Loads the logged-in child's saved lotuses, merges them with this device's, and saves the result. */
export async function syncAfterLogin(): Promise<number | void> {
  const res = await fetch("/api/account/me")
    .then((r) => r.json())
    .catch(() => null);
  if (!res?.enabled) return useAccount.getState().set({ status: "off" });
  if (!res.user) {
    // Logged out (or the login ended) but another child's lotuses are still here: they're safe in their
    // story bag, so this device starts fresh for whoever reads next.
    if (useProgress.getState().owner) useProgress.getState().clearForLogout();
    return useAccount.getState().set({ status: "out" });
  }
  const local = useProgress.getState();
  const key = nameKey(res.user.name);
  const { progress, carried } = progressOnLogin(
    { storiesDone: local.storiesDone, chaptersDone: local.chaptersDone },
    local.owner,
    res.progress,
    key
  );
  useProgress.getState().setDone(progress, key);
  useAccount.getState().set({ status: "in", name: res.user.name });
  await pushProgress(progress);
  return carried;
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
