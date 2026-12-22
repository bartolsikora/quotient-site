import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EsatExam, type ExamQuestion } from "@/components/esat/exam";
import { getPaper, PAPERS } from "@/lib/esat-papers";
import { paperMinutes } from "@/lib/quiz";
import { renderQuestion } from "@/lib/render-question";
import { topicOf } from "@/content/questions/topics";

// Unknown paper names return 404 rather than rendering a blank page.
export const dynamicParams = false;

export function generateStaticParams() {
  return PAPERS.map((p) => ({ paper: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ paper: string }>;
}): Promise<Metadata> {
  const { paper } = await params;
  const found = getPaper(paper);
  if (!found) return { title: "ESAT practice · quo/tient" };
  return {
    title: `${found.title} · ESAT practice · quo/tient`,
    description: found.description,
  };
}

export default async function EsatPaperPage({
  params,
}: {
  params: Promise<{ paper: string }>;
}) {
  const { paper: slug } = await params;
  const paper = getPaper(slug);
  if (!paper) notFound();

  const questions: ExamQuestion[] = paper.questions.map((q) => ({
    ...renderQuestion(q),
    topic: topicOf(q.id),
  }));
  const modules = [...new Set(paper.questions.map((q) => q.module))];
  const minutes = paperMinutes(paper.questions.length);

  return (
    <div className="flex flex-col pb-20">
      <section className="pt-16 pb-10 sm:pt-20">
        <p className="text-[15px] text-slate-ink">
          <Link href="/esat/practice" className="text-azure hover:underline">
            ESAT practice
          </Link>{" "}
          / {paper.title}
        </p>
        <h1 className="mt-4 font-serif text-[42px] leading-[1.1] tracking-[-0.01em] text-azure sm:text-[52px]">
          {paper.title}
        </h1>
        <p className="mt-6 max-w-[40rem] text-[19px] leading-[1.6] text-slate-ink">
          {paper.description}
        </p>
      </section>

      <EsatExam
        title={paper.title}
        questions={questions}
        minutes={minutes}
        isDiagnostic={paper.isDiagnostic}
        modules={modules}
      />
    </div>
  );
}
