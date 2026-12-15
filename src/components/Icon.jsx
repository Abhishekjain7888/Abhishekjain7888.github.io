import React from 'react';
import { appIconArtwork } from '../data/app-icons.js';
import './app-icons.css';

const paths = {
  home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21v-2a8 8 0 0 1 16 0v2" /></>,
  code: <><path d="m7 6-5 6 5 6m10-12 5 6-5 6m-4-15-2 18" /></>,
  education: <><path d="m2 8 10-5 10 5-10 5Zm4 2v7c4 3 8 3 12 0v-7M22 8v9" /></>,
  award: <><circle cx="12" cy="8" r="5" /><path d="m8 12-2 9 6-3 6 3-2-9" /></>,
  mail: <><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m3 6 9 7 9-7" /></>,
  terminal: <><path d="m5 6 6 6-6 6m8 0h6" /></>,
  settings: <><path d="M5 3v18m7-18v18m7-18v18" /><path d="M2 8h6m1 8h6m1-10h6" /></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
  desktop: <><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8m-4-4v4" /></>,
  folder: <><path d="M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" /></>,
  book: <><path d="M12 5C8 2 4 3 2 4v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-2-1-6-2-10 1Zm0 0v16" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>,
  pin: <><path d="M19 9c0 6-7 13-7 13S5 15 5 9a7 7 0 0 1 14 0Z" /><circle cx="12" cy="9" r="2" /></>,
  shield: <><path d="m12 2 8 4v6c0 5-8 10-8 10S4 17 4 12V6Z" /><path d="m8 12 3 3 5-6" /></>,
  cube: <><path d="m12 2 9 5v10l-9 5-9-5V7Zm0 10 9-5M12 12 3 7m9 5v10M7 4.8l10 5.5" /></>,
  network: <><rect x="9" y="9" width="6" height="6" rx="1" /><path d="M12 2v7m0 6v7M2 12h7m6 0h7M5 5l4 4m6 6 4 4M5 19l4-4m6-6 4-4" /></>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0" /></>,
  copy: <><rect x="8" y="8" width="12" height="13" rx="2" /><path d="M16 8V3H3v13h5" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  minus: <path d="M5 12h14" />,
  maximize: <rect x="5" y="5" width="14" height="14" rx="1" />,
  restore: <><path d="M9 5V2h13v13h-3" /><rect x="3" y="8" width="13" height="13" rx="1" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" /></>,
  spark: <><path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 2" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M7 2v6m10-6v6M3 11h18m-13 4h1m6 0h1m-8 3h1" /></>,
  note: <><path d="M14 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-9M14 3v7h7Z" /><path d="M7 14h10M7 17h7" /></>,
  play: <path d="m8 4 12 8-12 8Z" />,
  pause: <><path d="M8 5v14M16 5v14" /></>,
  reset: <><path d="M3 11a9 9 0 1 1 2 7M3 4v7h7" /></>,
  chevron: <path d="m9 5 7 7-7 7" />,
  chevronLeft: <path d="m15 5-7 7 7 7" />,
  chevronRight: <path d="m9 5 7 7-7 7" />,
  chevronDown: <path d="m5 9 7 7 7-7" />,
  widgets: <><rect x="3" y="3" width="8" height="8" rx="2" /><rect x="14" y="3" width="7" height="12" rx="2" /><rect x="3" y="14" width="8" height="7" rx="2" /><path d="M14 19h7" /></>,
};
export function Icon({ name, size = 20, className = '', ...props }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name] || paths.folder}</svg>;
}
export function AppIcon({ app, small = false }) {
  const artwork = appIconArtwork[app.id] || appIconArtwork.welcome;
  const source = `${import.meta.env.BASE_URL}${artwork.image}`;
  const crop = artwork.crop;
  const style = crop ? {
    backgroundImage: `url("${source}")`,
    backgroundSize: `${artwork.imageWidth / crop.width * 100}% ${artwork.imageHeight / crop.height * 100}%`,
    backgroundPosition: `${crop.x / (artwork.imageWidth - crop.width) * 100}% ${crop.y / (artwork.imageHeight - crop.height) * 100}%`,
  } : undefined;
  return <span className={`app-icon os-app-icon icon-${app.id} ${small ? 'small-icon' : ''}`} aria-hidden="true">
    {crop ? <span className="app-icon-art anime-icon-art" style={style} /> : <img
      className="app-icon-art"
      src={source}
      width="64"
      height="64"
      alt=""
      draggable={false}
    />}
  </span>;
}
