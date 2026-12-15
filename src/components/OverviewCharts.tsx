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
  const busiest = [...days].reverse().find((d) => d.count === peak)!; // latest day wins a tie

  return (
    <div className="grid gap-3 sm:grid-cols-5">
      <section className="card flex flex-col p-5 sm:col-span-3">
        <h2 className={heading}>Activity</h2>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
          <span className="font-serif text-3xl leading-tight tracking-tight text-ink">{commits(total)}</span>
          <span className="text-xs text-ink-muted">last 14 days</span>
        </p>

        <ul className="mt-auto flex gap-1 pt-6">
          {days.map((d, i) => (
            <li key={d.label} className="min-w-0 flex-1">
              <button type="button" onClick={() => onOpenReports({ day: d.label })} aria-label={`${shortDay(d.label)}: ${commits(d.count)}. Show reports`} className="group relative block w-full rounded-md transition-colors duration-200 ease-out hover:bg-ivory-dark/60">
                <span aria-hidden className="flex h-36 flex-col items-center justify-end border-b border-line-strong">
                  {d.count > 0 && (
                    <>
                      <span className="mb-1 text-xs font-medium tabular-nums text-ink-secondary">{d.count}</span>
                      <span className="w-full max-w-6 rounded-t bg-clay" style={{ height: `${(d.count / peak) * 7}rem` }} />
                    </>
                  )}
                </span>
                <span aria-hidden className={`block py-1 text-center text-[0.65rem] tabular-nums ${i === days.length - 1 ? 'font-semibold text-ink' : 'text-ink-muted'}`}>
                  {Number(d.label.slice(8))}
                </span>
                <span aria-hidden className={`pointer-events-none absolute -top-7 z-10 hidden whitespace-nowrap rounded-md bg-ink px-2 py-1 text-xs text-ivory group-hover:block group-focus-visible:block ${i < 3 ? 'left-0' : i > 10 ? 'right-0' : 'left-1/2 -translate-x-1/2'}`}>
                  {shortDay(d.label)}: {commits(d.count)}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-ink-muted">
          {peak ? `Busiest: ${shortDay(busiest.label)} · ${commits(peak)}` : 'No commits in this period.'}
        </p>
      </section>

      <section className="card p-5 sm:col-span-2">
        <h2 className={heading}>By Category</h2>
        {categories.length === 0 ? (
          <p className="py-6 text-center text-sm text-ink-tertiary">No commits yet.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {categories.map((c) => {
              const share = (c.count / reports.length) * 100;
              return (
                <li key={c.label}>
                  <button type="button" onClick={() => onOpenReports({ categories: c.categories })} className="block w-full rounded-md py-1 text-left transition-colors duration-200 ease-out hover:bg-ivory-dark/60">
                    <span className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="truncate text-ink-secondary" title={c.label}>{c.label}</span>
                      <span className="whitespace-nowrap text-xs tabular-nums text-ink-muted">
                        <span className="text-sm font-medium text-ink">{c.count}</span> · {Math.round(share)}%
                      </span>
                    </span>
                    <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-ivory-dark" aria-hidden>
                      <span className="block h-full rounded-full bg-clay" style={{ width: `${share}%` }} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
