import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { CommitReport } from '../types/commit.ts';
import { commitsByCategory, commitsPerDay } from './chartData.ts';

const report = (timestamp: string, category = '') => ({ timestamp, category }) as CommitReport;
const at = (month: number, day: number) => new Date(2026, month - 1, day, 12).toISOString();

test('commitsPerDay fills empty days, spans months and ignores older or invalid dates', () => {
  const bars = commitsPerDay([report(at(12, 1)), report(at(12, 1)), report(at(11, 1)), report('')], new Date(2026, 11, 2), 3);
  assert.deepEqual(bars, [
    { label: '2026-11-30', count: 0 },
    { label: '2026-12-01', count: 2 },
    { label: '2026-12-02', count: 0 },
  ]);
});

test('commitsByCategory sorts, names blanks and folds the tail into one "Other"', () => {
  const reports = ['Fix', 'Fix', 'Fix', 'Feature', 'Feature', 'Other', 'Docs', ''].map((c) => report('', c));
  assert.deepEqual(commitsByCategory(reports, 3), [
    { label: 'Fix', count: 3, categories: ['Fix'] },
    { label: 'Feature', count: 2, categories: ['Feature'] },
    { label: 'Other', count: 3, categories: ['Other', 'Docs', 'Uncategorized'] },
  ]);
  assert.equal(commitsByCategory([report('')])[0].label, 'Uncategorized');
});
