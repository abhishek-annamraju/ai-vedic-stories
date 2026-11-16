"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { clsx } from "clsx";
import { logOut } from "@/lib/account-actions";
import { Grandpa, GrandpaSays } from "@/components/grandpa/Grandpa";
import { Button, ButtonLink } from "@/components/ui/Button";
import { checkName, funName } from "@/lib/account";
import { useAccount } from "@/lib/account-store";
import { useProgress } from "@/lib/progress-store";
import { syncAfterLogin } from "./AccountSync";
import { T } from "@/components/ui/T";
import { accountMessage } from "@/lib/account-messages";

const input = "block min-h-12 w-full rounded-2xl border-2 border-border bg-surface px-4 text-lg font-bold";

function NameBadge({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-3xl border-4 border-saffron bg-saffron-soft px-6 py-3 font-display text-4xl font-extrabold">
      🎒 {name}
    </span>
  );
}

/* ---------------- I'm new ---------------- */

function SignUp() {
  const [name, setName] = useState("");
  // Three ready-made one-word names to tap (ones nobody has yet), so children don't use their real name.
  const [ideas, setIdeas] = useState<string[]>(() => [funName(), funName(), funName()]);
  const moreIdeas = async () => {
    const r = await fetch("/api/account/suggest")
      .then((x) => x.json())
      .catch(() => null);
    setIdeas(Array.isArray(r?.names) && r.names.length ? r.names : [funName(), funName(), funName()]);
  };
  useEffect(() => {
    const t = setTimeout(moreIdeas, 0);
    return () => clearTimeout(t);
  }, []);
  const [check, setCheck] = useState<{ name: string; ok: boolean; reason?: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [made, setMade] = useState<{ name: string } | null>(null);
  // Lotuses read as a guest on this device before signing up (they come along into the new story bag).
  const guestLotuses = useProgress((st) => (st.owner ? 0 : st.storiesDone.length + st.chaptersDone.length));

  const localProblem = name ? checkName(name) : null;

  // Ask the server whether the name is free, a moment after the child stops typing.
  useEffect(() => {
    if (!name || localProblem) return;
    const t = setTimeout(async () => {
      const r = await fetch(`/api/account/check?name=${encodeURIComponent(name)}`)
        .then((x) => x.json())
        .catch(() => null);
      if (r) setCheck({ name, ok: !!r.available, reason: r.reason ?? r.error });
    }, 400);
    return () => clearTimeout(t);
  }, [name, localProblem]);

  const current = check?.name === name ? check : null;
  const message = localProblem ?? current?.reason ?? null;
  const canCreate = !!name && !localProblem && current?.ok === true && !busy;

  async function create() {
    setBusy(true);
    setError(null);
    const r = await fetch("/api/account/signup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name }) })
      .then(async (x) => ({ ok: x.ok, body: await x.json() }))
      .catch(() => null);
    setBusy(false);
    if (!r) return setError("Grandpa couldn’t reach his notebook. Try again!");
    if (!r.ok) {
      setCheck({ name, ok: false, reason: r.body.error });
      return;
    }
    setMade({ name: r.body.name });
  }

  if (made) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center gap-4 text-center">
        <Grandpa mood="party-horn" size={140} />
        <p className="font-display text-2xl font-extrabold">
          <T en={`Welcome, ${made.name}!`} te={`స్వాగతం, ${made.name}!`} />
        </p>
        {guestLotuses > 0 && (
          <p className="rounded-full bg-leaf-soft px-4 py-1 font-bold">
            🪷{" "}
            <T
              en={`${guestLotuses} lotus${guestLotuses === 1 ? "" : "es"} you already earned ${guestLotuses === 1 ? "is" : "are"} saved too!`}
              te={`నువ్వు ఇప్పటికే పూయించిన ${guestLotuses} తామర పువ్వులు కూడా దాచిపెట్టాం!`}
            />
          </p>
        )}
        <p className="text-lg">
          <T en="Your story name is:" te="నీ కథల పేరు:" />
        </p>
        <NameBadge name={made.name} />
        <GrandpaSays mood="notes" tone="saffron">
          <T
            md
            en={`Remember it! On any phone or computer, just type **${made.name}** to open your story bag.`}
            te={`గుర్తు పెట్టుకో! ఏ ఫోన్‌లో అయినా, కంప్యూటర్‌లో అయినా **${made.name}** అని టైప్ చేస్తే చాలు, నీ కథల సంచి తెరుచుకుంటుంది.`}
          />
        </GrandpaSays>
        <Button variant="leaf" onClick={() => syncAfterLogin()}>
          ✅ Let’s read!
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="font-display text-lg font-bold">
          <T en="Pick a story name" te="ఒక కథల పేరు ఎంచుకో" />
        </span>
        <span className="block text-sm text-muted">
          <T en="Just one word — and not your real name!" te="ఒక్క మాటే — నీ అసలు పేరు మాత్రం కాదు!" />
        </span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value.replace(/[^A-Za-z0-9]/g, "").slice(0, 14))}
          className={clsx(input, "mt-1")}
          placeholder="Laddoo"
          autoComplete="off"
          aria-describedby="name-help"
        />
      </label>
      <p id="name-help" aria-live="polite" className={clsx("min-h-6 font-bold", message ? "text-[#c0392b]" : current?.ok ? "text-leaf" : "text-muted")}>
        {message ? (
          <T en={message} te={accountMessage(message, "te")} />
        ) : current?.ok ? (
          <T en="✓ That name is free!" te="✓ ఆ పేరు ఖాళీగా ఉంది!" />
        ) : name ? (
          <T en="Checking…" te="చూస్తున్నా…" />
        ) : (
          ""
        )}
      </p>
      <div>
        <p className="font-display font-bold">
          <T en="Or tap a name Grandpa picked for you:" te="లేదంటే తాతయ్య నీ కోసం ఎంచిన పేరు నొక్కు:" />
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {ideas.map((idea) => (
            <button
              key={idea}
              type="button"
              onClick={() => setName(idea)}
              aria-pressed={name === idea}
              className={clsx(
                "min-h-11 rounded-full border-2 px-4 font-display font-bold",
                name === idea ? "border-saffron bg-saffron-soft" : "border-border bg-surface-2"
              )}
            >
              {idea}
            </button>
          ))}
          <button
            type="button"
            onClick={moreIdeas}
            aria-label="Show me more names"
            className="min-h-11 rounded-full border-2 border-border bg-surface-2 px-4 font-display font-bold"
          >
            🎲 More
          </button>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button onClick={create} disabled={!canCreate}>
          {busy ? "Making…" : "Make my story bag →"}
        </Button>
      </div>
      {error && (
        <p className="font-bold text-[#c0392b]">
          <T en={error} te={accountMessage(error, "te")} />
        </p>
      )}
    </div>
  );
}

