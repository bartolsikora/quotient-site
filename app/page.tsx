import { Suspense } from "react";
import { ButtonLink } from "@/components/ui/button";
import { EsatCountdown, ESAT_DATE_LABEL } from "@/components/countdown";
import { IntroVideoPlaceholder } from "@/components/intro-video-placeholder";
import { EsatQuestionOfTheDay } from "@/components/quiz/esat-question-of-the-day";
import Link from "next/link";

const steps = [
  {
    title: "Application guides",
    href: "/guides",
    body: "What each university asks for, what to submit, and when.",
  },
  {
    title: "ESAT prep",
    href: "/esat",
    body: "Timed practice in Mathematics 1, Mathematics 2 and Physics, at the standard 27 questions in 40 minutes.",
  },
  {
    title: "Interview practice",
    href: "/interview",
    body: "Engineering interview questions with a framework for working through them aloud.",
  },
  {
    title: "Tutoring",
    href: "/tutoring",
    body: "One-to-one help with the founder or a vetted tutor.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <section className="pt-16 pb-14 sm:pt-24 sm:pb-20">
        <h1 className="font-serif text-[42px] leading-[1.08] tracking-[-0.01em] text-azure sm:text-[58px]">
          Engineering admissions, prepared in order.
        </h1>
        <p className="mt-6 max-w-[40rem] text-[19px] leading-[1.6] text-slate-ink">
          Guides, timed ESAT practice and interview questions, followed by
          tutoring when you want it. Each explanation shows the reasoning, not
          only the answer.
        </p>
        <div className="mt-10">
          <ButtonLink href="/guides">Read the application guides</ButtonLink>
        </div>
      </section>

      <section aria-labelledby="countdown-heading" className="border-t border-rule py-14">
        <h2 id="countdown-heading" className="font-serif text-[28px] leading-[1.2] text-ink">
          Time until the ESAT
        </h2>
        <p className="mt-2 text-[17px] text-slate-ink">{ESAT_DATE_LABEL}</p>
        <div className="mt-8">
          <EsatCountdown />
        </div>
      </section>

      <section aria-label="Intro video" className="border-t border-rule py-14">
        <IntroVideoPlaceholder />
      </section>

      <section aria-labelledby="qotd-heading" className="border-t border-rule py-14">
        <h2 id="qotd-heading" className="font-serif text-[28px] leading-[1.2] text-ink">
          Question of the day
        </h2>
        <Suspense fallback={null}>
          <EsatQuestionOfTheDay />
        </Suspense>
      </section>

      <section className="border-t border-rule py-14">
        <h2 className="font-serif text-[34px] leading-[1.15] text-ink">
          The admissions journey
        </h2>
        <ol className="mt-8 divide-y divide-rule border-y border-rule">
          {steps.map((step) => (
            <li key={step.href} className="py-6">
              <Link href={step.href} className="group block">
                <h3 className="font-serif text-[22px] leading-[1.3] text-azure group-hover:underline">
                  {step.title}
                </h3>
                <p className="mt-2 text-[17px] leading-[1.6] text-slate-ink">
                  {step.body}
                </p>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
