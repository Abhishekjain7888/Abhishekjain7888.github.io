import test from 'node:test';
import assert from 'node:assert/strict';
import { initialWindow, windowReducer, clampRect, resizeRect, maximizedRect, windowLimits, mobilePanelRect } from '../src/state/windows.js';
const viewport = { width: 1280, height: 900 };

test('opening an existing minimized app restores and focuses it without duplicates', () => {
  let state = [initialWindow('welcome', viewport)];
  state = windowReducer(state, { type: 'open', id: 'learning', viewport });
  state = windowReducer(state, { type: 'minimize', id: 'welcome' });
  state = windowReducer(state, { type: 'open', id: 'welcome', viewport });
  assert.equal(state.length, 2);
  assert.equal(state.at(-1).id, 'welcome');
  assert.equal(state.at(-1).minimized, false);
});
test('maximizing and restoring retain the previous position and size', () => {
  const window = initialWindow('learning', viewport);
  let state = windowReducer([window], { type: 'maximize', id: 'learning' });
  assert.equal(state[0].maximized, true);
  state = windowReducer(state, { type: 'maximize', id: 'learning' });
  assert.deepEqual(state[0], window);
});
test('dragging and resizing cannot lose a titlebar outside desktop bounds', () => {
  const state = windowReducer([initialWindow('welcome', viewport)], { type: 'rect', id: 'welcome', rect: { x: -500, y: 5000, width: 8000, height: -200 }, viewport });
  const result = state[0];
  assert.equal(result.x, 8);
  assert.ok(result.width <= viewport.width - 24);
  assert.ok(result.height >= 320);
  assert.ok(result.y + result.height <= viewport.height - 86);
});
test('show desktop can restore all windows and close removes only its target', () => {
  const original = [initialWindow('welcome', viewport), initialWindow('contact', viewport)];
  let state = windowReducer(original, { type: 'desktop' });
  assert.ok(state.every(window => window.minimized));
  state = windowReducer(state, { type: 'desktop' });
  assert.ok(state.every(window => !window.minimized));
  state = windowReducer(state, { type: 'close', id: 'contact' });
  assert.deepEqual(state.map(window => window.id), ['welcome']);
});

test('cascaded windows open entirely above the dock on short desktop screens', () => {
  for (const size of [{ width: 900, height: 600 }, { width: 740, height: 360 }]) {
    let state = [];
    for (const id of ['welcome', 'learning', 'about', 'contact']) {
      state = windowReducer(state, { type: 'open', id, viewport: size });
      const opened = state.at(-1);
      assert.ok(opened.x >= 8);
      assert.ok(opened.x + opened.width <= size.width - 8);
      assert.ok(opened.y >= 46);
      assert.ok(opened.y + opened.height <= size.height - 86);
    }
  }
});

test('viewport bounds take precedence over minimum window size after resizing', () => {
  const size = { width: 300, height: 320 };
  const state = windowReducer([initialWindow('learning', viewport)], { type: 'bounds', viewport: size });
  const result = state[0];
  assert.ok(result.width > 0 && result.height > 0);
  assert.ok(result.x >= 8 && result.x + result.width <= size.width - 8);
  assert.ok(result.y >= 46 && result.y + result.height <= size.height - 86);
});

test('wide desktops leave space for the clock column when opening apps', () => {
  for (const width of [1050, 1121, 1280, 1600]) {
    for (const id of ['welcome', 'terminal']) {
      const opened = initialWindow(id, { width, height: 900 }, 66);
      assert.ok(opened.x >= 112);
      assert.ok(opened.x + opened.width <= width - 304);
    }
  }
});

test('show desktop preserves manually minimized windows and their stacking order', () => {
  const original = [initialWindow('welcome', viewport), initialWindow('learning', viewport), initialWindow('contact', viewport)];
  const minimized = windowReducer(original, { type: 'minimize', id: 'learning' });
  const hidden = windowReducer(minimized, { type: 'desktop' });
  assert.ok(hidden.every(window => window.minimized));
  const restored = windowReducer(hidden, { type: 'desktop' });
  assert.deepEqual(restored, minimized);
});