/* ---------------- I've been here ---------------- */

function LogIn() {
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function go() {
    setBusy(true);
    setError(null);
    const r = await fetch("/api/account/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    })
      .then(async (x) => ({ ok: x.ok, body: await x.json() }))
      .catch(() => null);
    setBusy(false);
    if (!r) return setError("Grandpa couldn’t reach his notebook. Try again!");
    if (!r.ok) return setError(r.body.error);
    await syncAfterLogin();
  }

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (name.trim() && !busy) go();
      }}
    >
      <label className="block">
        <span className="font-display text-lg font-bold">
          <T en="Your story name" te="నీ కథల పేరు" />
        </span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value.replace(/[^A-Za-z0-9 ]/g, "").slice(0, 24))}
          className={clsx(input, "mt-1")}
          placeholder="Laddoo"
          autoComplete="off"
          autoCapitalize="words"
        />
      </label>
      <p aria-live="polite" className="min-h-6 font-bold text-[#c0392b]">
        {error && <T en={error} te={accountMessage(error, "te")} />}
      </p>
      <Button type="submit" disabled={!name.trim() || busy}>
        {busy ? "Opening…" : "Open my story bag →"}
      </Button>
    </form>
  );
}

/* ---------------- page ---------------- */

export function MyStoryBag() {
  const { status, name } = useAccount();
  const lotuses = useProgress((s) => s.storiesDone.length + s.chaptersDone.length);

  if (status === "loading") return <div className="card mt-6 h-64" aria-busy="true" />;

  if (status === "off")
    return (
      <div className="card mt-6 p-6">
        <GrandpaSays mood="armchair" tone="saffron">
          <T
            en="Saving to an account isn’t switched on yet. Don’t worry — your lotuses are saved on this device!"
            te="ఇంకా అకౌంట్‌లో దాచే ఏర్పాటు మొదలవలేదు. దిగులు పడకు — నీ తామర పువ్వులు ఈ ఫోన్‌లో భద్రంగా ఉన్నాయి!"
          />
        </GrandpaSays>
      </div>
    );

  if (status === "in")
    return (
      <div className="card mt-6 flex flex-col items-center gap-4 p-6 text-center">
        <Grandpa mood="hug-child" size={150} />
        <p className="font-display text-3xl font-extrabold">
          <T en={`Hello, ${name}!`} te={`హలో, ${name}!`} />
        </p>
        <p className="text-lg">
          🪷{" "}
          <T
            en={`${lotuses} lotus${lotuses === 1 ? "" : "es"} saved in your story bag. They’ll be here on any device you open it on.`}
            te={`నీ కథల సంచిలో ${lotuses} తామర పువ్వులు దాచి ఉన్నాయి. ఏ ఫోన్‌లో తెరిచినా అవి అక్కడే ఉంటాయి.`}
          />
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href="/ashtavakra">Back to my stories →</ButtonLink>
          <Button variant="soft" onClick={logOut}>
            👋 Log out
          </Button>
        </div>
      </div>
    );

  return <AccountForms className="card mt-6 p-5 sm:p-7" />;
}


/** "I'm new" / "I've been here", used on the Me page and in Grandpa's welcome pop-up. */
export function AccountForms({ className, start = "new" }: { className?: string; start?: "new" | "back" }) {
  const [tab, setTab] = useState<"new" | "back">(start);
  return (
    <div className={className}>
      <div className="mb-5 grid grid-cols-2 gap-2" role="tablist">
        {(
          [
            ["new", "🌱 I’m new"],
            ["back", "🔑 I’ve been here"],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={clsx("min-h-12 rounded-2xl border-2 font-display text-lg font-extrabold", tab === k ? "border-saffron bg-saffron-soft" : "border-border bg-surface-2 text-muted")}
          >
            {label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
          {tab === "new" ? <SignUp /> : <LogIn />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
