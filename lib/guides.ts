import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

// Guides are MDX files in content/guides. Frontmatter: title, summary, order (optional).
const guidesDir = path.join(process.cwd(), "content", "guides");

export type GuideMeta = {
  slug: string;
  title: string;
  summary: string;
  order: number;
};

export type Guide = GuideMeta & { content: string };

function readGuide(file: string): Guide {
  const raw = fs.readFileSync(path.join(guidesDir, file), "utf8");
  const { data, content } = matter(raw);
  const slug = file.replace(/\.mdx$/, "");
  if (typeof data.title !== "string" || typeof data.summary !== "string") {
    throw new Error(`content/guides/${file} needs a title and summary in its frontmatter.`);
  }
  return {
    slug,
    title: data.title,
    summary: data.summary,
    order: typeof data.order === "number" ? data.order : 100,
    content,
  };
}

export function getAllGuides(): GuideMeta[] {
  if (!fs.existsSync(guidesDir)) return [];
  return fs
    .readdirSync(guidesDir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const { slug, title, summary, order } = readGuide(file);
      return { slug, title, summary, order };
    })
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

export function getGuide(slug: string): Guide | undefined {
  const file = `${slug}.mdx`;
  if (!/^[a-z0-9-]+$/.test(slug) || !fs.existsSync(path.join(guidesDir, file))) {
    return undefined;
  }
  return readGuide(file);
}
