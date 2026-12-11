import type { LucideIcon } from 'lucide-react';

interface Props {
  label: string;
  value: number;
  icon: LucideIcon;
  tone: string; // background class for the icon tile, e.g. 'bg-oat'
}

export default function StatCard({ label, value, icon: Icon, tone }: Props) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-ink-tertiary">{label}</p>
        <span className={`rounded-lg p-2 text-ink ${tone}`}>
          <Icon className="size-4" strokeWidth={1.75} aria-hidden />
        </span>
      </div>
      <p className="mt-4 font-serif text-4xl tracking-tight text-ink">{value.toLocaleString()}</p>
    </div>
  );
}
