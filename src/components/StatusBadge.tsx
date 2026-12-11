import type { ReviewStatus } from '../types/commit.ts';

const styles: Record<ReviewStatus, string> = {
  'For Review': 'bg-clay/15 text-[#a14a2c]',
  Reviewed: 'bg-cactus/60 text-[#3f5233]',
  Pending: 'bg-ivory-dark text-ink-tertiary',
  Failed: 'bg-coral/70 text-[#9e3a31]',
};

export default function StatusBadge({ status }: { status: ReviewStatus }) {
  return (
    <span className={`inline-flex items-center whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-medium ${styles[status]}`}>
      {status}
    </span>
  );
}