test('show desktop does not restore windows when all were manually minimized', () => {
  const minimized = windowReducer([initialWindow('welcome', viewport)], { type: 'minimize', id: 'welcome' });
  assert.deepEqual(windowReducer(minimized, { type: 'desktop' }), minimized);
});

test('reopening then manually minimizing a desktop-hidden app keeps it minimized on restore', () => {
  let state = [initialWindow('welcome', viewport), initialWindow('learning', viewport)];
  state = windowReducer(state, { type: 'desktop' });
  state = windowReducer(state, { type: 'open', id: 'welcome', viewport });
  assert.equal(state.at(-1).minimized, false);
  state = windowReducer(state, { type: 'minimize', id: 'welcome' });
  state = windowReducer(state, { type: 'desktop' });
  assert.equal(state.find(window => window.id === 'welcome').minimized, true);
  assert.equal(state.find(window => window.id === 'learning').minimized, false);
});

test('smaller laptops keep an unobstructed clock beside the initial window', () => {
  for (const width of [900, 1007, 1049]) {
    const opened = initialWindow('welcome', { width, height: 800 });
    assert.ok(opened.x >= 104);
    assert.ok(opened.x + opened.width <= width - 272);
  }
});

test('dock opens an unopened app without changing other windows', () => {
  const welcome = initialWindow('welcome', viewport);
  const state = windowReducer([welcome], { type: 'dock', id: 'learning', viewport });
  assert.equal(state.length, 2);
  assert.deepEqual(state[0], welcome);
  assert.equal(state.at(-1).id, 'learning');
  assert.equal(state.at(-1).minimized, false);
});

test('repeated dock clicks minimize and restore the active app without duplicates or geometry changes', () => {
  const original = initialWindow('learning', viewport);
  let state = [original];
  for (let cycle = 0; cycle < 3; cycle += 1) {
    state = windowReducer(state, { type: 'dock', id: 'learning', viewport });
    assert.equal(state.length, 1);
    assert.equal(state[0].minimized, true);
    state = windowReducer(state, { type: 'dock', id: 'learning', viewport });
    assert.deepEqual(state, [original]);
  }
});

test('dock focuses a visible background app instead of minimizing it', () => {
  const welcome = initialWindow('welcome', viewport);
  const skills = initialWindow('learning', viewport);
  const state = windowReducer([welcome, skills], { type: 'dock', id: 'welcome', viewport });
  assert.deepEqual(state, [skills, welcome]);
  assert.ok(state.every(window => !window.minimized));
});

test('dock recognizes the active visible app even when later windows are minimized', () => {
  const welcome = initialWindow('welcome', viewport);
  const skills = { ...initialWindow('learning', viewport), minimized: true };
  const state = windowReducer([welcome, skills], { type: 'dock', id: 'welcome', viewport });
  assert.equal(state[0].minimized, true);
  assert.deepEqual(state[1], skills);
});

test('dock restoration clears desktop hiding and manual dock minimization stays minimized', () => {
  let state = windowReducer([initialWindow('welcome', viewport), initialWindow('learning', viewport)], { type: 'desktop' });
  state = windowReducer(state, { type: 'dock', id: 'welcome', viewport });
  assert.equal(state.length, 2);
  assert.equal(state.at(-1).id, 'welcome');
  assert.equal(state.at(-1).minimized, false);
  assert.equal(state.at(-1).desktopHidden, false);
  state = windowReducer(state, { type: 'dock', id: 'welcome', viewport });
  state = windowReducer(state, { type: 'desktop' });
  assert.equal(state.find(window => window.id === 'welcome').minimized, true);
  assert.equal(state.find(window => window.id === 'learning').minimized, false);
});

