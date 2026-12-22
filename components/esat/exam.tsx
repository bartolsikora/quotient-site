"use client";

import { useEffect, useMemo, useState, useSyncExternalStore, type CSSProperties } from "react";
import type { RenderedQuestion } from "@/components/quiz/quiz-card";
import { EmailGate, UNLOCK_KEY } from "@/components/esat/email-gate";
import { Hexagon } from "@/components/esat/hexagon";
import {
  scoreByModule,
  scoreByTopic,
  totalCorrect,
  type Attempt,
} from "@/lib/esat-scoring";
import { cn } from "@/lib/utils";

export type ExamQuestion = RenderedQuestion & { topic: string };

type Scheme = "standard" | "azure" | "ink";

// Colour schemes are chosen inside the exam only, and use the brand palette from BRAND.md.
// Each sets the exam's own CSS variables.
const SCHEMES: Record<Scheme, { label: string; vars: Record<string, string> }> = {
  standard: {
    label: "Off white",
    vars: {
      "--exam-bg": "#fdfdf8",
      "--exam-ink": "#1a1a1a",
      "--exam-muted": "#5c6066",
      "--exam-rule": "#dadbd6",
      "--exam-accent": "#084887",
      "--exam-on-accent": "#fdfdf8",
    },
  },
  azure: {
    label: "Steel Azure",
    vars: {
      "--exam-bg": "#084887",
      "--exam-ink": "#fdfdf8",
      "--exam-muted": "#dadbd6",
      "--exam-rule": "#909cc2",
      "--exam-accent": "#fdfdf8",
      "--exam-on-accent": "#084887",
    },
  },
  ink: {
    label: "Near black",
    vars: {
      "--exam-bg": "#1a1a1a",
      "--exam-ink": "#fdfdf8",
      "--exam-muted": "#dadbd6",
      "--exam-rule": "#5c6066",
      "--exam-accent": "#909cc2",
      "--exam-on-accent": "#1a1a1a",
    },
  },
};

const LETTERS = "ABCDEFGH";

function formatRemaining(ms: number): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

const outline =
  "rounded-full border border-[var(--exam-accent)] px-5 py-2 text-[15px] font-medium text-[var(--exam-accent)] hover:opacity-80 disabled:opacity-35";
const solid =
  "rounded-full bg-[var(--exam-accent)] px-5 py-2 text-[15px] font-medium text-[var(--exam-on-accent)] hover:opacity-90 disabled:opacity-35";

type Stage = "setup" | "exam" | "ended";

// Reads the stored unlock without an effect. The server snapshot is "locked", so the first
// render matches the server and the browser then updates to the stored value.
function subscribeUnlock(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}
function readUnlock() {
  return window.localStorage.getItem(UNLOCK_KEY) === "1";
}

