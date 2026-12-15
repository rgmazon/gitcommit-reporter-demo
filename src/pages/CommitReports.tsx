import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { REVIEW_STATUSES, type CommitReport } from '../types/commit.ts';
import { toLocalDay } from '../lib/format.ts';
import CommitTable from '../components/CommitTable.tsx';

interface Props {
  reports: CommitReport[]; // newest first
  onView: (report: CommitReport) => void;
  onAdd: () => void;
}

const inputClass =
  'rounded-lg border border-line-strong bg-surface px-3 py-2 text-sm text-ink transition-colors duration-200 ease-out hover:border-ink-muted';

export default function CommitReports({ reports, onView, onAdd }: Props) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');
  const [day, setDay] = useState('');
  const [sort, setSort] = useState<'newest' | 'oldest'>('newest');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = reports.filter(
      (r) =>
        (!q || [r.developer, r.repository, r.commitMessage].some((v) => v.toLowerCase().includes(q))) &&
        (!status || r.reviewStatus === status) &&
        (!day || toLocalDay(r.timestamp) === day),
    );
    return sort === 'newest' ? filtered : [...filtered].reverse();
  }, [reports, query, status, day, sort]);

  return (
    <section className="card overflow-hidden">
      <div className="grid gap-3 border-b border-line p-4 md:grid-cols-[1fr_auto_auto_auto]">
        <label className="relative">
          <span className="sr-only">Search</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search developer, repo or message"
            className={`${inputClass} w-full pl-9 placeholder:text-ink-muted`}
          />
        </label>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={inputClass} aria-label="Filter by review status">
          <option value="">All statuses</option>
          {REVIEW_STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <input type="date" value={day} onChange={(e) => setDay(e.target.value)} className={inputClass} aria-label="Filter by date" />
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
