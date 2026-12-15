import test from 'node:test';
import assert from 'node:assert/strict';
import { clockParts } from '../src/state/clock.js';

test('all clock lines roll over together at midnight in India', () => {
  const before = clockParts(new Date('2026-12-15T18:29:59Z'));
  const after = clockParts(new Date('2026-12-15T18:30:00Z'));
  assert.equal(before.day, 'TUESDAY');
  assert.equal(before.time, '23:59');
  assert.equal(after.day, 'WEDNESDAY');
  assert.equal(after.date, '16 DECEMBER 2026');
  assert.equal(after.time, '00:00');
});

test('clock uses Indian time regardless of the visitor timezone and crosses the year correctly', () => {
  const clock = clockParts(new Date('2026-12-31T20:00:00Z'));
  assert.equal(clock.day, 'FRIDAY');
  assert.equal(clock.date, '01 JANUARY 2027');
  assert.equal(clock.time, '01:30');
});
