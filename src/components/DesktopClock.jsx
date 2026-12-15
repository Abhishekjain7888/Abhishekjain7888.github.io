import { useEffect, useState } from 'react';
import { clockParts } from '../state/clock.js';
import './desktop-clock.css';

// Original open geometric lettering. Each glyph is editable SVG, not a font download.
const glyphs = {
  A: ['M2 44 18 4 34 44', 'M10 30h16'],
  D: ['M4 4h14c12 0 16 8 16 20s-4 20-16 20H4', 'M4 15v18'],
  E: ['M5 4h29', 'M5 24h24', 'M5 44h29'],
  F: ['M5 44V4h29', 'M5 24h23'],
  H: ['M4 4v40', 'M32 4v40', 'M13 24h19'],
  I: ['M18 4v40'],
  M: ['M3 44V4l15 22L33 4v40'],
  N: ['M4 44V4l28 40V4'],
  O: ['M12 4h12c7 0 10 5 10 12v16c0 7-3 12-10 12H12C5 44 2 39 2 32V16C2 9 5 4 12 4Z'],
  R: ['M4 44V4h17c8 0 12 4 12 10s-4 10-12 10H13', 'M21 24l13 20'],
  S: ['M33 4H14C6 4 3 8 3 14s4 10 12 10h7c8 0 12 4 12 10s-4 10-12 10H3'],
  T: ['M2 4h32', 'M18 14v30'],
  U: ['M3 4v28c0 8 5 12 15 12s15-4 15-12V4'],
  W: ['M2 4l8 40 8-23 8 23 8-40'],
  Y: ['M2 4l16 21L34 4', 'M18 25v19'],
};

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const tick = () => setNow(new Date());
    const interval = setInterval(tick, 1000);
    document.addEventListener('visibilitychange', tick);
    return () => { clearInterval(interval); document.removeEventListener('visibilitychange', tick); };
  }, []);
  return { now, ...clockParts(now) };
}

export function MenuClock() {
  const { now, menuDate, time } = useClock();
  return <time className="menu-clock" dateTime={now.toISOString()} title="India Standard Time"><span>{menuDate}</span><strong>{time}</strong></time>;
}

export default function DesktopClock() {
  const { now, day, date, time } = useClock();
  return <aside className="desktop-clock" aria-label="Desktop clock, India Standard Time">
    <time className="modern-clock" dateTime={now.toISOString()} aria-label={`${day}, ${date}, ${time}, India Standard Time`}>
      <svg className="modern-clock-day" viewBox={`0 0 ${day.length * 48 - 12} 48`} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
        {[...day].map((letter, index) => <g key={index} transform={`translate(${index * 48} 0)`}>{glyphs[letter].map((path, part) => <path key={part} d={path} />)}</g>)}
      </svg>
      <span className="modern-clock-date" aria-hidden="true">{date}</span>
      <span className="modern-clock-time" aria-hidden="true"><span>—</span>{time}<span>—</span></span>
    </time>
  </aside>;
}
