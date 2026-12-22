import type { Metadata } from "next";
import { founder, vettedTutors, type Tutor } from "@/content/tutors";
import { TutoringForm } from "@/components/tutoring-form";
import { CalendlyEmbed } from "@/components/calendly-embed";

export const metadata: Metadata = {
  title: "Tutoring | quo/tient",
  description: "One-to-one tutoring with the founder or a vetted tutor.",
};

function TutorEntry({ tutor }: { tutor: Tutor }) {
  return (
    <div className="py-8">
      <h3 className="font-serif text-[24px] leading-[1.3] text-azure">
        {tutor.name}
        <span className="ml-3 font-sans text-[15px] text-slate-ink">{tutor.role}</span>
      </h3>
      <p className="mt-3 text-[17px] leading-[1.6] text-ink">{tutor.background}</p>
      <p className="mt-3 text-[15px] text-slate-ink">
        Areas: {tutor.areas.join(", ")}
      </p>
    </div>
  );
}

export default function TutoringPage() {
  return (
    <div className="py-16">
      <h1 className="font-serif text-[40px] leading-[1.1] text-azure">Tutoring</h1>
      <p className="mt-5 max-w-[40rem] text-[19px] leading-[1.6] text-slate-ink">
        One-to-one help with ESAT, interviews and applications, from the founder
        or a vetted tutor.
      </p>

      <section className="mt-12 border-t border-rule">
        <h2 className="mt-8 font-serif text-[28px] text-ink">The founder</h2>
        <div className="divide-y divide-rule">
          <TutorEntry tutor={founder} />
        </div>
      </section>

      <section className="mt-12 border-t border-rule">
        <h2 className="mt-8 font-serif text-[28px] text-ink">Vetted tutors</h2>
        {vettedTutors.length === 0 ? (
          <p className="py-8 text-slate-ink">
            Vetted tutors will be listed here as they join.
          </p>
        ) : (
          <div className="divide-y divide-rule">
            {vettedTutors.map((tutor) => (
              <TutorEntry key={tutor.name} tutor={tutor} />
            ))}
          </div>
        )}
      </section>

      <section id="inquire" className="mt-12 border-t border-rule">
        <h2 className="mt-8 font-serif text-[28px] text-ink">Send an inquiry</h2>
        <p className="mt-3 text-slate-ink">
          Tell us what you are aiming for. We reply by email to arrange times.
        </p>
        <div className="mt-8">
          <TutoringForm />
        </div>

        <div className="mt-16 border-t border-rule pt-8">
          <h3 className="font-serif text-[24px] text-ink">Need more info? Book a short call</h3>
          <p className="mt-3 text-slate-ink">
            Pick a time in the calendar below to talk before you send an inquiry.
          </p>
          <CalendlyEmbed />
        </div>
      </section>
    </div>
  );
}
