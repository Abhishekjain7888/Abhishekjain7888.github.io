import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Icon, AppIcon } from './Icon.jsx';
import { clampRect, maximizedRect, mobilePanelRect, resizeRect } from '../state/windows.js';
import './window.css';

const resizeEdges = ['n', 'ne', 'e', 'se', 's', 'sw', 'w', 'nw'];
const edgeNames = { n: 'top edge', ne: 'top-right corner', e: 'right edge', se: 'bottom-right corner', s: 'bottom edge', sw: 'bottom-left corner', w: 'left edge', nw: 'top-left corner' };

export default function Window({ app, window: state, index, active, dispatch, viewport, children, mobile, reduceMotion }) {
  const element = useRef(null);
  const gesture = useRef(null);
  const frame = useRef(null);
  const closeTimer = useRef(null);
  const zoomTimer = useRef(null);
  const phaseTimer = useRef(null);
  const hasOpened = useRef(false);
  const [draft, setDraft] = useState(null);
  const [phase, setPhase] = useState(state.minimized ? 'hidden' : 'opening');
  const [zooming, setZooming] = useState(false);
  const mobilePanel = mobile && ['about', 'learning', 'contact'].includes(app.id);
  const baseRect = mobilePanel ? mobilePanelRect(viewport) : state.maximized ? maximizedRect(viewport) : state;
  const focus = () => dispatch({ type: 'focus', id: app.id });

  useLayoutEffect(() => {
    const dock = document.getElementById(`dock-${app.id}`)?.getBoundingClientRect();
    const rect = baseRect;
    if (dock && element.current) {
      element.current.style.setProperty('--dock-x', `${dock.x + dock.width / 2 - rect.x - rect.width / 2}px`);
      element.current.style.setProperty('--dock-y', `${dock.y + dock.height / 2 - rect.y - rect.height / 2}px`);
    }
    if (reduceMotion) {
      setPhase(state.minimized ? 'hidden' : 'idle');
      hasOpened.current = true;
      return;
    }
    setPhase(state.minimized ? 'minimizing' : hasOpened.current ? 'restoring' : 'opening');
    hasOpened.current = true;
    phaseTimer.current = window.setTimeout(() => setPhase(state.minimized ? 'hidden' : 'idle'), state.minimized ? 180 : 240);
    return () => window.clearTimeout(phaseTimer.current);
  }, [state.minimized, reduceMotion]);

  useEffect(() => () => {
    cancelAnimationFrame(frame.current);
    window.clearTimeout(closeTimer.current);
    window.clearTimeout(zoomTimer.current);
  }, []);

  // A viewport change (including a phone keyboard) cancels a stale drag safely.
  useEffect(() => {
    cancelAnimationFrame(frame.current);
    frame.current = null;
    gesture.current = null;
    setDraft(null);
  }, [viewport.width, viewport.height, state.minimized]);

  function action(type) {
    if (phase === 'closing') return;
    if (type === 'close' && !reduceMotion) {
      window.clearTimeout(phaseTimer.current);
      setPhase('closing');
      closeTimer.current = window.setTimeout(() => dispatch({ type, id: app.id }), 160);
      return;
    }
    if (type === 'maximize' && !reduceMotion) {
      window.clearTimeout(phaseTimer.current);
      setPhase('idle');
      setZooming(true);
      window.clearTimeout(zoomTimer.current);
      zoomTimer.current = window.setTimeout(() => setZooming(false), 240);
    }
    dispatch({ type, id: app.id });
  }

  function start(event, kind) {
    if (mobilePanel || state.maximized || event.button !== 0 || gesture.current || (kind === 'move' && event.target.closest('button'))) return;
    event.preventDefault();
    window.clearTimeout(phaseTimer.current);
    gesture.current = { kind, pointerId: event.pointerId, px: event.clientX, py: event.clientY, start: state, latest: state };
    event.currentTarget.setPointerCapture(event.pointerId);
    setPhase('idle');
    setZooming(false);
    setDraft(state);
    focus();
  }

  function move(event) {
    const current = gesture.current;
    if (!current || current.pointerId !== event.pointerId) return;
    const dx = event.clientX - current.px, dy = event.clientY - current.py;
    current.latest = current.kind === 'move'
      ? clampRect({ ...current.start, x: current.start.x + dx, y: current.start.y + dy }, viewport)
      : resizeRect(current.start, current.kind, dx, dy, viewport);
    // Only this window renders during a gesture, at most once per display frame.
    if (frame.current === null) frame.current = requestAnimationFrame(() => {
      frame.current = null;
      if (gesture.current) setDraft(gesture.current.latest);
    });
  }

  function stop(event) {
    const current = gesture.current;
    if (!current || (event && current.pointerId !== event.pointerId)) return;
    if (event?.type === 'pointerup') move(event);
    cancelAnimationFrame(frame.current);
    frame.current = null;
    gesture.current = null;
    setDraft(null);
    dispatch({ type: 'rect', id: app.id, rect: current.latest, viewport });
  }

  function keyboardMove(event) {
    if (mobilePanel || state.maximized || event.target !== event.currentTarget) return;
    const step = event.shiftKey ? 40 : 10;
    const directions = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    const delta = directions[event.key];
    if (!delta) return;
    event.preventDefault();
    dispatch({ type: 'rect', id: app.id, rect: { x: state.x + delta[0], y: state.y + delta[1] }, viewport });
  }

  const moving = gesture.current?.kind === 'move';
  const rect = draft && !moving && !mobilePanel ? draft : baseRect;
  const style = { zIndex: index + 10, left: rect.x, top: rect.y, width: rect.width, height: rect.height, ...(moving && draft ? { transform: `translate3d(${draft.x - state.x}px, ${draft.y - state.y}px, 0)` } : {}) };
  const hidden = state.minimized && phase === 'hidden';
  return <section ref={element} role="region" inert={state.minimized || phase === 'closing' || (mobile && !active) ? true : undefined} aria-label={`${app.name} window`} className={`os-window ${active ? 'active-window' : ''} ${mobilePanel ? 'mobile-panel' : ''} ${state.maximized ? 'maximized' : ''} ${hidden ? 'minimized' : ''} ${draft ? 'is-manipulating' : ''} ${zooming ? 'is-zooming' : ''} is-${phase} app-window-${app.id}`} style={style} onPointerDownCapture={() => { if (!active && !state.minimized) focus(); }} onFocusCapture={() => { if (!active && !state.minimized) focus(); }}>
    <header id={`window-title-${app.id}`} className="window-bar" onPointerDown={event => start(event, 'move')} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop} onDoubleClick={event => { if (!mobilePanel && !event.target.closest('button')) action('maximize'); }} tabIndex={0} onKeyDown={keyboardMove} aria-label={mobilePanel ? `${app.name} panel` : `${app.name} title bar. Drag or use arrow keys to move this window.`}>
      <div className="window-controls">
        <button className="window-close" aria-label={`Close ${app.name}`} onClick={() => action('close')}><Icon name="close" size={10} /></button>
        <button className="window-minimize" aria-label={`Minimize ${app.name}`} onClick={() => action('minimize')}><Icon name="minus" size={10} /></button>
        {!mobilePanel && <button className="window-maximize" aria-label={`${state.maximized ? 'Restore' : 'Maximize'} ${app.name}`} onClick={() => action('maximize')}><Icon name={state.maximized ? 'restore' : 'maximize'} size={9} /></button>}
      </div>
      <div className="window-title"><AppIcon app={app} small /><span>{app.title}</span></div>
      <span className="window-bar-tag">{app.id === 'terminal' ? 'local' : ''}</span>
    </header>
    <div className="window-content">{children}</div>
    {!mobilePanel && !state.maximized && resizeEdges.map(edge => <button key={edge} type="button" className={`window-resize resize-${edge}`} tabIndex={edge === 'se' ? 0 : -1} aria-label={`Resize ${app.name} from the ${edgeNames[edge]}${edge === 'se' ? '. Use arrow keys.' : ''}`} onPointerDown={event => start(event, edge)} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop} onLostPointerCapture={stop} onKeyDown={event => {
      const step = event.shiftKey ? 40 : 10;
      const directions = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
      if (!directions[event.key]) return;
      event.preventDefault();
      const [x, y] = directions[event.key];
      dispatch({ type: 'rect', id: app.id, rect: resizeRect(state, edge, x, y, viewport), viewport });
    }} />)}
  </section>;
}
