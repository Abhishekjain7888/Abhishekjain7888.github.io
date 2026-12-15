// Editable SVG icon directions. Run: node scripts/build-icon-demos.mjs
// These files are previews; the portfolio's existing AppIcon is unchanged.
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const output = fileURLToPath(new URL('../public/icon-demos/', import.meta.url));
const apps = [
  { id: 'welcome', name: 'Welcome', colour: ['#73d5ff', '#2073ed'] },
  { id: 'about', name: 'About me', colour: ['#c1b0ff', '#7450d7'] },
  { id: 'skills', name: 'Skills', colour: ['#86e4bc', '#238f6b'] },
  { id: 'education', name: 'Education', colour: ['#ffd17f', '#e1802f'] },
  { id: 'courses', name: 'Certificates', colour: ['#f4b4cb', '#bf5479'] },
  { id: 'contact', name: 'Contact', colour: ['#96c5ff', '#407de9'] },
  { id: 'terminal', name: 'Terminal', colour: ['#505b6d', '#202833'] },
  { id: 'desktop', name: 'Desktop', colour: ['#b9bfce', '#747d92'] },
];
const styles = [
  { id: 'graphite', letter: 'A', name: 'Graphite', description: 'Dark ceramic tiles. Ivory symbols. A little warmth.', detail: 'My pick for the Luffy wallpaper.' },
  { id: 'glass', letter: 'B', name: 'Glass', description: 'Transparent tiles with bright, sculpted symbols.', detail: 'A lighter, more minimal dock.' },
  { id: 'colour', letter: 'C', name: 'Colour', description: 'Rich colour and simple, recognisable app shapes.', detail: 'Closer to a familiar desktop OS.' },
];

const lineGlyphs = {
  welcome: '<path d="M17 24v-4a3 3 0 0 1 3-3h8l5 5h12a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H20a3 3 0 0 1-3-3V24Z"/><path d="M18 27h29" opacity=".45"/><path d="M26 35h12m-12 5h8" class="accent"/>',
  about: '<circle cx="32" cy="25" r="7.5"/><path d="M18 47v-3c0-7 5.5-11 14-11s14 4 14 11v3"/><path d="M26 47h12" class="accent"/>',
  skills: '<path d="m25 23-10 9 10 9m14-18 10 9-10 9"/><path d="m35 18-6 28" class="accent"/>',
  education: '<path d="M12 19c8-3 14-1 20 3 6-4 12-6 20-3v27c-8-3-14-1-20 3-6-4-12-6-20-3V19Zm20 3v27"/><path d="m18 27 7 2m-7 5 7 2m14-7 7-2m-7 9 7-2" class="accent"/>',
  courses: '<rect x="16" y="15" width="32" height="31" rx="3"/><path d="M23 23h18m-18 6h11"/><circle cx="39" cy="39" r="6" class="accent"/><path d="m35 44-1 8 5-3 5 3-1-8" class="accent"/>',
  contact: '<rect x="13" y="20" width="38" height="28" rx="4"/><path d="m15 23 17 13 17-13" class="accent"/><path d="m15 45 10-9m24 9-10-9" opacity=".45"/>',
  terminal: '<rect x="12" y="16" width="40" height="33" rx="4"/><path d="M13 24h38" opacity=".4"/><path d="m20 30 6 5-6 5m13 0h10" class="accent"/>',
  desktop: '<rect x="12" y="16" width="40" height="28" rx="4"/><path d="M32 44v7m-9 0h18"/><path d="m19 36 8-8 6 6 5-5 7 7" class="accent"/>',
};

