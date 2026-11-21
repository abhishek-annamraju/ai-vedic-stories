"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

/** The passkey box for /admin. */
export function AdminLogin() {
  const router = useRouter();
  const [passkey, setPasskey] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="card mt-6 space-y-3 p-5"
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        setError(null);
        const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ passkey }) })
          .then(async (x) => ({ ok: x.ok, body: await x.json() }))
          .catch(() => null);
        setBusy(false);
        if (!r) return setError("Couldn’t reach the server. Try again.");
        if (!r.ok) return setError(r.body.error ?? "That didn’t work.");
        setPasskey("");
        router.refresh();
      }}
    >
      <label className="block">
        <span className="font-display text-lg font-bold">Passkey</span>
        <input
          type="password"
          autoComplete="current-password"
          value={passkey}
          onChange={(e) => setPasskey(e.target.value)}
          className="mt-1 min-h-12 w-full rounded-2xl border-2 border-border bg-surface-2 px-4 text-lg"
        />
      </label>
      <p aria-live="polite" className="min-h-6 font-bold text-[#c0392b]">
        {error}
      </p>
      <Button type="submit" disabled={!passkey || busy}>
        {busy ? "Checking…" : "Open the admin page →"}
      </Button>
    </form>
  );
}

export function AdminLogout() {
  const router = useRouter();
  return (
    <Button
      variant="soft"
      onClick={async () => {
        await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
        router.refresh();
      }}
    >
      Lock the admin page
    </Button>
  );
}
