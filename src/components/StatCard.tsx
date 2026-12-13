import type { LucideIcon } from 'lucide-react';

interface Props {
  label: string;
  value: number;
  icon: LucideIcon;
  tone: string; // background class for the icon tile, e.g. 'bg-oat'
}

export default function StatCard({ label, value, icon: Icon, tone }: Props) {
  return (
    <div className="card flex flex-col items-start gap-3 p-4 sm:flex-row sm:items-center">
      <span className={`rounded-xl p-3 text-ink ${tone}`}>
        <Icon className="size-5" strokeWidth={1.75} aria-hidden />
      </span>
      <div className="min-w-0">
        <p className="text-xs text-ink-tertiary">{label}</p>
        <p className="font-serif text-3xl leading-tight tracking-tight text-ink">{value.toLocaleString()}</p>
      </div>
    </div>
  );
}
