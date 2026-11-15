import { Character } from "@/components/characters/Character";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-16 text-center">
      <Character id="svetaketu" size={110} decorative />
      <h1 className="mt-4 font-display text-3xl font-extrabold">Oops! This path is lost in the forest.</h1>
      <ButtonLink href="/" className="mt-6">Back to the gurukul</ButtonLink>
    </div>
  );
}
