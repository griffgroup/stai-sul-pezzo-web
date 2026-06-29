"use client";

import { useState } from "react";
import QuestionCard from "@/components/QuestionCard";
import { mission1 } from "@/data/mission1";

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);

  const currentQuestion = mission1[currentIndex];
  const isFinished = currentIndex >= mission1.length;

  function handleNext(isCorrect: boolean) {
    if (isCorrect) {
      setScore((prev) => prev + 10);
      setCorrectAnswers((prev) => prev + 1);
    }

    setCurrentIndex((prev) => prev + 1);
  }

  if (isFinished) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 p-6 text-white">
        <section className="w-full max-w-xl rounded-3xl bg-white p-8 text-center text-slate-950 shadow-xl">
          <div className="mb-4 text-5xl">🎉</div>

          <h1 className="mb-3 text-3xl font-bold">
            Missione completata!
          </h1>

          <p className="mb-6 text-slate-600">
            Hai completato la prima missione di Stai sul Pezzo.
          </p>

          <div className="rounded-2xl bg-slate-100 p-5">
            <p className="text-lg font-bold">
              Punteggio: {score}
            </p>

            <p className="mt-2 text-slate-600">
              Risposte corrette: {correctAnswers} / {mission1.length}
            </p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 p-6 text-white">
      <QuestionCard
        question={currentQuestion}
        questionNumber={currentIndex + 1}
        totalQuestions={mission1.length}
        onNext={handleNext}
      />
    </main>
  );
}