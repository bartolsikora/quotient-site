import type { EsatModule } from "./types";

// Each question belongs to one topic. A module has six topics, which are the six axes of its results hexagon.
// Topic names are short so they fit on the hexagon labels.
const GROUPS: [EsatModule, string, string[]][] = [
  ["Maths 1", "Units and rates", ["m1-001", "m1-011", "m1-012", "m1-013"]],
  ["Maths 1", "Ratio and percent", ["m1-002", "m1-008", "m1-010", "m1-014", "m1-015"]],
  ["Maths 1", "Indices, standard form", ["m1-003", "m1-006", "m1-016", "m1-017", "m1-018"]],
  ["Maths 1", "Surds and factors", ["m1-004", "m1-005", "m1-019", "m1-020", "m1-021"]],
  ["Maths 1", "Algebra", ["m1-009", "m1-022", "m1-023", "m1-024", "m1-025"]],
  ["Maths 1", "Bounds and accuracy", ["m1-007", "m1-026", "m1-027"]],
  ["Maths 2", "Algebra and graphs", ["m2-001", "m2-002", "m2-010", "m2-011", "m2-012", "m2-013"]],
  ["Maths 2", "Trigonometry", ["m2-003", "m2-014", "m2-015", "m2-016"]],
  ["Maths 2", "Calculus", ["m2-004", "m2-005", "m2-017", "m2-018", "m2-019", "m2-020"]],
  ["Maths 2", "Logs and exponentials", ["m2-006", "m2-007", "m2-021", "m2-022"]],
  ["Maths 2", "Sequences", ["m2-008", "m2-023", "m2-024", "m2-025"]],
  ["Maths 2", "Probability", ["m2-009", "m2-026", "m2-027"]],
  ["Physics", "Motion and momentum", ["phy-001", "phy-009", "phy-011", "phy-012", "phy-013"]],
  ["Physics", "Forces", ["phy-002", "phy-014", "phy-015", "phy-016", "phy-017"]],
  ["Physics", "Energy", ["phy-003", "phy-010", "phy-018", "phy-019", "phy-020"]],
  ["Physics", "Electricity", ["phy-004", "phy-005", "phy-021", "phy-022", "phy-023"]],
  ["Physics", "Waves", ["phy-007", "phy-024", "phy-025", "phy-026"]],
  ["Physics", "Density and pressure", ["phy-006", "phy-008", "phy-027"]],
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
