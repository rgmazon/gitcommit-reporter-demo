import { useEffect, type ReactNode } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { CommitReport } from '../types/commit.ts';
import { formatDate } from '../lib/format.ts';
import StatusBadge from './StatusBadge.tsx';

interface Props {
  report: CommitReport;
  onClose: () => void;
}

function Field({ label, children, wide }: { label: string; children: ReactNode; wide?: boolean }) {
  return (
    <div className={wide ? 'sm:col-span-2' : undefined}>
      <dt className="text-xs font-medium text-ink-muted">{label}</dt>
      <dd className="mt-1 whitespace-pre-line text-sm leading-relaxed text-ink">{children || '—'}</dd>
    </div>
  );
}

const chip = 'rounded bg-ivory-dark px-1.5 py-0.5 font-mono text-xs';

export default function CommitDetailsModal({ report: r, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex animate-fade-in items-end justify-center bg-black/40 sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="details-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-line bg-ivory shadow-[0_11px_54px_#0000001a] motion-safe:animate-rise sm:rounded-2xl"
      >
        <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-line bg-ivory px-6 py-5">
          <div>
            <h2 id="details-title" className="font-serif text-2xl text-ink">Commit Report Details</h2>
            <p className="mt-1 text-sm text-ink-tertiary">{formatDate(r.timestamp)}</p>
          </div>
          <button type="button" onClick={onClose} autoFocus className="rounded-md p-1 text-ink-tertiary transition-colors duration-200 ease-out hover:bg-ivory-dark hover:text-ink" aria-label="Close details">
            <X className="size-5" />
          </button>
        </div>

        <dl className="grid gap-5 px-6 py-6 sm:grid-cols-2">
          <Field label="Developer">{r.developer}</Field>
          <Field label="Repository">{r.repository}</Field>
          <Field label="Branch">{r.branch && <code className={chip}>{r.branch}</code>}</Field>
          <Field label="Commit Hash">{r.commitHash && <code className={chip}>{r.commitHash}</code>}</Field>
          <Field label="Commit Message" wide>{r.commitMessage}</Field>
          <Field label="Commit URL" wide>
            {r.commitUrl && (
              <a
                href={r.commitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 break-all text-clay-interactive underline decoration-clay/40 underline-offset-4 transition-colors duration-200 ease-out hover:decoration-clay-interactive"
              >
                {r.commitUrl}
                <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
              </a>
            )}
          </Field>
          <Field label="AI-Generated Report" wide>{r.aiSummary}</Field>
          <Field label="Category">{r.category}</Field>
          <Field label="Review Status"><StatusBadge status={r.reviewStatus} /></Field>
          <Field label="Review Suggestions" wide>{r.reviewSuggestions}</Field>
          {r.processingStatus && <Field label="Processing Status" wide>{r.processingStatus}</Field>}
        </dl>
      </div>
    </div>
  );
}
