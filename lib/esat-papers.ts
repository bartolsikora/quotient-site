import { maths1 } from "@/content/questions/maths1";
import { maths2 } from "@/content/questions/maths2";
import { physics } from "@/content/questions/physics";
import type { Question } from "@/content/questions/types";

// One paper per module, plus the diagnostic. The diagnostic takes three questions from each
// module, chosen to touch different topics.
export type Paper = {
  slug: string;
  title: string;
  description: string;
  questions: Question[];
  isDiagnostic: boolean;
};

const DIAGNOSTIC_IDS = new Set([
  "m1-001",
  "m1-004",
  "m1-007",
  "m2-001",
  "m2-004",
  "m2-009",
  "phy-001",
  "phy-005",
  "phy-009",
]);

const all = [...maths1, ...maths2, ...physics];

export const PAPERS: Paper[] = [
  {
    slug: "diagnostic",
    title: "Diagnostic",
    description:
      "Nine questions, three from each module, to show where to focus first.",
    questions: all.filter((q) => DIAGNOSTIC_IDS.has(q.id)),
    isDiagnostic: true,
  },
  {
    slug: "maths-1",
    title: "Mathematics 1",
    description: "Paper 1: 27 questions in 40 minutes.",
    questions: maths1,
    isDiagnostic: false,
  },
  {
    slug: "maths-2",
    title: "Mathematics 2",
    description: "Paper 1: 27 questions in 40 minutes.",
    questions: maths2,
    isDiagnostic: false,
  },
  {
    slug: "physics",
    title: "Physics",
    description: "Paper 1: 27 questions in 40 minutes.",
    questions: physics,
    isDiagnostic: false,
  },
];

export function getPaper(slug: string): Paper | undefined {
  return PAPERS.find((p) => p.slug === slug);
}
