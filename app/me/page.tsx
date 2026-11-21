import { MyStoryBag } from "@/components/account/MyStoryBag";
import { SettingsPanel } from "@/components/settings/SettingsPanel";
import { MyPath } from "@/components/journey/MyPath";
import { UpanishadPath } from "@/components/journey/UpanishadPath";
import { GrandpaSays } from "@/components/grandpa/Grandpa";
import { T } from "@/components/ui/T";

export const metadata = { title: "Me — Grandpa’s Story Bag" };

/**
 * Everything about "me" in one place: my paths of stories (the Ashtavakra Gita, then the Upanishad stories), my story
 * bag (name and lotuses), and my settings.
 */
export default function MePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <section id="path" aria-labelledby="path-title" className="scroll-mt-20">
        <h1 id="path-title" className="mb-4 font-display text-3xl font-extrabold sm:text-4xl">
          🪷 <T en="My path" te="నా దారి" />
        </h1>
        <MyPath />
      </section>

      <section id="upanishads" aria-label="Stories from the Upanishads" className="mt-12 scroll-mt-20">
        <UpanishadPath />
      </section>

      <section id="bag" aria-labelledby="bag-title" className="mx-auto mt-12 max-w-xl scroll-mt-20">
        <h2 id="bag-title" className="font-display text-3xl font-extrabold sm:text-4xl">
          🎒 <T en="My story bag" te="నా కథల సంచి" />
        </h2>
        <GrandpaSays mood="safe-shield" className="mt-3">
          <T en="Keep your lotuses safe, so they’re waiting for you on any phone or computer." te="నీ తామర పువ్వుల్ని జాగ్రత్తగా దాచుకో. ఏ ఫోన్‌లో అయినా, ఏ కంప్యూటర్‌లో అయినా అవి నీ కోసం ఎదురుచూస్తాయి." />
        </GrandpaSays>
        <MyStoryBag />
      </section>

      <section id="settings" aria-labelledby="settings-title" className="mx-auto mt-12 max-w-xl scroll-mt-20">
        <h2 id="settings-title" className="font-display text-2xl font-extrabold sm:text-3xl">
          ⚙️ <T en="Settings" te="సెట్టింగ్స్" />
        </h2>
        <GrandpaSays mood="laptop" className="mt-3">
          <T en="Let’s set things up just the way you like." te="నీకు నచ్చినట్టుగా అన్నీ సర్దుకుందాం." />
        </GrandpaSays>
        <SettingsPanel />
      </section>
    </div>
  );
}
