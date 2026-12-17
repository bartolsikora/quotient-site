import Link from "next/link";
import { Wordmark } from "@/components/wordmark";

// Navigation follows the admissions journey: guides, then ESAT, interviews and tutoring.
const journey = [
  { href: "/guides", label: "Application guides" },
  { href: "/esat", label: "ESAT prep" },
  { href: "/interview", label: "Interview practice" },
  { href: "/tutoring", label: "Tutoring" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-rule">
      <div className="mx-auto flex max-w-[880px] flex-col gap-4 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
        <Wordmark />
        <nav aria-label="Admissions journey">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-slate-ink">
            {journey.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
