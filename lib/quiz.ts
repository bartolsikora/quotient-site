// Pure helpers for practice pages. No client state or storage.

const MS_PER_DAY = 86_400_000;

// Whole days since the Unix epoch, in UTC, so every visitor sees the same question on the same day.
export function dayIndex(now: Date = new Date()): number {
  return Math.floor(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) / MS_PER_DAY,
  );
}

export function questionOfTheDay<T>(items: readonly T[], now?: Date): T | undefined {
  if (items.length === 0) return undefined;
  return items[dayIndex(now) % items.length];
}

// The full ESAT paper is 27 questions in 40 minutes. A shorter bank gets pro-rata time.
export function paperMinutes(questionCount: number): number {
  return Math.min(40, Math.round((40 * questionCount) / 27));
}
