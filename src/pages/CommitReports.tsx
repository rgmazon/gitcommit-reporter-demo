import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { REVIEW_STATUSES, type CommitReport } from '../types/commit.ts';
import { categoryName, repositoryName } from '../lib/chartData.ts';
import { filterReports, type Filters } from '../lib/filterReports.ts';
import CommitTable from '../components/CommitTable.tsx';

interface Props {
  reports: CommitReport[]; // newest first
  initialFilters: Filters;
  onView: (report: CommitReport) => void;
  onAdd: () => void;
}

const inputClass =
  'rounded-lg border border-line-strong bg-surface px-3 py-2 text-sm text-ink transition-colors duration-200 ease-out hover:border-ink-muted';

const options = (values: string[]) => [...new Set(values)].sort();

export default function CommitReports({ reports, initialFilters, onView, onAdd }: Props) {
  const [filters, setFilters] = useState(initialFilters);
  const { query, status, day, repository, categories } = filters;
  const set = (change: Partial<Filters>) => setFilters((f) => ({ ...f, ...change }));
  const [sort, setSort] = useState<'newest' | 'oldest'>('newest');

  const visible = useMemo(() => {
    const filtered = filterReports(reports, filters);
    return sort === 'newest' ? filtered : [...filtered].reverse();
  }, [reports, filters, sort]);

  return (
    <section className="card overflow-hidden">
      <div className="flex flex-wrap gap-3 border-b border-line p-4">
        <label className="relative basis-full">
          <span className="sr-only">Search</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => set({ query: e.target.value })}
            placeholder="Search developer, repo or message"
            className={`${inputClass} w-full pl-9 placeholder:text-ink-muted`}
          />
        </label>
        <select value={status} onChange={(e) => set({ status: e.target.value })} className={inputClass} aria-label="Filter by review status">
          <option value="">All statuses</option>
          {REVIEW_STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select value={repository} onChange={(e) => set({ repository: e.target.value })} className={inputClass} aria-label="Filter by repository">
          <option value="">All repositories</option>
          {options(reports.map(repositoryName)).map((name) => <option key={name}>{name}</option>)}
        </select>
        <select
          value={categories.length > 1 ? 'grouped' : (categories[0] ?? '')}
          onChange={(e) => set({ categories: e.target.value ? [e.target.value] : [] })}
          className={inputClass}
          aria-label="Filter by category"
        >
          <option value="">All categories</option>
          {categories.length > 1 && <option value="grouped">Other ({categories.length} categories)</option>}
          {options(reports.map(categoryName)).map((name) => <option key={name}>{name}</option>)}
        </select>
        <input type="date" value={day} onChange={(e) => set({ day: e.target.value })} className={inputClass} aria-label="Filter by date" />
        <select value={sort} onChange={(e) => setSort(e.target.value as 'newest' | 'oldest')} className={inputClass} aria-label="Sort order">
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>
      <div className="flex items-center justify-between gap-3 px-5 py-3">
        <p className="text-xs text-ink-muted">
          Showing {visible.length} of {reports.length} reports
        </p>
        <button type="button" onClick={onAdd} className="rounded-lg border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors duration-200 ease-out hover:bg-ivory-medium">
          Add report manually
        </button>
      </div>
      <CommitTable reports={visible} onView={onView} emptyMessage={reports.length ? 'No reports match your filters.' : 'No commit reports yet.'} />
    </section>
  );
}
