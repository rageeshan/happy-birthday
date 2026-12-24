export interface RelationshipDuration {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * Parses a configured ISO date string safely and returns elapsed time.
 * Returns null if the string is empty, invalid, or in the future.
 */
export function getRelationshipDuration(
  isoDateString: string,
  now: Date = new Date()
): RelationshipDuration | null {
  const trimmed = isoDateString.trim();
  if (!trimmed) return null;

  const start = new Date(trimmed);
  if (Number.isNaN(start.getTime())) return null;

  const diffMs = now.getTime() - start.getTime();
  if (diffMs < 0) return null;

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

export function padTwo(value: number): string {
  return String(value).padStart(2, "0");
}
