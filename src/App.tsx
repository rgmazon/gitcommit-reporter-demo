import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, Info, Loader2, Menu } from 'lucide-react';
import type { CommitReport } from './types/commit.ts';
import { REFRESH_INTERVAL_MS, fetchReports, getApiUrl, isApiConfigured } from './services/googleSheets.ts';
import { mockData } from './data/mockData.ts';
import Sidebar, { type Page } from './components/Sidebar.tsx';
import Header from './components/Header.tsx';
import Footer from './components/Footer.tsx';
import CommitDetailsModal from './components/CommitDetailsModal.tsx';
import Dashboard from './pages/Dashboard.tsx';
import CommitReports from './pages/CommitReports.tsx';
import RepositoryActivity from './pages/RepositoryActivity.tsx';
import Settings from './pages/Settings.tsx';
import { NO_FILTERS, type Filters } from './lib/filterReports.ts';
import { loadManual, mergeManual, removeManual } from './lib/manualEntries.ts';
import ManualEntryModal from './components/ManualEntryModal.tsx';

const PAGES: Record<Page, { title: string; description: string }> = {
  overview: { title: 'Dashboard', description: 'Monitor your GitHub commit activity and AI-generated development reports.' },
  reports: { title: 'Commit Reports', description: 'Search and filter every AI-generated commit report.' },
  repositories: { title: 'Repository Activity', description: 'Commit and review activity per repository.' },
  settings: { title: 'Settings', description: 'Data source and refresh configuration.' },
};

const byNewest = (a: CommitReport, b: CommitReport) => (Date.parse(b.timestamp) || 0) - (Date.parse(a.timestamp) || 0);

export default function App() {
  const [records, setRecords] = useState<CommitReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSample, setIsSample] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [page, setPage] = useState<Page>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selected, setSelected] = useState<CommitReport | null>(null);
  const [reportFilters, setReportFilters] = useState<Filters>(NO_FILTERS);
  const [manual, setManual] = useState(loadManual);
  const [adding, setAdding] = useState(false);
  const hasLiveData = useRef(false);

  const load = useCallback(async () => {
    const url = getApiUrl();
    setLoading(true);
    try {
      if (!isApiConfigured(url)) {
        setRecords(mockData);
        setIsSample(true);
        setError(null);
      } else {
        setRecords(await fetchReports(url));
        hasLiveData.current = true;
        setIsSample(false);
        setError(null);
      }
      setLastUpdated(new Date());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error');
      // Keep the last good spreadsheet data on a failed refresh; fall back to samples only if we never had any.
      if (!hasLiveData.current) {
        setRecords(mockData);
        setIsSample(true);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const id = setInterval(load, REFRESH_INTERVAL_MS);
    return () => clearInterval(id);
  }, [load]);

  const reports = useMemo(() => mergeManual(records, manual).sort(byNewest), [records, manual]);
  const closeModal = useCallback(() => setSelected(null), []);
  const navigate = (p: Page) => {
    setReportFilters(NO_FILTERS);
    setPage(p);
    setSidebarOpen(false);
  };
  const openReports = (filters: Partial<Filters> = {}) => {
    setReportFilters({ ...NO_FILTERS, ...filters });
    setPage('reports');
    window.scrollTo(0, 0);
  };

  return (
    <div className="flex min-h-screen font-sans text-ink">
      <Sidebar page={page} open={sidebarOpen} onNavigate={navigate} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-line bg-ivory/90 px-4 backdrop-blur lg:hidden">
          <button type="button" onClick={() => setSidebarOpen(true)} className="rounded-md p-1.5 text-ink-secondary transition-colors duration-200 ease-out hover:bg-ivory-dark" aria-label="Open menu">
            <Menu className="size-5" />
          </button>
          <span className="font-serif text-lg">GitCommit Reporter</span>
        </div>

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-8 p-4 sm:p-6 lg:p-10">
          <Header {...PAGES[page]} lastUpdated={lastUpdated} loading={loading} onRefresh={load} />

          {error && (
            <div role="alert" className="flex gap-3 rounded-lg border border-coral bg-coral/40 p-3 text-sm text-on-coral">
              <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
              <p>
                Could not load the spreadsheet: {error}{' '}
                {isSample ? 'Showing sample data instead.' : 'Showing the last loaded data.'}
              </p>
            </div>
          )}
          {isSample && !error && (
            <div className="flex gap-3 rounded-lg border border-line bg-ivory-medium p-3 text-sm text-ink-secondary">
              <Info className="mt-0.5 size-4 shrink-0 text-clay" aria-hidden />
              <p>
                Showing sample data. Set <code className="font-mono">VITE_GOOGLE_SHEETS_API_URL</code> in <code className="font-mono">.env</code> to connect your spreadsheet.
              </p>
            </div>
          )}

          {loading && !lastUpdated && !error ? (
            <div className="flex items-center justify-center gap-2 py-24 text-sm text-ink-tertiary">
              <Loader2 className="size-5 animate-spin" aria-hidden /> Loading commit reports…
            </div>
          ) : (
            <>
              {page === 'overview' && <Dashboard reports={reports} onView={setSelected} onOpenReports={openReports} />}
              {page === 'reports' && <CommitReports reports={reports} initialFilters={reportFilters} onView={setSelected} onAdd={() => setAdding(true)} />}
              {page === 'repositories' && <RepositoryActivity reports={reports} onOpenReports={openReports} />}
              {page === 'settings' && <Settings />}
            </>
          )}
        </main>
        <Footer />
      </div>

      {selected && (
        <CommitDetailsModal
          report={selected}
          onClose={closeModal}
          onDelete={() => {
            removeManual(selected.id);
            setManual(loadManual());
            closeModal();
          }}
        />
      )}
      {adding && (
        <ManualEntryModal
          reports={reports}
          onClose={() => setAdding(false)}
          onSaved={(report) => {
            setManual(loadManual());
            setAdding(false);
            setSelected(report); // the details view offers "Copy row for spreadsheet"
          }}
        />
      )}
    </div>
  );
}
