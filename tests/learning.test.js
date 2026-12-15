import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveAppTarget, searchApps } from '../src/data/apps.js';
import { initialWindow, windowReducer } from '../src/state/windows.js';

test('searching a learning subject offers one app and opens the matching tab', () => {
  const queries = [
    ['Education', 'education'], ['  college ', 'education'],
    ['skills', 'skills'], ['toolkit', 'skills'],
    ['courses', 'certificates'], ['certificate', 'certificates'],
  ];
  for (const [query, section] of queries) {
    const results = searchApps(query);
    assert.equal(results.length, 1, query);
    assert.equal(results[0].id, 'learning', query);
    assert.deepEqual(resolveAppTarget(results[0].target), { id: 'learning', section }, query);
  }
  assert.deepEqual(resolveAppTarget(searchApps('learning')[0].target), { id: 'learning' });
});

test('old subject shortcuts restore one Learning window without losing its size', () => {
  for (const viewport of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
    let state = [initialWindow('welcome', viewport)];
    for (const command of ['education', 'skills', 'courses', 'certificates']) {
      const target = resolveAppTarget(command);
      state = windowReducer(state, { type: 'open', id: target.id, viewport });
    }
    assert.deepEqual(state.map(window => window.id), ['welcome', 'learning']);
    state = windowReducer(state, { type: 'rect', id: 'learning', rect: { width: 300, height: 380, x: 14, y: 70 }, viewport });
    const original = state.at(-1);
    state = windowReducer(state, { type: 'dock', id: 'learning', viewport });
    assert.equal(state.at(-1).minimized, true);
    const target = resolveAppTarget('courses');
    state = windowReducer(state, { type: 'open', id: target.id, viewport });
    assert.equal(target.section, 'certificates');
    assert.equal(state.length, 2);
    assert.deepEqual(state.at(-1), original);
  }
});
