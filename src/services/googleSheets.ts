import { REVIEW_STATUSES, type CommitReport, type ReviewStatus } from '../types/commit.ts';

export const getApiUrl = (): string => (import.meta.env.VITE_GOOGLE_SHEETS_API_URL ?? '').trim();

export const REFRESH_INTERVAL_MS = 60_000;

/** True when the .env value is set to something other than the placeholder. */
export const isApiConfigured = (url = getApiUrl()): boolean => /^https:\/\//.test(url);

const text = (v: unknown): string => (v == null ? '' : String(v).trim());

// "Commit Hash", "commit_hash" and "commitHash" all become "commithash".
const normalizeKey = (k: string): string => k.toLowerCase().replace(/[^a-z0-9]/g, '');

function toStatus(v: unknown): ReviewStatus {
  const s = normalizeKey(text(v));
  return REVIEW_STATUSES.find((status) => normalizeKey(status) === s) ?? 'Pending';
}

function toIsoDate(v: unknown): string {
  const d = new Date(text(v));
  return Number.isNaN(d.getTime()) || text(v) === '' ? '' : d.toISOString();
}

// Only allow real web links so a spreadsheet cell can never inject a javascript: URL.
const toSafeUrl = (v: unknown): string => (/^https?:\/\//i.test(text(v)) ? text(v) : '');

/** Turns the Apps Script response ({ records: [...] } or a bare array) into CommitReports. */
export function parseRecords(json: unknown): CommitReport[] {
  const body = json as { records?: unknown; error?: unknown } | null;
  if (typeof body?.error === 'string') throw new Error(body.error);
  const rows = Array.isArray(json) ? json : body?.records;
  if (!Array.isArray(rows)) throw new Error('Unexpected response format: expected a list of records.');

  return rows.flatMap((row, i): CommitReport[] => {
    if (!row || typeof row !== 'object') return [];
    const r: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(row)) r[normalizeKey(k)] = v;

    const report: CommitReport = {
      id: `${i}-${text(r.commithash)}`,
      timestamp: toIsoDate(r.timestamp),
      developer: text(r.developer),
      repository: text(r.repository),
      branch: text(r.branch),
      commitHash: text(r.commithash),
      commitMessage: text(r.commitmessage),
      commitUrl: toSafeUrl(r.commiturl),
      aiSummary: text(r.aisummary),
      category: text(r.category),
      reviewSuggestions: text(r.reviewsuggestions),
      reviewStatus: toStatus(r.reviewstatus),
      processingStatus: text(r.processingstatus),
    };
    // Skip blank rows (e.g. a row Zapier created but never filled).
    return report.developer || report.commitHash || report.commitMessage ? [report] : [];
  });
}

export async function fetchReports(url: string): Promise<CommitReport[]> {
  let res: Response;
  try {
    res = await fetch(url);
  } catch {
    throw new Error('Network error: the endpoint could not be reached.');
  }
  if (!res.ok) throw new Error(`Request failed with status ${res.status}.`);
  let json: unknown;
  try {
    json = await res.json();
  } catch {
    throw new Error('The endpoint did not return JSON. Check the Web App is deployed with access set to "Anyone".');
  }
  return parseRecords(json);
}
