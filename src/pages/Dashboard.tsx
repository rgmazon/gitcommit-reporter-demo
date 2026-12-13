import { ArrowRight, ClipboardCheck, FileText, GitCommitHorizontal, Users } from 'lucide-react';
import type { CommitReport } from '../types/commit.ts';
import StatCard from '../components/StatCard.tsx';
import OverviewCharts from '../components/OverviewCharts.tsx';
import CommitTable from '../components/CommitTable.tsx';

interface Props {
  reports: CommitReport[]; // newest first
  onView: (report: CommitReport) => void;
  onViewAll: () => void;
}

export default function Dashboard({ reports, onView, onViewAll }: Props) {
  const stats = [
    { label: 'Total Commits', value: reports.length, icon: GitCommitHorizontal, tone: 'bg-oat' },
    { label: 'Total Reports Generated', value: reports.filter((r) => r.aiSummary).length, icon: FileText, tone: 'bg-cactus' },
    { label: 'Reports For Review', value: reports.filter((r) => r.reviewStatus === 'For Review').length, icon: ClipboardCheck, tone: 'bg-coral' },
    { label: 'Unique Contributors', value: new Set(reports.map((r) => r.developer).filter(Boolean)).size, icon: Users, tone: 'bg-heather' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => <StatCard key={s.label} {...s} />)}
      </div>

      <OverviewCharts reports={reports} />

      <section className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-serif text-xl text-ink">Recent Commit Reports</h2>
          <button type="button" onClick={onViewAll} className="inline-flex items-center gap-1 text-sm text-ink-tertiary transition-colors duration-200 ease-out hover:text-ink">
            View all <ArrowRight className="size-4" aria-hidden />
          </button>
        </div>
        <CommitTable reports={reports.slice(0, 5)} onView={onView} />
      </section>
    </div>
  );
}
