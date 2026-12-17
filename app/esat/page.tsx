import type { Metadata } from "next";
import { Suspense } from "react";
import { EsatPaper } from "@/components/quiz/esat-paper";
import { EsatQuestionOfTheDay } from "@/components/quiz/esat-question-of-the-day";
import { esatQuestions } from "@/content/questions";
import { renderQuestion } from "@/lib/render-question";

export const metadata: Metadata = {
  title: "ESAT practice · quo/tient",
  description: "Timed ESAT practice in Mathematics 1, Mathematics 2 and Physics, with worked solutions.",
};

export default function EsatPage() {
  const questions = esatQuestions.map(renderQuestion);

  return (
    <div className="flex flex-col pb-20">
      <section className="pt-16 pb-10 sm:pt-20">
        <h1 className="font-serif text-[42px] leading-[1.1] tracking-[-0.01em] text-azure sm:text-[52px]">
          ESAT practice
        </h1>
        <p className="mt-6 max-w-[40rem] text-[19px] leading-[1.6] text-slate-ink">
          Questions in Mathematics 1, Mathematics 2 and Physics. Each answer
          gives instant feedback and a worked solution. The real test allows no
          calculators, so these questions are set to be worked by hand.
        </p>
      </section>

      <section aria-labelledby="qotd-heading" className="pb-10">
        <h2 id="qotd-heading" className="font-serif text-[28px] leading-[1.2] text-ink">
          Question of the day
        </h2>
        <Suspense fallback={null}>
          <EsatQuestionOfTheDay />
        </Suspense>
      </section>

      <section aria-labelledby="paper-heading" className="border-t border-rule pt-10">
        <h2 id="paper-heading" className="font-serif text-[28px] leading-[1.2] text-ink">
          Practice questions
        </h2>
        <div className="mt-6">
          <EsatPaper questions={questions} />
        </div>
      </section>
    </div>
  );
}
