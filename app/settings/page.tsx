import { SettingsPanel } from "@/components/settings/SettingsPanel";
import { GrandpaSays } from "@/components/grandpa/Grandpa";

export const metadata = { title: "Settings — Grandpa’s Story Bag" };

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">⚙️ Settings</h1>
      <GrandpaSays mood="laptop" className="mt-3">
        Let’s set things up just the way you like.
      </GrandpaSays>
      <SettingsPanel />
    </div>
  );
}
