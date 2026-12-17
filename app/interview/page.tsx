import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { interviewPrompts } from "@/content/questions";
import { questionOfTheDay } from "@/lib/quiz";

export const metadata: Metadata = {
  title: "Interview practice · quo/tient",
  description: "Engineering interview questions with a framework to talk through and a model answer.",
};

const framework = [
  "Clarify the question and state your assumptions.",
  "Break the problem into parts and say which one you will start with.",
  "Reason aloud, using physical principles and rough numbers.",
  "Check your answer against something you can picture, then summarise.",
];

export default function InterviewPage() {
  return (
    <div className="flex flex-col pb-20">
      <section className="pt-16 pb-10 sm:pt-20">
        <h1 className="font-serif text-[42px] leading-[1.1] tracking-[-0.01em] text-azure sm:text-[52px]">
          Interview practice
        </h1>
        <p className="mt-6 max-w-[40rem] text-[19px] leading-[1.6] text-slate-ink">
          Engineering interviews test how you think out loud. Try each question
          with the framework below before you open the model answer.
        </p>
      </section>

      <section aria-labelledby="framework-heading" className="border-t border-rule py-10">
        <h2 id="framework-heading" className="font-serif text-[28px] leading-[1.2] text-ink">
          A framework to talk through
        </h2>
        <ol className="mt-6 list-decimal space-y-3 pl-6 text-[17px] leading-[1.6] text-ink">
          {framework.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="qotd-heading" className="border-t border-rule py-10">
        <h2 id="qotd-heading" className="font-serif text-[28px] leading-[1.2] text-ink">
          Question of the day
        </h2>
        <Suspense fallback={null}>
          <InterviewQuestionOfTheDay />
        </Suspense>
      </section>

      <section aria-labelledby="bank-heading" className="border-t border-rule py-10">
        <h2 id="bank-heading" className="font-serif text-[28px] leading-[1.2] text-ink">
          Question bank
        </h2>
        <div className="mt-6">
          {interviewPrompts.map((item) => (
            <InterviewItem key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

// Reads the request date, so it sits inside a Suspense boundary.
async function InterviewQuestionOfTheDay() {
  await connection();
  const item = questionOfTheDay(interviewPrompts);
  if (!item) return null;
  return <InterviewItem item={item} />;
}

type InterviewEntry = (typeof interviewPrompts)[number];

function InterviewItem({ item }: { item: InterviewEntry }) {
  return (
    <article className="border-t border-rule py-6 first:border-t-0 first:pt-0">
      <p className="text-[14px] text-slate-ink">{item.topic}</p>
      <p className="mt-2 font-serif text-[21px] leading-[1.5] text-ink">{item.prompt}</p>
      <details className="mt-4 text-[17px] leading-[1.6] text-slate-ink">
        <summary className="cursor-pointer text-azure hover:underline">
          Framework and model answer
        </summary>
        <ol className="mt-4 list-decimal space-y-2 pl-6">
          {item.framework.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="mt-4">{item.modelAnswer}</p>
      </details>
    </article>
  );
}
