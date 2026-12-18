"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// Pre-rendered on the server (see lib/render-question.tsx), so this client component
// never imports KaTeX.
export type RenderedQuestion = {
  id: string;
  module: string;
  difficulty: string;
  prompt: ReactNode;
  options: ReactNode[];
  correctOption: number;
  explanation: ReactNode;
};

// Uncontrolled by default (question of the day). Pass `selected` and `onChoose` to control
// the answer from a parent, as the click-through practice set does.
export function QuizCard({
  question,
  number,
  total,
  locked = false,
  selected: selectedProp,
  onChoose,
}: {
  question: RenderedQuestion;
  number?: number;
  total?: number;
  locked?: boolean;
  selected?: number | null;
  onChoose?: (index: number) => void;
}) {
  const [internal, setInternal] = useState<number | null>(null);
  const controlled = selectedProp !== undefined;
  const selected = controlled ? selectedProp : internal;
  const answered = selected !== null;
  const correct = selected === question.correctOption;

  function choose(index: number) {
    if (answered || locked) return;
    if (controlled) {
      onChoose?.(index);
    } else {
      setInternal(index);
    }
  }

  const label =
    number !== undefined
      ? `Question ${number}${total !== undefined ? ` of ${total}` : ""} · `
      : null;

  return (
    <article className="border-t border-rule py-8">
      <p className="text-[14px] text-slate-ink">
        {label}
        {question.module} · {question.difficulty}
      </p>
      <div className="mt-3 font-serif text-[21px] leading-[1.5] text-ink">
        {question.prompt}
      </div>

      <ol className="mt-5 flex flex-col gap-3">
        {question.options.map((option, index) => {
          const isCorrect = index === question.correctOption;
          const isChosen = index === selected;
          return (
            <li key={index}>
              <button
                type="button"
                onClick={() => choose(index)}
                disabled={answered || locked}
                aria-pressed={isChosen}
                className={cn(
                  "flex w-full items-baseline gap-3 rounded-sm border px-4 py-3 text-left text-[17px] transition-colors",
                  "border-rule text-ink enabled:hover:border-azure",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure",
                  answered && isCorrect && "border-azure bg-azure/5",
                  answered && isChosen && !isCorrect && "border-ink text-slate-ink line-through",
                  (answered || locked) && "cursor-default",
                )}
              >
                <span className="w-6 shrink-0 text-slate-ink">
                  {String.fromCharCode(65 + index)}
                </span>
                <span>{option}</span>
              </button>
            </li>
          );
        })}
      </ol>

      {answered && (
        <div role="status" className="mt-5">
          <p className={cn("font-medium", correct ? "text-azure" : "text-ink")}>
            {correct
              ? "Correct."
              : `Not quite. The answer is ${String.fromCharCode(65 + question.correctOption)}.`}
          </p>
          <details className="mt-3 text-[17px] leading-[1.6] text-slate-ink">
            <summary className="cursor-pointer text-azure hover:underline">
              Worked solution
            </summary>
            <div className="mt-3">{question.explanation}</div>
          </details>
        </div>
      )}
    </article>
  );
}
