import type { CommitReport } from '../types/commit.ts';
import { toLocalDay } from './format.ts';

export interface Bar {
  label: string;
  count: number;
}

/** Commits per local calendar day for the `days` days ending at `today`, oldest first. Labels are YYYY-MM-DD. */
export function commitsPerDay(reports: CommitReport[], today = new Date(), days = 14): Bar[] {
  const counts = new Map<string, number>();
  for (let i = days - 1; i >= 0; i--) {
    // Built from date parts, so a daylight saving change cannot skip or repeat a day.
    const day = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
    counts.set(toLocalDay(day.toISOString()), 0);
  }
  for (const r of reports) {
    const day = toLocalDay(r.timestamp);
    const count = counts.get(day);
    if (count !== undefined) counts.set(day, count + 1);
  }
  return [...counts].map(([label, count]) => ({ label, count }));
}

/** Commits per category, largest first. Past `max` rows, the smallest are folded into "Other". */
export function commitsByCategory(reports: CommitReport[], max = 6): Bar[] {
  const counts = new Map<string, number>();
  for (const r of reports) {
    const name = r.category || 'Uncategorized';
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  const bars = [...counts].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count);
  if (bars.length <= max) return bars;
  const top = bars.filter((b) => b.label !== 'Other').slice(0, max - 1);
  const rest = reports.length - top.reduce((sum, b) => sum + b.count, 0);
  return [...top, { label: 'Other', count: rest }];
}
