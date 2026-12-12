import type { ReviewStatus } from '../types/commit.ts';

const styles: Record<ReviewStatus, string> = {
  'For Review': 'bg-clay/15 text-on-clay',
  Reviewed: 'bg-cactus/60 text-on-olive',
  Pending: 'bg-ivory-dark text-ink-tertiary',
  Failed: 'bg-coral/70 text-on-coral',
};

export default function StatusBadge({ status }: { status: ReviewStatus }) {
  return (
    <span className={`inline-flex items-center whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-medium ${styles[status]}`}>
      {status}
    </span>
  );
}
