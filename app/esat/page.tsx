import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { EsatQuestionOfTheDay } from "@/components/quiz/esat-question-of-the-day";

export const metadata: Metadata = {
  title: "ESAT practice · quo/tient",
  description:
    "ESAT practice: free past papers from the official source, free starter prediction papers, and paid prediction papers, coming soon.",
};

const OFFICIAL_MATERIALS_URL = "https://esat-tmua.ac.uk/?p=809";

export default function EsatPage() {
  return (
    <div className="flex flex-col pb-20">
      <section className="pt-16 pb-10 sm:pt-20">
        <h1 className="font-serif text-[42px] leading-[1.1] tracking-[-0.01em] text-azure sm:text-[52px]">
          ESAT practice
        </h1>
        <p className="mt-6 max-w-[40rem] text-[19px] leading-[1.6] text-slate-ink">
          Practice is grouped in three tiers. Start with the official past papers, then work
          through the free prediction papers. Paid prediction papers are still in preparation.
        </p>
      </section>

      <section aria-labelledby="what-heading" className="border-t border-rule pt-10 pb-10">
        <h2 id="what-heading" className="font-serif text-[28px] leading-[1.2] text-ink">
          What the ESAT is
        </h2>
        <p className="mt-3 max-w-[40rem] text-[17px] leading-[1.6] text-slate-ink">
          The Engineering and Science Admissions Test is a computer-based test that some
          universities use for engineering and science courses. It is run by UAT-UK. Each part has
          27 multiple-choice questions in 40 minutes. Calculators are not allowed. Each correct
          answer scores 1 mark, and nothing is deducted for a wrong answer.
        </p>

        <h3 className="mt-8 font-serif text-[22px] leading-[1.3] text-ink">How it is divided</h3>
        <p className="mt-3 max-w-[40rem] text-[17px] leading-[1.6] text-slate-ink">
          The test has five parts: Mathematics 1, Biology, Chemistry, Physics and Mathematics 2.
          Most courses ask for Mathematics 1 and two further parts. Each part is timed separately
          and reported separately, on a scale from 1.0 to 9.0. For engineering, this site covers
          Mathematics 1, Mathematics 2 and Physics. Check each course’s own list before you
          choose your parts.
        </p>

        <h3 className="mt-8 font-serif text-[22px] leading-[1.3] text-ink">
          Target scores for Oxford, Cambridge and Imperial
        </h3>
        <p className="mt-3 max-w-[40rem] text-[17px] leading-[1.6] text-slate-ink">
          There is no pass mark. Cambridge and Imperial say so, and Oxford says it looks at the ESAT
          alongside the rest of an application, with no set weighting. UAT-UK scales scores so that
          the median candidate scores 4.5 and a score of 7.0 sits at the 90th percentile in each
          module. Any &ldquo;target score&rdquo; you see online is not set by the universities.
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

      <section aria-labelledby="tier-free-past" className="border-t border-rule pt-10">
        <h2 id="tier-free-past" className="font-serif text-[28px] leading-[1.2] text-ink">
          Free past papers
        </h2>
        <p className="mt-3 text-[17px] leading-[1.6] text-slate-ink">
          The ENGAA papers from 2016 to 2023, and the ESAT preparation guides, are published on
          the official ESAT preparation site run by UAT-UK. quo/tient links to these official
          files and does not host copies.
        </p>
        <p className="mt-4">
          <a
            href={OFFICIAL_MATERIALS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[17px] text-azure hover:underline"
          >
            Official past papers and guides (UAT-UK)
          </a>
        </p>
      </section>

      <section aria-labelledby="tier-free-prediction" className="border-t border-rule pt-10 mt-14">
        <h2 id="tier-free-prediction" className="font-serif text-[28px] leading-[1.2] text-ink">
          Free prediction papers
        </h2>
        <ul className="mt-6 divide-y divide-rule border-y border-rule">
          <li className="py-5">
            <Link href="/esat/practice" className="group block">
              <h3 className="font-serif text-[22px] leading-[1.3] text-azure group-hover:underline">
                Diagnostic and module papers
              </h3>
              <p className="mt-2 text-[17px] leading-[1.6] text-slate-ink">
                A nine-question diagnostic, then one paper each in Mathematics 1, Mathematics 2 and
                Physics. Timed or untimed, with a navigator and flags, like the real test. Results
                and worked solutions unlock with your email.
              </p>
            </Link>
          </li>
        </ul>
      </section>

      <section aria-labelledby="tier-paid" className="border-t border-rule pt-10 mt-14">
        <h2 id="tier-paid" className="font-serif text-[28px] leading-[1.2] text-ink">
          Paid prediction papers
        </h2>
        <ul className="mt-6 divide-y divide-rule border-y border-rule">
          <li className="py-5">
            <h3 className="font-serif text-[22px] leading-[1.3] text-ink">Full prediction papers</h3>
            <p className="mt-2 text-[17px] leading-[1.6] text-slate-ink">Coming soon.</p>
          </li>
        </ul>
      </section>
    </div>
  );
}
