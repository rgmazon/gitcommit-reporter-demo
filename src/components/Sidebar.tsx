import { FileText, FolderGit2, GitCommitHorizontal, LayoutDashboard, Settings, X, type LucideIcon } from 'lucide-react';
import ThemeToggle from './ThemeToggle.tsx';

export type Page = 'overview' | 'reports' | 'repositories' | 'settings';

const NAV: { id: Page; label: string; icon: LucideIcon }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'reports', label: 'Commit Reports', icon: FileText },
  { id: 'repositories', label: 'Repository Activity', icon: FolderGit2 },
  { id: 'settings', label: 'Settings', icon: Settings },
];
interface Props {
  page: Page;
  open: boolean;
  onNavigate: (page: Page) => void;
  onClose: () => void;
}

export default function Sidebar({ page, open, onNavigate, onClose }: Props) {
  return (
    <>
      {open && <div className="fixed inset-0 z-30 animate-fade-in bg-black/30 lg:hidden" onClick={onClose} aria-hidden />}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-line bg-ivory-medium transition-[transform,visibility] duration-300 ease-out-cc lg:visible lg:sticky lg:top-0 lg:h-screen lg:shrink-0 lg:translate-x-0 ${
          open ? 'translate-x-0' : 'invisible -translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <div className="flex items-center gap-2 whitespace-nowrap font-serif text-lg text-ink">
            <GitCommitHorizontal className="size-5 text-clay" aria-hidden />
            GitCommit Reporter
          </div>
          <button type="button" onClick={onClose} className="rounded-md p-1 text-ink-tertiary transition-colors duration-200 ease-out hover:bg-ivory-dark lg:hidden" aria-label="Close menu">
            <X className="size-5" />
          </button>
        </div>
        <nav className="flex-1 space-y-0.5 px-3 py-2">
          {NAV.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              aria-current={page === id ? 'page' : undefined}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors duration-200 ease-out ${
                page === id ? 'bg-ivory-dark font-medium text-ink' : 'text-ink-tertiary hover:bg-ivory-dark/60 hover:text-ink'
              }`}
            >
              <Icon className="size-4" strokeWidth={1.75} aria-hidden />
              {label}
            </button>
          ))}
        </nav>
        <div className="border-t border-line px-3 py-3">
          <ThemeToggle />
        </div>
      </aside>
    </>
  );
}
