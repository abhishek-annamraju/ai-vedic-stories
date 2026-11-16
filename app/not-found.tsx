import { GrandpaSays } from "@/components/grandpa/Grandpa";
import { ButtonLink } from "@/components/ui/Button";
import { T } from "@/components/ui/T";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-16 text-center">
      <GrandpaSays mood="silly" size={120} tone="saffron">
        <T en="Oops! Grandpa took a silly wrong turn in the forest." te="అయ్యో! తాతయ్య అడవిలో దారి తప్పి వేరే వైపు తిరిగాడు." />
      </GrandpaSays>
      <ButtonLink href="/" className="mt-6">
        Back to the story bag
      </ButtonLink>
    </div>
  );
}
