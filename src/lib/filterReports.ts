import type { CommitReport } from '../types/commit.ts';
import { categoryName, repositoryName } from './chartData.ts';
import { toLocalDay } from './format.ts';

/** '' or [] means "no filter". */
export interface Filters {
  query: string;
  status: string;
  day: string; // YYYY-MM-DD
  repository: string;
  categories: string[]; // more than one when the chart's "Other" bar is opened
}

export const NO_FILTERS: Filters = { query: '', status: '', day: '', repository: '', categories: [] };

export function filterReports(reports: CommitReport[], { query, status, day, repository, categories }: Filters): CommitReport[] {
  const q = query.trim().toLowerCase();
  return reports.filter(
    (r) =>
      (!q || [r.developer, r.repository, r.commitMessage].some((v) => v.toLowerCase().includes(q))) &&
      (!status || r.reviewStatus === status) &&
      (!day || toLocalDay(r.timestamp) === day) &&
      (!repository || repositoryName(r) === repository) &&
      (!categories.length || categories.includes(categoryName(r))),
  );
}
