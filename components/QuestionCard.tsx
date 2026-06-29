"use client";

import { useState } from "react";
import { Question } from "@/types/question";

type QuestionCardProps = {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onNext: (isCorrect: boolean) => void;
};

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  onNext,
}: QuestionCardProps) {
  const [selected, setSelected] = useState<number | null>(null);

  const answered = selected !== null;
  const correct = selected === question.correct;

  function handleNext() {
  setSelected(null);
  onNext(correct);
}

  return (
    <section className="w-full max-w-xl rounded-3xl bg-white p-6 text-slate-900 shadow-xl">
      <p className="mb-2 text-sm font-bold text-slate-500">
        Domanda {questionNumber} di {totalQuestions}
      </p>

      <p className="mb-2 text-sm font-bold uppercase text-lime-600">
        {question.subject}
      </p>

      <h2 className="mb-6 text-2xl font-bold">{question.question}</h2>

      <div className="space-y-3">
        {question.answers.map((answer, index) => (
          <button
            key={index}
            disabled={answered}
            onClick={() => setSelected(index)}
            className="w-full rounded-xl border p-4 text-left hover:bg-lime-100 disabled:cursor-default"
          >
            {answer}
          </button>
        ))}
      </div>

      {answered && (
        <div className="mt-8 rounded-xl bg-slate-100 p-5">
          <h3 className="mb-2 text-xl font-bold">
            {correct ? "✅ Esatto!" : "💡 Quasi!"}
          </h3>

          <p className="mb-3">{question.explanation}</p>

          {question.memoryTip && (
            <p className="text-sm text-slate-600">
              <strong>Per ricordarlo:</strong> {question.memoryTip}
            </p>
          )}

          <button
            onClick={handleNext}
            className="mt-5 w-full rounded-xl bg-lime-400 p-3 font-bold text-slate-950"
          >
            Continua
          </button>
        </div>
      )}
    </section>
  );
}