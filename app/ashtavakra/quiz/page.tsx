import { Quiz } from "@/components/quiz/Quiz";

export const metadata = { title: "Quiz — Gurukul Stories" };

export default function QuizPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">🌟 Gurukul quiz</h1>
      <p className="mt-1 text-muted">How much do you remember? No rush — every answer teaches something.</p>
      <Quiz />
    </div>
  );
}
