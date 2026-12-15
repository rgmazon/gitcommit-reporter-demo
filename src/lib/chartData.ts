import type { CommitReport } from '../types/commit.ts';
import { toLocalDay } from './format.ts';

export interface Bar {
  label: string;
  count: number;
}

export interface CategoryBar extends Bar {
  categories: string[]; // the categories counted in this bar
}

// The names every view shows for blank cells.
export const categoryName = (r: CommitReport): string => r.category || 'Uncategorized';
export const repositoryName = (r: CommitReport): string => r.repository || 'Unknown';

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
export function commitsByCategory(reports: CommitReport[], max = 6): CategoryBar[] {
  const counts = new Map<string, number>();
  for (const r of reports) {
    const name = categoryName(r);
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  const bars = [...counts].map(([label, count]) => ({ label, count, categories: [label] })).sort((a, b) => b.count - a.count);
  if (bars.length <= max) return bars;
  const top = bars.filter((b) => b.label !== 'Other').slice(0, max - 1);
  const rest = reports.length - top.reduce((sum, b) => sum + b.count, 0);
  const folded = bars.filter((b) => !top.includes(b)).map((b) => b.label);
  return [...top, { label: 'Other', count: rest, categories: folded }];
}
