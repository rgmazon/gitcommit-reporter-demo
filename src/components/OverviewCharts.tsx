import type { CommitReport } from '../types/commit.ts';
import { commitsByCategory, commitsPerDay } from '../lib/chartData.ts';
import type { Filters } from '../lib/filterReports.ts';

// Appending a time makes the date parse as local, not UTC.
const shortDay = (day: string) => new Date(`${day}T00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
const commits = (n: number) => `${n} ${n === 1 ? 'commit' : 'commits'}`;
const heading = 'font-serif text-base text-ink';

interface Props {
  reports: CommitReport[];
  onOpenReports: (filters: Partial<Filters>) => void;
}

export default function OverviewCharts({ reports, onOpenReports }: Props) {
  const days = commitsPerDay(reports);
  const categories = commitsByCategory(reports);
  const total = days.reduce((sum, d) => sum + d.count, 0);
  const peak = Math.max(...days.map((d) => d.count));

  return (
    <section className="card grid divide-y divide-line sm:grid-cols-5 sm:divide-x sm:divide-y-0">
      <div className="flex flex-col p-4 sm:col-span-3">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <h2 className={heading}>Activity</h2>
          <p className="text-xs text-ink-muted">{commits(total)} · last 14 days</p>
        </div>
        <ul className="mt-auto flex gap-1 pt-4">
          {days.map((d, i) => (
            <li key={d.label} className="min-w-0 flex-1">
              <button type="button" onClick={() => onOpenReports({ day: d.label })} aria-label={`${shortDay(d.label)}: ${commits(d.count)}. Show reports`} className="group relative block w-full rounded-full">
              <div className="mx-auto flex h-16 w-full max-w-3 flex-col justify-end overflow-hidden rounded-full bg-ivory-dark transition-colors duration-200 ease-out group-hover:bg-line-strong">
                <div className="rounded-full bg-clay" style={{ height: `${(d.count / (peak || 1)) * 100}%` }} />
              </div>
              <span aria-hidden className={`mt-1 block text-center text-[0.65rem] tabular-nums ${i === days.length - 1 ? 'font-semibold text-ink' : 'text-ink-muted'}`}>
                {Number(d.label.slice(8))}
              </span>
              <span aria-hidden className={`pointer-events-none absolute -top-7 z-10 hidden whitespace-nowrap rounded-md bg-ink px-2 py-1 text-xs text-ivory group-hover:block group-focus-visible:block ${i < 3 ? 'left-0' : i > 10 ? 'right-0' : 'left-1/2 -translate-x-1/2'}`}>
                {shortDay(d.label)}: {commits(d.count)}
              </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="p-4 sm:col-span-2">
        <h2 className={heading}>By Category</h2>
        {categories.length === 0 ? (
          <p className="py-6 text-center text-sm text-ink-tertiary">No commits yet.</p>
        ) : (
          <ul className="mt-2 space-y-1">
            {categories.map((c) => {
              const share = (c.count / reports.length) * 100;
              return (
                <li key={c.label}>
                <button type="button" onClick={() => onOpenReports({ categories: c.categories })} className="grid w-full grid-cols-[5.75rem_1fr_3.5rem] items-center gap-2 rounded text-left text-xs transition-colors duration-200 ease-out hover:bg-ivory-dark/60 lg:grid-cols-[6.5rem_1fr_3.5rem]">
                  <span className="truncate text-ink-secondary" title={c.label}>{c.label}</span>
                  <span className="h-1.5 overflow-hidden rounded-full bg-ivory-dark" aria-hidden>
                    <span className="block h-full rounded-full bg-clay" style={{ width: `${share}%` }} />
                  </span>
                  <span className="whitespace-nowrap text-right tabular-nums text-ink-muted">{c.count} · {Math.round(share)}%</span>
                </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
