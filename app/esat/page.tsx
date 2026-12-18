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
          through the free starter set. Paid prediction papers are still in preparation.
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
                Starter practice set
              </h3>
              <p className="mt-2 text-[17px] leading-[1.6] text-slate-ink">
                30 original questions across Mathematics 1, Mathematics 2 and Physics. One question
                per screen, with instant feedback, worked solutions and an optional timed run.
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
