import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { CommitReport } from '../types/commit.ts';
import { NO_FILTERS, filterReports } from './filterReports.ts';

const report = (fields: Partial<CommitReport>) =>
  ({ developer: '', repository: '', commitMessage: '', category: '', timestamp: '', reviewStatus: 'Pending', ...fields }) as CommitReport;

const noon = new Date(2026, 11, 1, 12).toISOString();
const a = report({ developer: 'Ana', repository: 'web', category: 'Fix', reviewStatus: 'For Review', timestamp: noon });
const b = report({ commitMessage: 'Add API', repository: 'web-admin', category: 'Feature' });
const c = report({});
const all = [a, b, c];
const only = (filters: Partial<typeof NO_FILTERS>) => filterReports(all, { ...NO_FILTERS, ...filters });

test('filterReports keeps everything by default and applies each filter', () => {
  assert.deepEqual(only({}), all);
  assert.deepEqual(only({ query: ' api ' }), [b]);
  assert.deepEqual(only({ status: 'For Review' }), [a]);
  assert.deepEqual(only({ day: '2026-12-01' }), [a]);
});

test('filterReports matches repository exactly and names blanks like the views do', () => {
  assert.deepEqual(only({ repository: 'web' }), [a]);
  assert.deepEqual(only({ repository: 'Unknown' }), [c]);
  assert.deepEqual(only({ categories: ['Uncategorized'] }), [c]);
  assert.deepEqual(only({ categories: ['Fix', 'Feature'] }), [a, b]);
});
