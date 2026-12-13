import type { CommitReport } from '../types/commit.ts';
import { commitsByCategory, commitsPerDay } from '../lib/chartData.ts';

// Appending a time makes the date parse as local, not UTC.
const shortDay = (day: string) => new Date(`${day}T00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
const commits = (n: number) => `${n} ${n === 1 ? 'commit' : 'commits'}`;

export default function OverviewCharts({ reports }: { reports: CommitReport[] }) {
  const days = commitsPerDay(reports);
  const categories = commitsByCategory(reports);
  const widest = Math.max(...categories.map((c) => c.count));
  const total = days.reduce((sum, d) => sum + d.count, 0);
  const peak = Math.max(...days.map((d) => d.count));
  const peakIndex = days.findIndex((d) => d.count === peak);

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <section className="card flex flex-col p-5 lg:col-span-2">
        <h2 className="font-serif text-xl text-ink">Commits per Day</h2>
        <p className="mt-1 text-xs text-ink-muted">Last 14 days · {commits(total)}</p>
        <ul className="mt-6 flex h-40 items-stretch gap-0.5 border-b border-line-strong">
          {days.map((d, i) => (
            <li key={d.label} tabIndex={0} aria-label={`${shortDay(d.label)}: ${commits(d.count)}`} className="group relative flex min-w-0 flex-1 flex-col justify-end rounded-t hover:bg-ivory-dark/50">
              <div className="relative mx-auto w-full max-w-6 rounded-t bg-clay" style={{ height: `${(d.count / (peak || 1)) * 85}%` }}>
                {total > 0 && i === peakIndex && <span className="absolute inset-x-0 -top-5 text-center text-xs text-ink-secondary">{peak}</span>}
              </div>
              <span aria-hidden className={`pointer-events-none absolute -top-5 z-10 hidden whitespace-nowrap rounded-md bg-ink px-2 py-1 text-xs text-ivory group-hover:block group-focus:block ${i < 3 ? 'left-0' : i > 10 ? 'right-0' : 'left-1/2 -translate-x-1/2'}`}>
                {shortDay(d.label)}: {commits(d.count)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex justify-between text-xs text-ink-muted" aria-hidden>
          <span>{shortDay(days[0].label)}</span>
          <span>{shortDay(days[days.length - 1].label)}</span>
        </div>
      </section>

      <section className="card p-5">
        <h2 className="font-serif text-xl text-ink">By Category</h2>
        <p className="mt-1 text-xs text-ink-muted">All commits</p>
        {categories.length === 0 ? (
          <p className="py-10 text-center text-sm text-ink-tertiary">No commits yet.</p>
        ) : (
          <ul className="mt-5 space-y-3">
            {categories.map((c) => (
              <li key={c.label} className="grid grid-cols-[7rem_1fr_2rem] items-center gap-3 text-sm">
                <span className="truncate text-ink-secondary" title={c.label}>{c.label}</span>
                <span aria-hidden>
                  <span className="block h-3 rounded-r bg-clay" style={{ width: `${(c.count / widest) * 100}%` }} />
                </span>
                <span className="text-right text-ink-tertiary">{c.count}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
