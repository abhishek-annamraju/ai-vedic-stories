import { SettingsPanel } from "@/components/settings/SettingsPanel";

export const metadata = { title: "Settings — Gurukul Stories" };

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">⚙️ Settings</h1>
      <SettingsPanel />
    </div>
  );
}
