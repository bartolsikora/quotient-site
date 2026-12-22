// Pure scoring helpers. Nothing here is stored. Unanswered questions score zero, as in the real test.

export type Scorable = {
  id: string;
  module: string;
  topic: string;
  correctOption: number;
};

export type Attempt = Record<string, number>;

export type Tally = { label: string; correct: number; total: number; ratio: number };

function tally(items: Scorable[], chosen: Attempt, key: (q: Scorable) => string): Tally[] {
  const groups = new Map<string, Tally>();
  for (const q of items) {
    const label = key(q);
    const t = groups.get(label) ?? { label, correct: 0, total: 0, ratio: 0 };
    t.total += 1;
    if (chosen[q.id] === q.correctOption) t.correct += 1;
    groups.set(label, t);
  }
  return [...groups.values()].map((t) => ({
    ...t,
    ratio: t.total === 0 ? 0 : t.correct / t.total,
  }));
}

export function scoreByTopic(items: Scorable[], chosen: Attempt): Tally[] {
  return tally(items, chosen, (q) => q.topic);
}

export function scoreByModule(items: Scorable[], chosen: Attempt): Tally[] {
  return tally(items, chosen, (q) => q.module);
}

export function totalCorrect(items: Scorable[], chosen: Attempt): number {
  return items.filter((q) => chosen[q.id] === q.correctOption).length;
}
