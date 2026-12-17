import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getGuide } from "@/lib/guides";
import { Math } from "@/components/math";

// Guide pages render on demand until guides exist; the list of slugs is read at request time.
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return { title: `${guide.title} | quo/tient`, description: guide.summary };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  return (
    <article className="py-16">
      <Link href="/guides" className="text-[15px] text-slate-ink hover:text-ink">
        ← All guides
      </Link>
      <h1 className="mt-6 font-serif text-[40px] leading-[1.1] text-azure">
        {guide.title}
      </h1>
      <p className="mt-5 text-[19px] leading-[1.6] text-slate-ink">
        {guide.summary}
      </p>
      <div className="mt-10 space-y-5 text-[17px] leading-[1.7] text-ink [&_h2]:mt-12 [&_h2]:font-serif [&_h2]:text-[28px] [&_h2]:leading-[1.2] [&_h2]:text-azure [&_h3]:mt-8 [&_h3]:font-serif [&_h3]:text-[22px] [&_a]:text-azure [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6">
        <MDXRemote source={guide.content} components={{ Math }} />
      </div>
    </article>
  );
}
