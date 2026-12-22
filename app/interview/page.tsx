import type { Metadata } from "next";
import { SolutionVideo } from "@/components/solution-video";
import { interviewQuestions, type InterviewQuestion } from "@/content/questions";
import { renderMaths } from "@/lib/render-question";

export const metadata: Metadata = {
  title: "Interview practice · quo/tient",
  description:
    "Six engineering interview questions across maths, mechanics, electricity, statics and energy, with solution videos to follow.",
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
          with the framework below, then watch the solution video.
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

      <section aria-labelledby="bank-heading" className="border-t border-rule py-10">
        <h2 id="bank-heading" className="font-serif text-[28px] leading-[1.2] text-ink">
          Practice questions
        </h2>
        <p className="mt-4 max-w-[40rem] text-[17px] leading-[1.6] text-slate-ink">
          Six questions from across the course. Each will have a solution video.
        </p>
        <div className="mt-6">
          {interviewQuestions.map((item) => (
            <InterviewItem key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

function InterviewItem({ item }: { item: InterviewQuestion }) {
  return (
    <article className="border-t border-rule py-8 first:border-t-0 first:pt-0">
      <p className="text-[14px] text-slate-ink">{item.category}</p>
      <div className="mt-2 font-serif text-[21px] leading-[1.5] text-ink">
        {renderMaths(item.prompt)}
      </div>
      <SolutionVideo title={`Solution video: ${item.category} question`} videoUrl={item.videoUrl} />
    </article>
  );
}
