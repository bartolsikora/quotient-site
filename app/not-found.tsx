import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16">
      <h1 className="font-serif text-[40px] leading-[1.1] text-azure">Coming soon</h1>
      <p className="mt-5 text-[19px] leading-[1.6] text-slate-ink">
        This page is not ready yet.
      </p>
      <p className="mt-8">
        <Link href="/" className="text-azure underline">
          Back to the home page
        </Link>
      </p>
    </div>
  );
}
