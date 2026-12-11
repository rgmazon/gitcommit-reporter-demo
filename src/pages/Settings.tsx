import { REFRESH_INTERVAL_MS, getApiUrl, isApiConfigured } from '../services/googleSheets.ts';

export default function Settings() {
  const url = getApiUrl();
  return (
    <section className="card max-w-2xl p-6">
      <h2 className="font-serif text-xl text-ink">Data Source</h2>
      <dl className="mt-4 space-y-4 text-sm">
        <div>
          <dt className="text-ink-muted">Google Apps Script endpoint</dt>
          <dd className="mt-1 break-all text-ink">
            {isApiConfigured(url) ? url : 'Not configured — the dashboard is showing sample data.'}
          </dd>
        </div>
        <div>
          <dt className="text-ink-muted">Automatic refresh</dt>
          <dd className="mt-1 text-ink">Every {REFRESH_INTERVAL_MS / 1000} seconds</dd>
        </div>
        <div>
          <dt className="text-ink-muted">Access</dt>
          <dd className="mt-1 text-ink">Read-only. Reports are created by Zapier; this dashboard never writes to the spreadsheet.</dd>
        </div>
      </dl>
      <p className="mt-6 rounded-lg bg-ivory-medium p-3 text-xs text-ink-secondary">
        To change the endpoint, set <code className="font-mono text-[0.95em]">VITE_GOOGLE_SHEETS_API_URL</code> in your <code className="font-mono text-[0.95em]">.env</code> file and restart the dev server (or rebuild).
      </p>
    </section>
  );
}
