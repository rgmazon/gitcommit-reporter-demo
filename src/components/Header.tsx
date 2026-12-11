import { RefreshCw } from 'lucide-react';

interface Props {
  title: string;
  description: string;
  lastUpdated: Date | null;
  loading: boolean;
  onRefresh: () => void;
}

export default function Header({ title, description, lastUpdated, loading, onRefresh }: Props) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-serif text-4xl tracking-[-0.012em] text-ink">{title}</h1>
        <p className="mt-2 text-ink-tertiary">{description}</p>
      </div>
      <div className="flex items-center gap-4">
        <span className="whitespace-nowrap text-xs text-ink-muted">
          Last updated {lastUpdated ? lastUpdated.toLocaleTimeString() : '—'}
        </span>
        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2 text-sm font-medium text-ivory transition-colors duration-200 ease-out hover:bg-ink-secondary disabled:opacity-60"
        >
          <RefreshCw className={`size-4 ${loading ? 'animate-spin' : ''}`} aria-hidden />
          {loading ? 'Refreshing…' : 'Refresh'}
        </button>
      </div>
    </header>
  );
}
