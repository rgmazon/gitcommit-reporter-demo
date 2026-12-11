import type { CommitReport } from '../types/commit.ts';

const repo = (name: string, hash: string) => `https://github.com/acme-labs/${name}/commit/${hash}`;

export const mockData: CommitReport[] = [
  {
    id: 'm1', timestamp: '2026-12-11T08:42:00.000Z', developer: 'Maria Santos', repository: 'billing-service', branch: 'main',
    commitHash: 'a3f9c2e', commitMessage: 'Fix rounding error in invoice tax calculation',
    commitUrl: repo('billing-service', 'a3f9c2e'),
    aiSummary: 'Corrects tax rounding by switching from floating-point math to integer cents, preventing off-by-one-cent totals on multi-line invoices.',
    category: 'Bug Fix', reviewSuggestions: 'Add a regression test with a 3-line invoice at 21% VAT. Confirm existing invoices are not recalculated.',
    reviewStatus: 'For Review', processingStatus: 'Completed',
  },
  {
    id: 'm2', timestamp: '2026-12-11T06:15:00.000Z', developer: 'James Chen', repository: 'web-dashboard', branch: 'feature/dark-mode',
    commitHash: '7b21d04', commitMessage: 'Add theme toggle and persist preference in localStorage',
    commitUrl: repo('web-dashboard', '7b21d04'),
    aiSummary: 'Introduces a theme toggle in the user menu and stores the choice locally so it survives reloads.',
    category: 'Feature', reviewSuggestions: 'Respect prefers-color-scheme when no preference is stored. Check contrast of chart colors.',
    reviewStatus: 'Reviewed', processingStatus: 'Completed',
  },
  {
    id: 'm3', timestamp: '2026-12-10T16:03:00.000Z', developer: 'Priya Patel', repository: 'auth-gateway', branch: 'main',
    commitHash: 'c90e1aa', commitMessage: 'Rotate JWT signing keys every 24h',
    commitUrl: repo('auth-gateway', 'c90e1aa'),
    aiSummary: 'Adds scheduled rotation of JWT signing keys and keeps the previous key valid for one rotation window.',
    category: 'Security', reviewSuggestions: 'Verify tokens issued just before rotation still validate. Document the rotation window for client teams.',
    reviewStatus: 'For Review', processingStatus: 'Completed',
  },
  {
    id: 'm4', timestamp: '2026-12-10T11:27:00.000Z', developer: 'Maria Santos', repository: 'billing-service', branch: 'chore/deps',
    commitHash: 'e4410bd', commitMessage: 'Bump stripe SDK to latest minor',
    commitUrl: repo('billing-service', 'e4410bd'),
    aiSummary: 'Upgrades the Stripe SDK within the same major version; no API changes in the calling code.',
    category: 'Maintenance', reviewSuggestions: 'Skim the SDK changelog for deprecations.',
    reviewStatus: 'Reviewed', processingStatus: 'Completed',
  },
  {
    id: 'm5', timestamp: '2026-12-09T19:50:00.000Z', developer: 'Lucas Müller', repository: 'mobile-app', branch: 'release/2.4',
    commitHash: '1d8f6c3', commitMessage: 'wip',
    commitUrl: repo('mobile-app', '1d8f6c3'),
    aiSummary: '',
    category: '', reviewSuggestions: '',
    reviewStatus: 'Failed', processingStatus: 'Failed: commit message too short to analyze',
  },
  {
    id: 'm6', timestamp: '2026-12-09T14:12:00.000Z', developer: 'Aisha Bello', repository: 'web-dashboard', branch: 'main',
    commitHash: '5ca7e92', commitMessage: 'Refactor table pagination into reusable hook',
    commitUrl: repo('web-dashboard', '5ca7e92'),
    aiSummary: 'Extracts duplicated pagination logic from three tables into a shared hook without changing behavior.',
    category: 'Refactor', reviewSuggestions: 'Confirm page size defaults match the previous per-table values.',
    reviewStatus: 'Pending', processingStatus: 'Completed',
  },
  {
    id: 'm7', timestamp: '2026-12-08T09:05:00.000Z', developer: 'James Chen', repository: 'docs-site', branch: 'main',
    commitHash: '9e03b7f', commitMessage: 'Document webhook retry behavior',
    commitUrl: repo('docs-site', '9e03b7f'),
    aiSummary: 'Adds a docs page describing webhook retry timing, back-off and idempotency keys.',
    category: 'Documentation', reviewSuggestions: 'Add an example payload for a retried delivery.',
    reviewStatus: 'Reviewed', processingStatus: 'Completed',
  },
  {
    id: 'm8', timestamp: '2026-12-07T13:38:00.000Z', developer: 'Priya Patel', repository: 'auth-gateway', branch: 'fix/rate-limit',
    commitHash: '3fb2a51', commitMessage: 'Apply rate limiting per IP on /login',
    commitUrl: repo('auth-gateway', '3fb2a51'),
    aiSummary: 'Limits login attempts to 10 per minute per IP to slow down credential stuffing.',
    category: 'Security', reviewSuggestions: 'Consider users behind shared NAT. Return Retry-After header on 429.',
    reviewStatus: 'For Review', processingStatus: 'Completed',
  },
  {
    id: 'm9', timestamp: '2026-12-06T17:20:00.000Z', developer: 'Lucas Müller', repository: 'mobile-app', branch: 'main',
    commitHash: 'b6620e8', commitMessage: 'Speed up cold start by lazy-loading settings screen',
    commitUrl: repo('mobile-app', 'b6620e8'),
    aiSummary: 'Defers loading of the settings module until first navigation, cutting cold start time.',
    category: 'Performance', reviewSuggestions: 'Measure on a low-end Android device before and after.',
    reviewStatus: 'Pending', processingStatus: 'Processing',
  },
];
