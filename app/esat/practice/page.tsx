import type { Metadata } from "next";
import Link from "next/link";
import { PAPERS } from "@/lib/esat-papers";

export const metadata: Metadata = {
  title: "ESAT practice · quo/tient",
  description:
    "Exam-style ESAT practice: a diagnostic across three modules, and one paper per module, with results and worked solutions after you enter your email.",
};

export default function EsatPracticePage() {
  return (
    <div className="flex flex-col pb-20">
      <section className="pt-16 pb-10 sm:pt-20">
        <p className="text-[15px] text-slate-ink">
          <Link href="/esat" className="text-azure hover:underline">
            ESAT
          </Link>{" "}
          / Practice
        </p>
        <h1 className="mt-4 font-serif text-[42px] leading-[1.1] tracking-[-0.01em] text-azure sm:text-[52px]">
          ESAT practice
        </h1>
        <p className="mt-6 max-w-[40rem] text-[19px] leading-[1.6] text-slate-ink">
          Each paper works like the real test. Choose timed or untimed, flag questions to come back
          to, and end the paper when you are ready. Results and worked solutions unlock once you
          enter your email.
        </p>
      </section>

      <ul className="divide-y divide-rule border-y border-rule">
        {PAPERS.map((p) => (
          <li key={p.slug} className="py-6">
            <Link href={`/esat/papers/${p.slug}`} className="group block">
              <h2 className="font-serif text-[24px] leading-[1.3] text-azure group-hover:underline">
                {p.title}
              </h2>
              <p className="mt-2 text-[17px] leading-[1.6] text-slate-ink">
                {p.description} {p.questions.length} questions.
              </p>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-10 max-w-[40rem] text-[15px] leading-[1.6] text-slate-ink">
        Each module paper has 27 questions in 40 minutes, the same as a part of the real test. The
        diagnostic is shorter, so its timed run is scaled to its nine questions.
      </p>
    </div>
  );
}
