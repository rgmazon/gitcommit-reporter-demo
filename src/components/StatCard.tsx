import type { LucideIcon } from 'lucide-react';

interface Props {
  label: string;
  value: number;
  icon: LucideIcon;
  tone: string; // background class for the icon tile, e.g. 'bg-oat'
  onClick?: () => void; // makes the card a button
}

export default function StatCard({ label, value, icon: Icon, tone, onClick }: Props) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      type={onClick && 'button'}
      onClick={onClick}
      className={`card flex flex-col items-start gap-3 p-4 text-left sm:flex-row sm:items-center ${onClick ? 'transition-colors duration-200 ease-out hover:border-ink-muted' : ''}`}
    >
      <span className={`rounded-xl p-3 text-ink ${tone}`}>
        <Icon className="size-5" strokeWidth={1.75} aria-hidden />
      </span>
      <span className="min-w-0">
        <span className="block text-xs text-ink-tertiary">{label}</span>
        <span className="block font-serif text-3xl leading-tight tracking-tight text-ink">{value.toLocaleString()}</span>
      </span>
    </Tag>
  );
}