function filledGlyph(id) {
  const white = '#fffdf8';
  switch (id) {
    case 'welcome': return '<path d="M13 23v-5a3 3 0 0 1 3-3h10l5 6h17a3 3 0 0 1 3 3v22H13Z" fill="#edfaff" opacity=".65"/><path d="M12 28a4 4 0 0 1 4-4h33a4 4 0 0 1 4 4l-3 18a4 4 0 0 1-4 3H18a4 4 0 0 1-4-3Z" fill="#fffdf8"/><path d="M22 34h21m-21 6h15" stroke="#297bce" stroke-width="2.5" stroke-linecap="round"/>';
    case 'about': return `<circle cx="32" cy="24" r="8" fill="${white}"/><path d="M17 49v-4c0-8 6-12 15-12s15 4 15 12v4Z" fill="${white}"/><path d="M25 39c3 3 11 3 14 0" fill="none" stroke="#997ee3" stroke-width="2"/>`;
    case 'skills': return '<rect x="11" y="15" width="42" height="36" rx="5" fill="#103b32"/><path d="M11 20a5 5 0 0 1 5-5h32a5 5 0 0 1 5 5v4H11Z" fill="#e1f9ec"/><path d="m24 30-6 6 6 6m16-12 6 6-6 6m-6-16-4 20" fill="none" stroke="#b4f5da" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>';
    case 'education': return '<path d="M11 18c8-3 14-1 21 3 7-4 13-6 21-3v28c-8-2-14 0-21 4-7-4-13-6-21-4Z" fill="#fff9e9"/><path d="M32 21v29m-15-24 9 3m-9 4 9 3m12-7 9-3m-9 10 9-3" fill="none" stroke="#d49a52" stroke-width="2" stroke-linecap="round"/><path d="M43 17v15l3-3 3 2V17Z" fill="#ad5a29"/>';
    case 'courses': return '<rect x="14" y="14" width="36" height="33" rx="4" fill="#fff8ed"/><path d="M21 23h22m-22 6h16m-16 6h10" stroke="#bd8194" stroke-width="2.2" stroke-linecap="round"/><path d="m34 41-1 12 6-3 6 3-1-12Z" fill="#92526a"/><circle cx="39" cy="40" r="8" fill="#ffce7c" stroke="#fff0c5" stroke-width="2"/><path d="m35 40 3 3 5-6" fill="none" stroke="#a57432" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
    case 'contact': return '<rect x="11" y="19" width="42" height="31" rx="5" fill="#fffdf8"/><path d="m13 23 19 14 19-14m-38 24 12-10m26 10L39 37" fill="none" stroke="#a8c8fa" stroke-width="2" stroke-linejoin="round"/>';
    case 'terminal': return '<rect x="11" y="16" width="42" height="34" rx="5" fill="#131a23" stroke="#92a6bd" stroke-width="1.4"/><path d="M12 24h40" stroke="#536170"/><path d="m19 31 7 6-7 6" fill="none" stroke="#bbf5d9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M33 43h11" stroke="#f1f5fa" stroke-width="2.5" stroke-linecap="round"/>';
    case 'desktop': return '<rect x="10" y="15" width="44" height="32" rx="4" fill="#fffdf8"/><rect x="13" y="18" width="38" height="24" rx="2" fill="#5e6c8c"/><path d="m13 39 12-13 8 8 7-8 11 13v3H13Z" fill="#aeb9e0"/><path d="M32 47v6m-9 0h18" stroke="#f4f3f8" stroke-width="3" stroke-linecap="round"/>';
    default: return '';
  }
}

