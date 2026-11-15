"use client";

import { create } from "zustand";

/** Whether the Ask Grandpa window is open — shared so any page can open it. Never persisted. */
export const useChat = create<{ open: boolean; setOpen: (open: boolean) => void }>()((set) => ({
  open: false,
  setOpen: (open) => set({ open }),
}));
