"use client";

import { useAccount } from "@/lib/account-store";
import { logOut } from "@/lib/account-actions";

/** "Log out" at the top of every screen, shown only while a story bag is open on this device. */
export function LogoutButton() {
  const status = useAccount((s) => s.status);
  const name = useAccount((s) => s.name);
  if (status !== "in") return null;
  return (
    <button
      onClick={logOut}
      title={name ? `Log out of ${name}’s story bag` : "Log out"}
      className="flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-full bg-surface-2 px-3 font-display text-sm font-extrabold text-muted ring-2 ring-border transition hover:text-foreground focus-visible:outline-3 focus-visible:outline-offset-2"
    >
      <span aria-hidden>👋</span> <span className="max-[430px]:sr-only">Log out</span>
    </button>
  );
}
