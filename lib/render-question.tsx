import { Fragment, type ReactNode } from "react";
import { Math } from "@/components/math";
import type { Question } from "@/content/questions/types";
import type { RenderedQuestion } from "@/components/quiz/quiz-card";

// Server-only helpers. Maths is rendered to HTML here, so KaTeX never ships to the browser.

// Splits $$...$$ (display) and $...$ (inline) segments and renders them with KaTeX.
export function renderMaths(text: string): ReactNode {
  const parts = text.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g);
  return parts.map((part, i) => {
    if (part.length > 4 && part.startsWith("$$") && part.endsWith("$$")) {
      return <Math key={i} tex={part.slice(2, -2)} display />;
    }
    if (part.length > 2 && part.startsWith("$") && part.endsWith("$")) {
      return <Math key={i} tex={part.slice(1, -1)} />;
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export function renderQuestion(question: Question): RenderedQuestion {
  return {
    id: question.id,
    module: question.module,
    difficulty: question.difficulty,
    prompt: renderMaths(question.prompt),
    options: question.options.map((option) => renderMaths(option)),
    correctOption: question.correctOption,
    explanation: renderMaths(question.explanation),
  };
}
