import test from 'node:test';
import assert from 'node:assert/strict';
import { journeyTimes } from '../public/outils/especes-15-min/horaires-v1.js';

test('Two shifts, four routes, 960 scheduled journeys, 6 and 8 Dec 2026', () => {
  const counts = [0, 0, 0, 0];
  for (let i = 0; i < 240; i++) {
    const { minute, durations } = journeyTimes(i);
    assert.equal(minute, (i < 120 ? 600 : 840) + i % 120);
    assert.equal(durations.length, counts.length);
    durations.forEach((seconds, k) => {
      assert.ok(Number.isFinite(seconds) && seconds > 0);
      if (seconds < 900) counts[k]++;
    });
  }
  assert.deepEqual(counts, [20, 109, 10, 45]);
});

test('The Sunday bus at Jean Macé departs at 14:32, including the exact minute', () => {
  assert.deepEqual(journeyTimes(151).durations.map(Math.round), [580, 940, 718, 838]);
  assert.equal(Math.round(journeyTimes(152).durations[2]), 658);
  assert.equal(Math.round(journeyTimes(153).durations[2]), 8398);
  assert.equal(Math.round(journeyTimes(154).durations[2]), 8338);
  assert.equal(Math.round(journeyTimes(154).durations[0]), 3100);
});

test('Reject invalid positions without substituting a journey', () => {
  for (const value of [-1, 240, 2.5, '0', null, NaN, Infinity]) assert.equal(journeyTimes(value), null);
});
