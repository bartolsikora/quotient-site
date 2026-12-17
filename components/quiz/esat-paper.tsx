"use client";

import { useEffect, useMemo, useState } from "react";
import { QuizCard, type RenderedQuestion } from "@/components/quiz/quiz-card";
import { paperMinutes } from "@/lib/quiz";
import { cn } from "@/lib/utils";

const MODULES = ["All", "Maths 1", "Maths 2", "Physics"] as const;
type ModuleFilter = (typeof MODULES)[number];

function formatRemaining(ms: number): string {
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function EsatPaper({ questions }: { questions: RenderedQuestion[] }) {
  const [moduleFilter, setModuleFilter] = useState<ModuleFilter>("All");
  // Answers are kept only in memory for this visit. Nothing is stored or sent.
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [now, setNow] = useState(0);

  const visible = useMemo(
    () =>
      moduleFilter === "All"
        ? questions
        : questions.filter((q) => q.module === moduleFilter),
    [questions, moduleFilter],
  );

  const minutes = paperMinutes(visible.length);
  const timerRunning = endsAt !== null;
  const remaining = endsAt === null ? null : endsAt - now;
  const timeUp = remaining !== null && remaining <= 0;

  useEffect(() => {
    if (endsAt === null) return;
    const id = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(id);
  }, [endsAt]);

  function startTimer() {
    const start = Date.now();
    setNow(start);
    setEndsAt(start + minutes * 60_000);
  }

  // Changing module starts a fresh run, so cards and counts stay in step.
  function chooseModule(next: ModuleFilter) {
    setModuleFilter(next);
    setEndsAt(null);
    setAnswers({});
  }

  const visibleIds = new Set(visible.map((q) => q.id));
  const answered = Object.keys(answers).filter((id) => visibleIds.has(id));
  const correct = answered.filter((id) => answers[id]).length;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Choose a module">
        {MODULES.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => chooseModule(m)}
            aria-pressed={moduleFilter === m}
            className={cn(
              "rounded-full border px-4 py-1.5 text-[15px] transition-colors",
              moduleFilter === m
                ? "border-azure bg-azure text-paper"
                : "border-rule text-slate-ink hover:border-azure hover:text-ink",
            )}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4 text-[17px] text-slate-ink">
        {!timerRunning && (
          <>
            <button
              type="button"
              onClick={startTimer}
              disabled={visible.length === 0}
              className="rounded-full bg-azure px-5 py-2 text-[15px] font-medium text-paper hover:bg-azure-hover disabled:opacity-50"
            >
              Start timed run ({minutes} min)
            </button>
            <span>Or answer untimed below.</span>
          </>
        )}
        {timerRunning && !timeUp && (
          <span className="font-medium text-ink" aria-live="off">
            Time left: {formatRemaining(remaining ?? 0)}
          </span>
        )}
        {timeUp && <span className="font-medium text-ink">Time is up. Answers are now locked.</span>}
        <span>
          {answered.length} of {visible.length} answered, {correct} correct.
        </span>
      </div>

      {visible.length < 27 && (
        <p className="mt-4 text-[15px] text-slate-ink">
          This starter bank has {visible.length} questions for this selection. A full ESAT part has
          27 questions in 40 minutes, so the timed run uses pro-rata time.
        </p>
      )}

      <div className="mt-4">
        {visible.map((q, index) => (
          <QuizCard
            key={q.id}
            question={q}
            number={index + 1}
            locked={timeUp}
            onAnswer={(id, isCorrect) => setAnswers((prev) => ({ ...prev, [id]: isCorrect }))}
          />
        ))}
        <div className="border-t border-rule" />
      </div>
    </div>
  );
}