function icon(style, app) {
  const uid = `${style}-${app.id}`;
  const shadow = `<filter id="${uid}-shadow" x="-30%" y="-30%" width="160%" height="175%" color-interpolation-filters="sRGB"><feDropShadow dx="0" dy="2" stdDeviation="1.5" flood-color="#000" flood-opacity=".35"/></filter>`;
  if (style === 'colour') return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><defs>${shadow}<linearGradient id="${uid}-base" x2=".3" y2="1"><stop stop-color="${app.colour[0]}"/><stop offset="1" stop-color="${app.colour[1]}"/></linearGradient></defs><rect x="3" y="3" width="58" height="58" rx="16" fill="url(#${uid}-base)"/><rect x="4" y="4" width="56" height="56" rx="15" fill="none" stroke="#fff" stroke-opacity=".3"/><g filter="url(#${uid}-shadow)">${filledGlyph(app.id)}</g></svg>`;
  const glass = style === 'glass';
  const top = glass ? '#f6f2ff' : '#343334';
  const bottom = glass ? '#aebcd8' : '#161617';
  const glyph = lineGlyphs[app.id].replaceAll('class="accent"', `stroke="${glass ? '#fff' : '#ffc39c'}"`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><defs>${shadow}<linearGradient id="${uid}-base" x1="0" y1="0" x2=".6" y2="1"><stop stop-color="${top}" stop-opacity="${glass ? '.27' : '1'}"/><stop offset="1" stop-color="${bottom}" stop-opacity="${glass ? '.09' : '1'}"/></linearGradient><linearGradient id="${uid}-edge" x2="1" y2="1"><stop stop-color="#fff" stop-opacity="${glass ? '.9' : '.25'}"/><stop offset=".5" stop-color="#fff" stop-opacity=".07"/><stop offset="1" stop-color="#fff" stop-opacity="${glass ? '.4' : '.14'}"/></linearGradient></defs><rect x="3" y="3" width="58" height="58" rx="${glass ? 19 : 16}" fill="url(#${uid}-base)"/><rect x="3.5" y="3.5" width="57" height="57" rx="${glass ? 18.5 : 15.5}" fill="none" stroke="url(#${uid}-edge)"/><path d="M15 7h25" stroke="#fff" stroke-opacity="${glass ? '.35' : '.06'}" stroke-linecap="round"/><g fill="none" stroke="${glass ? '#f9f8ff' : '#eee9e4'}" stroke-width="${glass ? 2.2 : 2.4}" stroke-linecap="round" stroke-linejoin="round" filter="url(#${uid}-shadow)">${glyph}</g></svg>`;
}

await mkdir(output, { recursive: true });
const icons = {};
for (const style of styles) {
  await mkdir(join(output, style.id), { recursive: true });
  for (const app of apps) {
    const svg = icon(style.id, app);
    icons[`${style.id}-${app.id}`] = svg;
    await writeFile(join(output, style.id, `${app.id}.svg`), svg);
  }
}
await writeFile(join(output, 'manifest.json'), JSON.stringify({ apps, styles }, null, 2));

const rows = styles.map((style, index) => {
  const y = 156 + index * 282;
  const glyphs = apps.map((app, i) => {
    const x = 113 + i * 157;
    const svg = icons[`${style.id}-${app.id}`].replace('<svg ', `<svg x="${x}" y="${y + 105}" `).replace('width="64" height="64"', 'width="82" height="82"');
    return `${svg}<text x="${x + 41}" y="${y + 217}" text-anchor="middle" fill="#bbc0cc" font-size="17">${app.name}</text>`;
  }).join('');
  return `<rect x="56" y="${y}" width="1328" height="256" rx="24" fill="${style.id === 'glass' ? '#202531' : '#18191d'}" stroke="#ffffff" stroke-opacity=".09"/><text x="91" y="${y + 50}" fill="#e8e6e5" font-size="25" font-weight="600">${style.letter} · ${style.name}</text><text x="91" y="${y + 79}" fill="#a8aab5" font-size="17">${style.description}</text>${glyphs}`;
}).join('');
const overview = `<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="1060" viewBox="0 0 1440 1060"><rect width="1440" height="1060" fill="#0e0f12"/><g font-family="DejaVu Sans, sans-serif"><text x="64" y="48" fill="#aaacb8" font-size="15" letter-spacing="3">ABHISHEK OS · ICON DIRECTIONS</text><text x="62" y="109" fill="#f1efed" font-size="39" font-weight="600">A new look for your dock.</text>${rows}<text x="64" y="1033" fill="#a8aab5" font-size="16">24 editable SVG icons. Preview first, then choose a direction.</text></g></svg>`;
await writeFile(join(output, 'overview.svg'), overview);
console.log('Created three icon directions, 24 SVGs, a manifest and comparison artwork.');
