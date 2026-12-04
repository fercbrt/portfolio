/** Anything with a start date and an optional end date (missing or null = ongoing). */
export interface Dated {
  startDate: string;
  endDate?: string | null;
}

/**
 * Comparator for Array.sort: ongoing items first, then the most recent start date first.
 * ISO dates (2025-09-01) sort correctly as plain strings.
 */
export function ongoingFirstThenRecent(a: Dated, b: Dated): number {
  return Number(!b.endDate) - Number(!a.endDate) || b.startDate.localeCompare(a.startDate);
}
