import type { CommitReport } from '../types/commit.ts';
import { parseRecords } from '../services/googleSheets.ts';

// Reports typed in by hand. There is no backend, so they live in this browser only.
const KEY = 'manual-reports';

export const isManual = (r: CommitReport): boolean => r.id.startsWith('manual-');

/** True when both hashes name one commit; a short hash matches its full form. */
export function sameCommit(a: string, b: string): boolean {
  const [short, long] = [a.toLowerCase(), b.toLowerCase()].sort((x, y) => x.length - y.length);
  return short.length >= 7 && long.startsWith(short);
}

// Same cleaning as spreadsheet rows, so stored values get no more trust than sheet cells.
function clean(entries: unknown): CommitReport[] {
  return parseRecords(entries).map((r) => ({ ...r, id: `manual-${r.commitHash.toLowerCase()}`, processingStatus: 'Manual' }));
}

export function loadManual(): CommitReport[] {
  try {
    return clean(JSON.parse(localStorage.getItem(KEY) ?? '[]'));
  } catch {
    return [];
  }
}

/** Saves and returns the entry. Throws if the browser refuses to store it. */
export function addManual(entry: CommitReport): CommitReport {
  const [saved] = clean([entry]);
  localStorage.setItem(KEY, JSON.stringify([...loadManual(), saved]));
  return saved;
}

export function removeManual(id: string): void {
  localStorage.setItem(KEY, JSON.stringify(loadManual().filter((r) => r.id !== id)));
}

/** Sheet rows plus the manual entries the sheet does not have yet. */
export const mergeManual = (records: CommitReport[], manual: CommitReport[]): CommitReport[] => [
  ...records,
  ...manual.filter((m) => !records.some((r) => sameCommit(r.commitHash, m.commitHash))),
];

/** One tab-separated row in the spreadsheet's column order, ready to paste. */
export function toSheetRow(r: CommitReport): string {
  return [r.timestamp, r.developer, r.repository, r.branch, r.commitHash, r.commitMessage, r.commitUrl, r.aiSummary, r.category, r.reviewSuggestions, r.reviewStatus, 'Manual']
    .map((v) => String(v ?? '').replace(/\s+/g, ' ').trim())
    .map((v) => (/^[=+\-@]/.test(v) ? `'${v}` : v)) // a leading apostrophe stops Sheets reading it as a formula
    .join('\t');
}
