import Link from "next/link";
import { cn } from "@/lib/utils";

// "quo/tient" wordmark: Newsreader, lowercase, with a Lavender Grey slash.
export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="quo/tient home"
      className={cn(
        "font-serif text-[26px] leading-none tracking-tight text-ink",
        className,
      )}
    >
      quo<span className="text-lavender">/</span>tient
    </Link>
  );
}
