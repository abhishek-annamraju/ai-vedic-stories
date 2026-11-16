"use client";

import { useAccount } from "./account-store";
import { useProgress } from "./progress-store";

/** Log out on this device: the next child here starts fresh. */
export async function logOut() {
  await fetch("/api/account/logout", { method: "POST" }).catch(() => {});
  useProgress.getState().clearForLogout();
  useAccount.getState().set({ status: "out" });
}