export function EsatExam({
  title,
  questions,
  minutes,
  isDiagnostic,
  modules,
}: {
  title: string;
  questions: ExamQuestion[];
  minutes: number;
  isDiagnostic: boolean;
  modules: string[];
}) {
  const [stage, setStage] = useState<Stage>("setup");
  const [mode, setMode] = useState<"timed" | "untimed">("timed");
  const [scheme, setScheme] = useState<Scheme>("standard");
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<Attempt>({});
  const [flagged, setFlagged] = useState<Record<string, true>>({});
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [confirming, setConfirming] = useState(false);
  const [unlockedHere, setUnlockedHere] = useState(false);
  const storedUnlock = useSyncExternalStore(subscribeUnlock, readUnlock, () => false);
  const unlocked = unlockedHere || storedUnlock;

  // Timed runs end by themselves when the clock reaches zero, as the real test does.
  useEffect(() => {
    if (stage !== "exam" || endsAt === null) return;
    const id = window.setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t >= endsAt) setStage("ended");
    }, 500);
    return () => window.clearInterval(id);
  }, [stage, endsAt]);

  const current = questions[index];
  const answeredCount = useMemo(
    () => questions.filter((q) => chosen[q.id] !== undefined).length,
    [questions, chosen],
  );
  const flaggedCount = Object.keys(flagged).length;
  const remaining = endsAt === null ? null : Math.max(0, endsAt - now);

  function begin() {
    const start = Date.now();
    setNow(start);
    setEndsAt(mode === "timed" ? start + minutes * 60_000 : null);
    setIndex(0);
    setChosen({});
    setFlagged({});
    setConfirming(false);
    setStage("exam");
  }

  function toggleFlag(id: string) {
    setFlagged((prev) => {
      const next = { ...prev };
      if (next[id]) delete next[id];
      else next[id] = true;
      return next;
    });
  }

  function choose(id: string, option: number) {
    setChosen((prev) => ({ ...prev, [id]: option }));
  }

  const schemeVars = SCHEMES[scheme].vars as CSSProperties;

  if (stage === "setup") {
    return (
      <div style={schemeVars} className="bg-[var(--exam-bg)] text-[var(--exam-ink)]">
        <div className="border-t border-[var(--exam-rule)] pt-10">
          <h2 className="font-serif text-[28px] leading-[1.2]">Before you start</h2>
          <p className="mt-3 max-w-[40rem] text-[17px] leading-[1.6] text-[var(--exam-muted)]">
            {questions.length} multiple-choice questions. Each correct answer scores 1 mark and
            nothing is deducted for a wrong answer. Calculators are not allowed, so work on paper.
            {isDiagnostic
              ? " This diagnostic has three questions from each module."
              : questions.length === 27
                ? " This is a full-length part: 27 questions in 40 minutes."
                : ` The full ESAT part has 27 questions in 40 minutes. This paper has ${questions.length}, so the timed run is ${minutes} minutes.`}
          </p>

          <fieldset className="mt-8">
            <legend className="text-[15px] font-medium">Conditions</legend>
            <div className="mt-3 flex flex-col gap-3">
              {(
                [
                  ["timed", `Timed, ${minutes} minutes`, "The clock starts when you begin and the paper ends when it reaches zero."],
                  ["untimed", "Untimed", "Work at your own pace. No clock is shown."],
                ] as const
              ).map(([value, label, help]) => (
                <label key={value} className="flex cursor-pointer gap-3">
                  <input
                    type="radio"
                    name="mode"
                    value={value}
                    checked={mode === value}
                    onChange={() => setMode(value)}
                    className="mt-1.5 accent-[var(--exam-accent)]"
                  />
                  <span>
                    <span className="block text-[17px]">{label}</span>
                    <span className="block text-[15px] text-[var(--exam-muted)]">{help}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="text-[15px] font-medium">Colour scheme</legend>
            <div className="mt-3 flex flex-wrap gap-2" role="group">
              {(Object.keys(SCHEMES) as Scheme[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={scheme === key}
                  onClick={() => setScheme(key)}
                  className={cn(
                    "rounded-full border px-4 py-1.5 text-[15px]",
                    scheme === key
                      ? "border-[var(--exam-accent)] bg-[var(--exam-accent)] text-[var(--exam-on-accent)]"
                      : "border-[var(--exam-rule)] text-[var(--exam-muted)] hover:border-[var(--exam-accent)]",
                  )}
                >
                  {SCHEMES[key].label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-10">
            <button type="button" onClick={begin} className={solid}>
              Begin {title}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === "ended") {
    return (
      <div style={schemeVars} className="bg-[var(--exam-bg)] text-[var(--exam-ink)]">
        {!unlocked ? (
          <EmailGate paperTitle={title} onUnlock={() => setUnlockedHere(true)} />
        ) : (
          <Results
            title={title}
            isDiagnostic={isDiagnostic}
            modules={modules}
            questions={questions}
            chosen={chosen}
            onRetry={() => {
              setStage("setup");
              setEndsAt(null);
            }}
          />
        )}
      </div>
    );
  }

  // Exam stage
  return (
    <div style={schemeVars} className="bg-[var(--exam-bg)] text-[var(--exam-ink)]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--exam-rule)] pb-4 text-[15px]">
        <span className="text-[var(--exam-muted)]">{title}</span>
        <span className="font-medium" aria-live="off">
          {remaining === null ? "Untimed" : `Time left ${formatRemaining(remaining)}`}
        </span>
        <span className="text-[var(--exam-muted)]">
          {answeredCount} of {questions.length} answered · {flaggedCount} flagged
        </span>
      </div>

      <div className="mt-8 flex flex-col gap-8 md:flex-row">
        <nav aria-label="Question navigator" className="md:w-44 md:shrink-0">
          <div className="grid grid-cols-6 gap-2 md:grid-cols-4">
            {questions.map((q, i) => {
              const isCurrent = i === index;
              const isAnswered = chosen[q.id] !== undefined;
              const isFlagged = Boolean(flagged[q.id]);
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-current={isCurrent ? "step" : undefined}
                  aria-label={`Question ${i + 1}${isAnswered ? ", answered" : ", not answered"}${isFlagged ? ", flagged for review" : ""}`}
                  className={cn(
                    "relative h-10 border text-[15px]",
                    isCurrent
                      ? "border-[var(--exam-accent)] border-2 font-medium"
                      : "border-[var(--exam-rule)]",
                    isAnswered && "bg-[var(--exam-rule)]",
                  )}
                >
                  {i + 1}
                  {isFlagged && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-1.5 -right-1.5 text-[11px] text-[var(--exam-accent)]"
                    >
                      ⚑
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <p className="mt-4 text-[13px] text-[var(--exam-muted)]">
            Shaded: answered. ⚑: flagged for review.
          </p>
        </nav>

        <div className="min-w-0 flex-1">
          {current && (
            <article>
              <p className="text-[14px] text-[var(--exam-muted)]">
                Question {index + 1} of {questions.length}
              </p>
              <div className="mt-3 font-serif text-[21px] leading-[1.5]">{current.prompt}</div>
              <ol className="mt-6 flex flex-col gap-3">
                {current.options.map((option, optionIndex) => {
                  const isChosen = chosen[current.id] === optionIndex;
                  return (
                    <li key={optionIndex}>
                      <button
                        type="button"
                        aria-pressed={isChosen}
                        onClick={() => choose(current.id, optionIndex)}
                        className={cn(
                          "flex w-full items-baseline gap-3 border px-4 py-3 text-left text-[17px]",
                          isChosen
                            ? "border-2 border-[var(--exam-accent)]"
                            : "border-[var(--exam-rule)] hover:border-[var(--exam-accent)]",
                        )}
                      >
                        <span className="w-6 shrink-0 text-[var(--exam-muted)]">
                          {LETTERS[optionIndex]}
                        </span>
                        <span>{option}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </article>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--exam-rule)] pt-6">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setIndex((i) => Math.max(0, i - 1))}
                disabled={index === 0}
                className={outline}
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setIndex((i) => Math.min(questions.length - 1, i + 1))}
                disabled={index === questions.length - 1}
                className={outline}
              >
                Next
              </button>
            </div>
            <div className="flex gap-2">
              {current && (
                <button
                  type="button"
                  aria-pressed={Boolean(flagged[current.id])}
                  onClick={() => toggleFlag(current.id)}
                  className={outline}
                >
                  {flagged[current.id] ? "Unflag" : "Flag for review"}
                </button>
              )}
              <button type="button" onClick={() => setConfirming(true)} className={solid}>
                End exam
              </button>
            </div>
          </div>

          {confirming && (
            <div role="alertdialog" aria-labelledby="end-title" className="mt-6 border-t border-[var(--exam-rule)] pt-6">
              <p id="end-title" className="font-medium">
                Are you sure you want to end the exam?
              </p>
              <p className="mt-2 text-[15px] text-[var(--exam-muted)]">
                {questions.length - answeredCount} unanswered question
                {questions.length - answeredCount === 1 ? "" : "s"} will score zero. You cannot go
                back into the paper after you end it.
              </p>
              <div className="mt-4 flex gap-2">
                <button type="button" onClick={() => setStage("ended")} className={solid}>
                  Yes, end exam
                </button>
                <button type="button" onClick={() => setConfirming(false)} className={outline}>
                  Keep working
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Results({
  title,
  isDiagnostic,
  modules,
  questions,
  chosen,
  onRetry,
}: {
  title: string;
  isDiagnostic: boolean;
  modules: string[];
  questions: ExamQuestion[];
  chosen: Attempt;
  onRetry: () => void;
}) {
  const correct = totalCorrect(questions, chosen);
  const answered = questions.filter((q) => chosen[q.id] !== undefined).length;
  const byTopic = scoreByTopic(questions, chosen);
  const byModule = scoreByModule(questions, chosen);
  const weakest = [...byModule].sort((a, b) => a.ratio - b.ratio)[0];

  return (
    <div>
      <h2 className="font-serif text-[34px] leading-[1.15]">{title} results</h2>
      <p className="mt-4 text-[19px] text-[var(--exam-ink)]">
        {correct} of {questions.length} correct. You answered {answered}.
      </p>
      <p className="mt-2 max-w-[40rem] text-[15px] text-[var(--exam-muted)]">
        Each correct answer is 1 mark. The official score for each part is reported on a 1.0 to 9.0
        scale by the test provider. This page shows your raw marks only.
      </p>

      {isDiagnostic ? (
        <section className="mt-10 border-t border-[var(--exam-rule)] pt-8" aria-labelledby="module-heading">
          <h3 id="module-heading" className="font-serif text-[24px]">
            Where to focus first
          </h3>
          <ul className="mt-6 flex flex-col gap-5">
            {modules.map((m) => {
              const t = byModule.find((x) => x.label === m) ?? { correct: 0, total: 0, ratio: 0 };
              return (
                <li key={m}>
                  <div className="flex justify-between text-[16px]">
                    <span>{m}</span>
                    <span>
                      {t.correct} of {t.total}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full bg-[var(--exam-rule)]">
                    <div
                      className="h-2 bg-[var(--exam-accent)]"
                      style={{ width: `${Math.round(t.ratio * 100)}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
          {weakest && (
            <p className="mt-6 text-[17px]">
              Start with {weakest.label}. It is the lowest of the three on this diagnostic. Three
              questions per module is a small sample, so treat this as a starting point, not a
              verdict.
            </p>
          )}
        </section>
      ) : (
        <section className="mt-10 border-t border-[var(--exam-rule)] pt-8" aria-labelledby="hex-heading">
          <h3 id="hex-heading" className="font-serif text-[24px]">
            Topic breakdown
          </h3>
          <div className="mt-6">
            <Hexagon
              axes={byTopic.map((t) => ({ label: t.label, value: t.ratio }))}
              average={byTopic.map(() => 0.5)}
              averageLabel="Dashed line: cohort average. Placeholder at 50% until we have real cohort data."
            />
          </div>
          <ul className="mt-6 divide-y divide-[var(--exam-rule)] border-y border-[var(--exam-rule)] text-[16px]">
            {byTopic.map((t) => (
              <li key={t.label} className="flex justify-between py-2">
                <span>{t.label}</span>
                <span>
                  {t.correct} of {t.total}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-12 border-t border-[var(--exam-rule)] pt-8" aria-labelledby="solutions-heading">
        <h3 id="solutions-heading" className="font-serif text-[24px]">
          Worked solutions
        </h3>
        <ol className="mt-6 flex flex-col gap-8">
          {questions.map((q, i) => {
            const picked = chosen[q.id];
            const isRight = picked === q.correctOption;
            return (
              <li key={q.id} className="border-t border-[var(--exam-rule)] pt-6">
                <p className="text-[14px] text-[var(--exam-muted)]">
                  Question {i + 1} · {q.module} · {q.topic}
                </p>
                <div className="mt-2 font-serif text-[19px] leading-[1.5]">{q.prompt}</div>
                <p className="mt-3 text-[16px]">
                  {picked === undefined
                    ? "No answer given."
                    : isRight
                      ? `Correct, ${LETTERS[picked]}.`
                      : `Your answer ${LETTERS[picked]}. The answer is ${LETTERS[q.correctOption]}.`}
                </p>
                <div className="mt-3 text-[17px] leading-[1.6] text-[var(--exam-muted)]">
                  {q.explanation}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="mt-12">
        <button type="button" onClick={onRetry} className={outline}>
          Take it again
        </button>
      </div>
    </div>
  );
}
