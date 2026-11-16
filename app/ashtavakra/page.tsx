import { permanentRedirect } from "next/navigation";
import { PATH_HREF } from "@/lib/routes";

/** The story path now lives on the Me page. */
export default function AshtavakraPath() {
  permanentRedirect(PATH_HREF);
}
