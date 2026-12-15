import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { CommitReport } from '../types/commit.ts';
import { addManual, loadManual, mergeManual, removeManual, toSheetRow } from './manualEntries.ts';

const store = new Map<string, string>();
globalThis.localStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => void store.set(k, v),
} as Storage;

const entry = {
  timestamp: '2026-12-15T06:30:00.000Z',
  developer: 'Ana',
  repository: 'web',
  branch: 'main',
  commitHash: 'abc1234',
  commitMessage: '- fix login',
  commitUrl: 'javascript:alert(1)',
  aiSummary: 'line one\nline\ttwo',
  category: 'Fix',
  reviewSuggestions: '=HYPERLINK("x")',
  reviewStatus: 'For Review',
} as CommitReport;

test('manual entries are saved, validated on load and removable', () => {
  const saved = addManual(entry);
  assert.equal(saved.id, 'manual-abc1234');
  assert.equal(saved.processingStatus, 'Manual');
  assert.equal(saved.commitUrl, '');
  assert.deepEqual(loadManual(), [saved]);
  removeManual(saved.id);
  assert.deepEqual(loadManual(), []);
  store.set('manual-reports', 'not json');
  assert.deepEqual(loadManual(), []);
});

test('toSheetRow keeps one cell per column and never starts a cell with a formula', () => {
  const cells = toSheetRow(entry).split('\t');
  assert.equal(cells.length, 12);
  assert.equal(cells[5], "'- fix login");
  assert.equal(cells[7], 'line one line two');
  assert.equal(cells[9], `'=HYPERLINK("x")`);
});

test('mergeManual hides a manual entry once the sheet has the same commit', () => {
  const manual = [{ ...entry, id: 'manual-abc1234' }];
  const sheet = (commitHash: string) => [{ ...entry, id: '0', commitHash }];
  assert.equal(mergeManual(sheet('ABC1234def5678'), manual).length, 1);
  assert.equal(mergeManual(sheet('fff0000'), manual).length, 2);
  assert.equal(mergeManual(sheet(''), manual).length, 2);
});
