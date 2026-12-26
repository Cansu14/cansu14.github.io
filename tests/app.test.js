import assert from 'node:assert/strict';
import test from 'node:test';
import { createAppContainer } from '../src/core/container.js';
import { safeUrl } from '../src/core/safeUrl.js';
import { toCalendar } from '../src/data/mappers/contributionMapper.js';

test('maps the GitHub response to the domain model', () => {
  const calendar = toCalendar({
    totalContributions: 3,
    weeks: [{ contributionDays: [
      { date: '2026-01-04', contributionCount: 3, contributionLevel: 'SECOND_QUARTILE', weekday: 0 },
    ] }],
  });
  assert.equal(calendar.total, 3);
  assert.equal(calendar.days[0].level, 2);
});

test('rejects non-https links', () => {
  assert.equal(safeUrl('javascript:alert(1)'), null);
});

test('keeps a blank calendar when loading fails', async () => {
  const failing = { fetch: async () => { throw new Error('offline'); } };
  const { contributionViewModel } = createAppContainer({ contributionSource: failing });
  await contributionViewModel.load();
  assert.equal(contributionViewModel.state.value.data.days.length, 182);
});

test('shows only the most recent 26 weeks', async () => {
  const weeks = Array.from({ length: 53 }, () => ({
    contributionDays: [
      { date: '2026-01-04', contributionCount: 1, contributionLevel: 'FIRST_QUARTILE', weekday: 0 },
    ],
  }));
  const source = { fetch: async () => ({ totalContributions: 53, weeks }) };
  const { contributionViewModel } = createAppContainer({ contributionSource: source });
  await contributionViewModel.load();
  const { total, days } = contributionViewModel.state.value.data;
  assert.equal(total, 26);
  assert.equal(days[0].week, 0);
  assert.equal(days.at(-1).week, 25);
});
