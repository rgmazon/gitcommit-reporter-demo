import type { CommitReport } from '../types/commit.ts';
import { formatDate } from '../lib/format.ts';

const NARROW_HIDDEN = new Set(['Contributors', 'Latest Commit']);

export default function RepositoryActivity({ reports }: { reports: CommitReport[] }) {
  // reports are newest first, so the first one seen per repository is its latest commit.
  const repos = new Map<string, { commits: number; devs: Set<string>; forReview: number; latest: string }>();
  for (const r of reports) {
    const name = r.repository || 'Unknown';
    const repo = repos.get(name) ?? { commits: 0, devs: new Set(), forReview: 0, latest: r.timestamp };
    repo.commits++;
    if (r.developer) repo.devs.add(r.developer);
    if (r.reviewStatus === 'For Review') repo.forReview++;
    repos.set(name, repo);
  }
  const rows = [...repos].sort((a, b) => b[1].commits - a[1].commits);

  return (
    <section className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="border-b border-line bg-ivory">
            <tr>
              {['Repository', 'Commits', 'Contributors', 'For Review', 'Latest Commit'].map((c) => (
                <th key={c} scope="col" className={`whitespace-nowrap px-4 py-3 text-left text-xs font-medium text-ink-tertiary ${NARROW_HIDDEN.has(c) ? 'hidden sm:table-cell' : ''}`}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map(([name, r]) => (
              <tr key={name} className="transition-colors duration-200 ease-out hover:bg-ivory">
                <td className="px-4 py-3.5 font-medium text-ink">{name}</td>
                <td className="px-4 py-3.5 text-ink-secondary">{r.commits}</td>
                <td className="hidden px-4 py-3.5 text-ink-secondary sm:table-cell">{r.devs.size}</td>
                <td className="px-4 py-3.5 text-ink-secondary">{r.forReview}</td>
                <td className="hidden whitespace-nowrap px-4 py-3.5 text-ink-tertiary sm:table-cell">{formatDate(r.latest)}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-14 text-center text-ink-tertiary">No repository activity yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
