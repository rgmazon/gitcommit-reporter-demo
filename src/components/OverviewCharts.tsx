import type { CommitReport } from '../types/commit.ts';
import { commitsByCategory, commitsPerDay } from '../lib/chartData.ts';

// Appending a time makes the date parse as local, not UTC.
const shortDay = (day: string) => new Date(`${day}T00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
const commits = (n: number) => `${n} ${n === 1 ? 'commit' : 'commits'}`;
const heading = 'font-serif text-xl text-ink';

export default function OverviewCharts({ reports }: { reports: CommitReport[] }) {
  const days = commitsPerDay(reports);
  const categories = commitsByCategory(reports);
  const total = days.reduce((sum, d) => sum + d.count, 0);
  const busiest = days.reduce((best, d) => (d.count > best.count ? d : best));

  return (
    <section className="card grid divide-y divide-line lg:grid-cols-5 lg:divide-x lg:divide-y-0">
      <div className="p-6 lg:col-span-3">
        <h2 className={heading}>Activity</h2>
        <p className="mt-4 flex items-baseline gap-2">
          <span className="font-serif text-5xl tracking-tight text-ink">{total.toLocaleString()}</span>
          <span className="text-sm text-ink-tertiary">{total === 1 ? 'commit' : 'commits'} in the last 14 days</span>
        </p>
        <p className="mt-1 text-xs text-ink-muted">
          {total > 0 ? `Busiest day: ${shortDay(busiest.label)}, ${commits(busiest.count)}` : 'No commits in this period.'}
        </p>
        <ul className="mt-10 flex gap-1 sm:gap-2">
          {days.map((d, i) => (
            <li key={d.label} tabIndex={0} aria-label={`${shortDay(d.label)}: ${commits(d.count)}`} className="group relative min-w-0 flex-1 rounded-full">
              <div className="mx-auto flex h-32 w-full max-w-4 flex-col justify-end overflow-hidden rounded-full bg-ivory-dark transition-colors duration-200 ease-out group-hover:bg-line-strong">
                <div className="rounded-full bg-clay" style={{ height: `${(d.count / (busiest.count || 1)) * 100}%` }} />
              </div>
              <span aria-hidden className={`mt-2 block text-center text-[0.65rem] tabular-nums ${i === days.length - 1 ? 'font-semibold text-ink' : 'text-ink-muted'}`}>
                {Number(d.label.slice(8))}
              </span>
              <span aria-hidden className={`pointer-events-none absolute -top-8 z-10 hidden whitespace-nowrap rounded-md bg-ink px-2 py-1 text-xs text-ivory group-hover:block group-focus:block ${i < 3 ? 'left-0' : i > 10 ? 'right-0' : 'left-1/2 -translate-x-1/2'}`}>
                {shortDay(d.label)}: {commits(d.count)}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="p-6 lg:col-span-2">
        <h2 className={heading}>By Category</h2>
        {categories.length === 0 ? (
          <p className="py-10 text-center text-sm text-ink-tertiary">No commits yet.</p>
        ) : (
          <ul className="mt-5 space-y-4">
            {categories.map((c) => {
              const share = (c.count / reports.length) * 100;
              return (
                <li key={c.label} className="text-sm">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="truncate text-ink-secondary" title={c.label}>{c.label}</span>
                    <span className="whitespace-nowrap text-xs tabular-nums text-ink-muted">{c.count} · {Math.round(share)}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-ivory-dark" aria-hidden>
                    <div className="h-full rounded-full bg-clay" style={{ width: `${share}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
