import { Wordmark } from "@/components/wordmark";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-rule">
      <div className="mx-auto flex max-w-[880px] flex-col gap-3 px-6 py-8 text-[15px] text-slate-ink sm:flex-row sm:items-center sm:justify-between">
        <Wordmark className="text-[20px]" />
        <p>Practice material for engineering admissions.</p>
      </div>
    </footer>
  );
}
