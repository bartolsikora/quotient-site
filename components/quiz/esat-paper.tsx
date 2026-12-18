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

const outlineButton =
  "rounded-full border border-azure px-5 py-2 text-[15px] font-medium text-azure hover:bg-azure/5 disabled:opacity-40 disabled:hover:bg-transparent";
const primaryButton =
  "rounded-full bg-azure px-5 py-2 text-[15px] font-medium text-paper hover:bg-azure-hover disabled:opacity-40";

// One question per screen, with previous and next controls. Answers are kept only in memory
// for this visit. Nothing is stored or sent.
export function EsatPaper({ questions }: { questions: RenderedQuestion[] }) {
  const [moduleFilter, setModuleFilter] = useState<ModuleFilter>("All");
  const [chosen, setChosen] = useState<Record<string, number>>({});
  const [index, setIndex] = useState(0);
  const [showResult, setShowResult] = useState(false);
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
  function resetRun() {
    setChosen({});
    setIndex(0);
    setShowResult(false);
    setEndsAt(null);
  }

  function chooseModule(next: ModuleFilter) {
    setModuleFilter(next);
    resetRun();
  }

  const answered = visible.filter((q) => chosen[q.id] !== undefined);
  const correct = answered.filter((q) => chosen[q.id] === q.correctOption).length;
  const current = visible[index];
  const progress = visible.length === 0 ? 0 : ((index + 1) / visible.length) * 100;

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
              className={outlineButton}
            >
              Start timed run ({minutes} min)
            </button>
            <span>Or work through the questions untimed.</span>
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

      {visible.length > 0 && visible.length < 27 && (
        <p className="mt-4 text-[15px] text-slate-ink">
          This set has {visible.length} questions for this selection. A full ESAT part has 27
          questions in 40 minutes, so the timed run uses pro-rata time.
        </p>
      )}

      {visible.length === 0 && (
        <p className="mt-8 text-[17px] text-slate-ink">No questions in this module yet.</p>
      )}

      {visible.length > 0 && showResult && (
        <div className="mt-8 border-t border-rule pt-8">
          <h2 className="font-serif text-[28px] leading-[1.2] text-ink">Result</h2>
          <p className="mt-3 text-[17px] text-slate-ink">
            You answered {answered.length} of {visible.length} questions and got {correct} correct.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setShowResult(false);
                setIndex(0);
              }}
              className={outlineButton}
            >
              Review from the start
            </button>
            <button type="button" onClick={resetRun} className={primaryButton}>
              Start again
            </button>
          </div>
        </div>
      )}

      {visible.length > 0 && !showResult && current && (
        <div className="mt-8">
          <div className="h-px w-full bg-rule" aria-hidden="true">
            <div
              className="h-px bg-azure transition-[width] duration-300 motion-reduce:transition-none"
              style={{ width: `${progress}%` }}
            />
          </div>

          <QuizCard
            key={current.id}
            question={current}
            number={index + 1}
            total={visible.length}
            locked={timeUp}
            selected={chosen[current.id] ?? null}
            onChoose={(choice) =>
              setChosen((prev) => ({ ...prev, [current.id]: choice }))
            }
          />

          <div className="flex items-center justify-between border-t border-rule pt-6">
            <button
              type="button"
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              disabled={index === 0}
              className={outlineButton}
            >
              Previous
            </button>
            {index < visible.length - 1 ? (
              <button
                type="button"
                onClick={() => setIndex((i) => Math.min(visible.length - 1, i + 1))}
                className={primaryButton}
              >
                Next
              </button>
            ) : (
              <button type="button" onClick={() => setShowResult(true)} className={primaryButton}>
                See result
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
