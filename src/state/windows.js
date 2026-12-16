export function initialWindow(id, viewport, offset = 0) {
  if (viewport.width <= 700) {
    const limits = windowLimits(viewport);
    return clampRect({ id, minimized: false, desktopHidden: false, maximized: false, x: 12, y: limits.top, width: viewport.width - 24, height: limits.maxHeight }, viewport);
  }
  const hasClockColumn = viewport.width >= 900;
  const wide = viewport.width >= 1050;
  const leftGutter = wide ? 112 : 104;
  const rightGutter = wide ? 304 : 272;
  const availableWidth = viewport.width - (hasClockColumn ? (wide ? 420 : 376) : 48);
  const width = Math.min(id === 'terminal' ? 700 : 840, availableWidth);
  const height = Math.min(id === 'terminal' ? 450 : 620, viewport.height - 160);
  const x = hasClockColumn
    ? Math.max(leftGutter, Math.min((leftGutter + viewport.width - rightGutter - width) / 2 + offset, viewport.width - rightGutter - width))
    : Math.max(20, (viewport.width - width) / 2 + offset);
  return clampRect({ id, minimized: false, desktopHidden: false, maximized: false, x, y: Math.max(50, (viewport.height - height) / 2 - 12 + offset), width, height }, viewport);
}
export function clampRect(rect, viewport) {
  // The usable desktop always wins over preferred minimum dimensions, so short
  // screens retain a reachable title bar and space above the dock.
  const limits = windowLimits(viewport);
  const width = Math.min(Math.max(limits.minWidth, rect.width), limits.maxWidth);
  const height = Math.min(Math.max(limits.minHeight, rect.height), limits.maxHeight);
  return { ...rect, width, height, x: Math.max(limits.left, Math.min(rect.x, limits.right - width)), y: Math.max(limits.top, Math.min(rect.y, limits.bottom - height)) };
}

export function windowLimits(viewport) {
  const mobile = viewport.width <= 700;
  const top = mobile ? 108 : 46;
  const maxWidth = Math.max(1, viewport.width - 24);
  const maxHeight = Math.max(1, viewport.height - top - 86);
  return { left: 8, right: viewport.width - 8, top, bottom: viewport.height - 86, maxWidth, maxHeight, minWidth: Math.min(mobile ? 280 : 420, maxWidth), minHeight: Math.min(mobile ? 240 : 320, maxHeight) };
}

export function maximizedRect(viewport) {
  const limits = windowLimits(viewport);
  return { x: 8, y: limits.top, width: viewport.width - 16, height: limits.maxHeight };
}

// Phone reading panels fill the width while keeping navigation and the dock reachable.
// This is display geometry only; the desktop window's saved size remains separate.
export function mobilePanelRect(viewport) {
  const limits = windowLimits(viewport);
  return { x: 0, y: limits.top, width: viewport.width, height: limits.maxHeight };
}

// Resize from any edge while keeping the opposite edge stationary.
export function resizeRect(start, edge, dx, dy, viewport) {
  const limits = windowLimits(viewport);
  const bound = (value, min, max) => Math.min(Math.max(value, min), max);
  let left = start.x, top = start.y;
  let right = start.x + start.width, bottom = start.y + start.height;
  if (edge.includes('w')) left = bound(left + dx, Math.max(limits.left, right - limits.maxWidth), right - limits.minWidth);
  if (edge.includes('e')) right = bound(right + dx, left + limits.minWidth, Math.min(limits.right, left + limits.maxWidth));
  if (edge.includes('n')) top = bound(top + dy, Math.max(limits.top, bottom - limits.maxHeight), bottom - limits.minHeight);
  if (edge.includes('s')) bottom = bound(bottom + dy, top + limits.minHeight, limits.bottom);
  return { ...start, x: left, y: top, width: right - left, height: bottom - top };
}
export function windowReducer(state, action) {
  const match = state.find(window => window.id === action.id);
  switch (action.type) {
    case 'open':
      return [...state.filter(window => window.id !== action.id), match ? { ...match, minimized: false, desktopHidden: false } : initialWindow(action.id, action.viewport, (state.length % 4) * 22)];
    case 'dock': {
      const active = [...state].reverse().find(window => !window.minimized);
      if (match && !match.minimized && active?.id === action.id) {
        return state.map(window => window.id === action.id ? { ...window, minimized: true, desktopHidden: false } : window);
      }
      return [...state.filter(window => window.id !== action.id), match ? { ...match, minimized: false, desktopHidden: false } : initialWindow(action.id, action.viewport, (state.length % 4) * 22)];
    }
    case 'focus':
      return match ? [...state.filter(window => window.id !== action.id), match] : state;
    case 'close':
      return state.filter(window => window.id !== action.id);
    case 'minimize':
      return state.map(window => window.id === action.id ? { ...window, minimized: true, desktopHidden: false } : window);
    case 'maximize':
      return state.map(window => window.id === action.id ? { ...window, maximized: !window.maximized } : window);
    case 'rect':
      return state.map(window => window.id === action.id ? clampRect({ ...window, ...action.rect }, action.viewport) : window);
    case 'bounds':
      return state.map(window => clampRect(window, action.viewport));
    case 'desktop':
      if (state.some(window => !window.minimized)) {
        return state.map(window => window.minimized ? window : { ...window, minimized: true, desktopHidden: true });
      }
      return state.map(window => window.desktopHidden ? { ...window, minimized: false, desktopHidden: false } : window);
    default:
      return state;
  }
}
