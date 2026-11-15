import { Quiz } from "@/components/quiz/Quiz";
import { GrandpaSays } from "@/components/grandpa/Grandpa";

export const metadata = { title: "Quiz — Grandpa’s Story Bag" };

export default function QuizPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">🌟 Grandpa’s quiz</h1>
      <GrandpaSays mood="teaching" className="mt-3">
        How much do you remember? No rush — every answer teaches something.
      </GrandpaSays>
      <Quiz />
    </div>
  );
}
