import { MyStoryBag } from "@/components/account/MyStoryBag";
import { SettingsPanel } from "@/components/settings/SettingsPanel";
import { GrandpaSays } from "@/components/grandpa/Grandpa";
import { T } from "@/components/ui/T";

export const metadata = { title: "Me — Grandpa’s Story Bag" };

/** Everything about "me" in one place: my story bag (name and lotuses) and how the app looks and moves. */
export default function MePage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-6">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
        🎒 <T en="My story bag" te="నా కథల సంచి" />
      </h1>
      <GrandpaSays mood="safe-shield" className="mt-3">
        <T en="Keep your lotuses safe, so they’re waiting for you on any phone or computer." te="నీ తామర పువ్వుల్ని జాగ్రత్తగా దాచుకో. ఏ ఫోన్‌లో అయినా, ఏ కంప్యూటర్‌లో అయినా అవి నీ కోసం ఎదురుచూస్తాయి." />
      </GrandpaSays>
      <MyStoryBag />

      <h2 id="settings" className="mt-10 scroll-mt-20 font-display text-2xl font-extrabold sm:text-3xl">
        ⚙️ <T en="Settings" te="సెట్టింగ్స్" />
      </h2>
      <GrandpaSays mood="laptop" className="mt-3">
        <T en="Let’s set things up just the way you like." te="నీకు నచ్చినట్టుగా అన్నీ సర్దుకుందాం." />
      </GrandpaSays>
      <SettingsPanel />
    </div>
  );
}
