import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseRecords } from './googleSheets.ts';

test('maps spreadsheet headers and normalizes values', () => {
  const [r] = parseRecords({
    records: [
      {
        Timestamp: '2026-12-10T09:30:00.000Z',
        Developer: ' Ana ',
        'Commit Hash': 'abc123',
        'Commit URL': 'javascript:alert(1)',
        'Review Status': 'for review',
      },
    ],
  });
  assert.equal(r.developer, 'Ana');
  assert.equal(r.commitHash, 'abc123');
  assert.equal(r.timestamp, '2026-12-10T09:30:00.000Z');
  assert.equal(r.commitUrl, '', 'unsafe URLs are dropped');
  assert.equal(r.reviewStatus, 'For Review');
  assert.equal(r.repository, '', 'missing fields become empty strings');
});

test('handles invalid values, blank rows and bare arrays', () => {
  const rows = parseRecords([{ Developer: 'Ben', Timestamp: 'not a date', 'Review Status': 'weird' }, {}, null, { Developer: '' }]);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].timestamp, '');
  assert.equal(rows[0].reviewStatus, 'Pending');
});

test('empty sheet returns no records; wrong shape throws', () => {
  assert.deepEqual(parseRecords({ records: [] }), []);
  assert.throws(() => parseRecords({ error: 'Sheet tab "Commit Logs" not found.' }), /Commit Logs/);
  assert.throws(() => parseRecords({ rows: [] }), /Unexpected response format/);
});
