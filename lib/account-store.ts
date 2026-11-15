"use client";

import { create } from "zustand";

/** Who is logged in on this device. Not persisted: the server cookie is the source of truth. */
export type AccountStatus = "loading" | "off" | "out" | "in";

export const useAccount = create<{
  status: AccountStatus;
  name: string | null;
  set: (s: { status: AccountStatus; name?: string | null }) => void;
}>()((set) => ({
  status: "loading",
  name: null,
  set: ({ status, name = null }) => set({ status, name }),
}));
