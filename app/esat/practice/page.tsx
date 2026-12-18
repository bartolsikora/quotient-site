import type { Metadata } from "next";
import Link from "next/link";
import { EsatPaper } from "@/components/quiz/esat-paper";
import { esatQuestions } from "@/content/questions";
import { renderQuestion } from "@/lib/render-question";

export const metadata: Metadata = {
  title: "ESAT starter practice set · quo/tient",
  description:
    "A free starter set of ESAT questions in Mathematics 1, Mathematics 2 and Physics, one at a time, with worked solutions.",
};

export default function EsatPracticePage() {
  const questions = esatQuestions.map(renderQuestion);

  return (
    <div className="flex flex-col pb-20">
      <section className="pt-16 pb-10 sm:pt-20">
        <p className="text-[15px] text-slate-ink">
          <Link href="/esat" className="text-azure hover:underline">
            ESAT practice
          </Link>{" "}
          / Starter set
        </p>
        <h1 className="mt-4 font-serif text-[42px] leading-[1.1] tracking-[-0.01em] text-azure sm:text-[52px]">
          Starter practice set
        </h1>
        <p className="mt-6 max-w-[40rem] text-[19px] leading-[1.6] text-slate-ink">
          Questions in Mathematics 1, Mathematics 2 and Physics, one at a time. Choose an answer
          to see whether it is right, then read the worked solution. The real test allows no
          calculators, so these questions are set to be worked by hand.
        </p>
      </section>

      <EsatPaper questions={questions} />
    </div>
  );
}
