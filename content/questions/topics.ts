import type { EsatModule } from "./types";

// Each question belongs to one topic. A module has six topics, which are the six axes of its results hexagon.
// Topic names are short so they fit on the hexagon labels.
const GROUPS: [EsatModule, string, string[]][] = [
  ["Maths 1", "Units and rates", ["m1-001"]],
  ["Maths 1", "Ratio and percent", ["m1-002", "m1-008", "m1-010"]],
  ["Maths 1", "Indices, standard form", ["m1-003", "m1-006"]],
  ["Maths 1", "Surds and factors", ["m1-004", "m1-005"]],
  ["Maths 1", "Algebra", ["m1-009"]],
  ["Maths 1", "Bounds and accuracy", ["m1-007"]],
  ["Maths 2", "Algebra and graphs", ["m2-001", "m2-002", "m2-010"]],
  ["Maths 2", "Trigonometry", ["m2-003"]],
  ["Maths 2", "Calculus", ["m2-004", "m2-005"]],
  ["Maths 2", "Logs and exponentials", ["m2-006", "m2-007"]],
  ["Maths 2", "Sequences", ["m2-008"]],
  ["Maths 2", "Probability", ["m2-009"]],
  ["Physics", "Motion and momentum", ["phy-001", "phy-009"]],
  ["Physics", "Forces", ["phy-002"]],
  ["Physics", "Energy", ["phy-003", "phy-010"]],
  ["Physics", "Electricity", ["phy-004", "phy-005"]],
  ["Physics", "Waves", ["phy-007"]],
  ["Physics", "Density and pressure", ["phy-006", "phy-008"]],
];

export const TOPICS: Record<EsatModule, string[]> = {
  "Maths 1": [],
  "Maths 2": [],
  Physics: [],
};

const topicById = new Map<string, string>();
for (const [module, topic, ids] of GROUPS) {
  if (!TOPICS[module].includes(topic)) TOPICS[module].push(topic);
  for (const id of ids) topicById.set(id, topic);
}

export function topicOf(questionId: string): string {
  return topicById.get(questionId) ?? "Other";
}
