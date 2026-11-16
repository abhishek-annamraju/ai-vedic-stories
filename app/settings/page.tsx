import { permanentRedirect } from "next/navigation";

/** Settings now live on the Me page, under the story bag. */
export default function SettingsPage() {
  permanentRedirect("/me#settings");
}