test('normal open continues to focus an active app without minimizing it', () => {
  const original = [initialWindow('welcome', viewport)];
  assert.deepEqual(windowReducer(original, { type: 'open', id: 'welcome', viewport }), original);
});

test('left and top resizing preserve the opposite edges, even at minimum size', () => {
  const start = { x: 100, y: 100, width: 700, height: 500 };
  for (const edge of ['w', 'n', 'nw']) {
    const result = resizeRect(start, edge, 900, 900, viewport);
    assert.equal(result.x + result.width, start.x + start.width);
    assert.equal(result.y + result.height, start.y + start.height);
    assert.ok(result.width >= 420 && result.height >= 320);
  }
});

test('all eight resize directions stay above the dock and keep a reachable title bar', () => {
  for (const size of [viewport, { width: 390, height: 844 }, { width: 320, height: 568 }, { width: 740, height: 360 }]) {
    const start = initialWindow('contact', size);
    const limits = windowLimits(size);
    for (const edge of ['n', 'ne', 'e', 'se', 's', 'sw', 'w', 'nw']) {
      for (const dx of [-5000, -40, 0, 40, 5000]) {
        for (const dy of [-5000, 0, 5000]) {
          const result = resizeRect(start, edge, dx, dy, size);
          assert.ok(result.x >= limits.left && result.y >= limits.top);
          assert.ok(result.x + result.width <= limits.right);
          assert.ok(result.y + result.height <= limits.bottom);
          assert.ok(result.width >= limits.minWidth && result.height >= limits.minHeight);
          assert.deepEqual(clampRect(result, size), result, 'committing a live resize must not jump');
        }
      }
    }
  }
});

test('phone windows can be made smaller, moved, minimized and restored at that size', () => {
  const phone = { width: 390, height: 844 };
  const start = initialWindow('contact', phone);
  const resized = resizeRect(start, 'se', -70, -220, phone);
  assert.ok(resized.width < start.width && resized.height < start.height);
  let state = windowReducer([start], { type: 'rect', id: 'contact', rect: { ...resized, x: 60, y: 120 }, viewport: phone });
  const moved = state[0];
  assert.equal(moved.x, 60);
  assert.equal(moved.y, 120);
  state = windowReducer(state, { type: 'dock', id: 'contact', viewport: phone });
  assert.equal(state[0].minimized, true);
  state = windowReducer(state, { type: 'dock', id: 'contact', viewport: phone });
  assert.deepEqual(state[0], moved);
});

test('maximized geometry fits phone and desktop screens without changing the restore size', () => {
  for (const size of [viewport, { width: 390, height: 844 }, { width: 320, height: 568 }]) {
    const start = initialWindow('welcome', size);
    const bounds = maximizedRect(size);
    assert.ok(bounds.x >= 8 && bounds.y >= 46);
    assert.equal(bounds.x + bounds.width, size.width - 8);
    assert.equal(bounds.y + bounds.height, size.height - 86);
    const maximized = windowReducer([start], { type: 'maximize', id: 'welcome' });
    assert.deepEqual(windowReducer(maximized, { type: 'maximize', id: 'welcome' }), [start]);
  }
});


test('phone reading panels span the screen and leave text navigation and dock unobstructed', () => {
  for (const viewport of [{ width: 320, height: 568 }, { width: 390, height: 844 }, { width: 430, height: 932 }]) {
    const panel = mobilePanelRect(viewport);
    assert.equal(panel.x, 0);
    assert.equal(panel.width, viewport.width);
    assert.ok(panel.y >= 100, 'the 44px menu and 56px navigation need their own space');
    assert.ok(panel.height > 0);
    assert.ok(panel.y + panel.height <= viewport.height - 86, 'dock stays outside the panel');
    const welcome = initialWindow('welcome', viewport);
    assert.ok(welcome.y >= panel.y, 'floating phone apps must also clear the navigation');
  }
});
