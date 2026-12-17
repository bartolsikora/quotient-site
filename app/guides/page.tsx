import type { Metadata } from "next";
import { getAllGuides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Application guides | quo/tient",
  description: "Guides to engineering applications: what to submit and when.",
};

export default function GuidesPage() {
  const guides = getAllGuides();

  return (
    <div className="py-16">
      <h1 className="font-serif text-[40px] leading-[1.1] text-azure">
        Application guides
      </h1>
      <p className="mt-5 max-w-[40rem] text-[19px] leading-[1.6] text-slate-ink">
        What engineering courses ask for, what to submit, and when.
      </p>

      {guides.length === 0 ? (
        <p className="mt-12 border-t border-rule pt-8 text-slate-ink">
          The first guides are being written. Check back soon.
        </p>
      ) : (
        <ol className="mt-12 divide-y divide-rule border-y border-rule">
          {guides.map((guide) => (
            <li key={guide.slug} className="py-6">
              <a href={`/guides/${guide.slug}`} className="group block">
                <h2 className="font-serif text-[24px] leading-[1.3] text-azure group-hover:underline">
                  {guide.title}
                </h2>
                <p className="mt-2 text-[17px] leading-[1.6] text-slate-ink">
                  {guide.summary}
                </p>
              </a>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
