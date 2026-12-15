import { Inbox } from 'lucide-react';
import type { CommitReport } from '../types/commit.ts';
import { formatDate } from '../lib/format.ts';
import StatusBadge from './StatusBadge.tsx';
import { isManual } from '../lib/manualEntries.ts';

interface Props {
  reports: CommitReport[];
  onView: (report: CommitReport) => void;
  emptyMessage?: string;
}

const viewButton =
  'whitespace-nowrap rounded-lg border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors duration-200 ease-out hover:bg-ivory-medium';

const manualChip = (r: CommitReport) =>
  isManual(r) && <span className="ml-2 rounded bg-ivory-dark px-1.5 py-0.5 text-xs font-normal text-ink-tertiary">Manual</span>;

const COLUMNS = ['Date', 'Developer', 'Repository', 'Commit Message', 'AI-Generated Report', 'Review Status', 'Action'];

export default function CommitTable({ reports, onView, emptyMessage = 'No commit reports yet.' }: Props) {
  if (reports.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 px-6 py-14 text-center text-sm text-ink-tertiary">
        <Inbox className="size-8 text-ink-muted" strokeWidth={1.5} aria-hidden />
        {emptyMessage}
      </div>
    );
  }

  // Switch on the space this component actually has (container query), not the screen width,
  // so it adapts the same way whether the sidebar is open or not.
  return (
    <div className="@container">
      <ul className="divide-y divide-line @min-[920px]:hidden">
        {reports.map((r) => (
          <li key={r.id} className="space-y-2 px-5 py-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-medium text-ink">{r.developer || 'Unknown'}{manualChip(r)}</p>
                <p className="text-xs text-ink-muted">
                  {r.repository || '—'} · {formatDate(r.timestamp)}
                </p>
              </div>
              <StatusBadge status={r.reviewStatus} />
            </div>
            <p className="text-sm text-ink-secondary">{r.commitMessage || '—'}</p>
            <p className="line-clamp-2 text-sm text-ink-tertiary">
              {r.aiSummary || <span className="italic text-ink-muted">No report generated</span>}
            </p>
            <button type="button" onClick={() => onView(r)} className={viewButton}>
              View Details
            </button>
          </li>
        ))}
      </ul>

      <div className="hidden overflow-x-auto @min-[920px]:block">
      <table className="min-w-full text-sm">
        <thead className="border-b border-line bg-ivory">
          <tr>
            {COLUMNS.map((c) => (
              <th key={c} scope="col" className="whitespace-nowrap px-3 py-3 text-left text-xs font-medium text-ink-tertiary">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {reports.map((r) => (
            <tr key={r.id} className="align-top transition-colors duration-200 ease-out hover:bg-ivory">
              <td className="whitespace-nowrap px-3 py-3.5 text-ink-secondary">
                {r.timestamp ? (
                  <>
                    {new Date(r.timestamp).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                    <span className="block text-xs text-ink-muted">{new Date(r.timestamp).toLocaleTimeString(undefined, { timeStyle: 'short' })}</span>
                  </>
                ) : (
                  '—'
                )}
              </td>
              <td className="whitespace-nowrap px-3 py-3.5 font-medium text-ink">{r.developer || 'Unknown'}{manualChip(r)}</td>
              <td className="whitespace-nowrap px-3 py-3.5 text-ink-secondary">{r.repository || '—'}</td>
              <td className="min-w-44 px-3 py-3.5 text-ink-secondary">
                <p className="line-clamp-2">{r.commitMessage || '—'}</p>
              </td>
              <td className="min-w-52 px-3 py-3.5 text-ink-tertiary">
                <p className="line-clamp-2">{r.aiSummary || <span className="italic text-ink-muted">No report generated</span>}</p>
              </td>
              <td className="px-3 py-3.5">
                <StatusBadge status={r.reviewStatus} />
              </td>
              <td className="px-3 py-3">
                <button
                  type="button"
                  onClick={() => onView(r)}
                  className={viewButton}
                >
                  View Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}
