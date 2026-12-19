// SVG-Zeichnungen für Figuren und Möbel (aus dem Design übernommen)
import { FIGURES, OBJECTS } from './data.js';

const cache = new Map();

export function figureSVG(id, size = 48, extra = '') {
  const key = id + '|' + size + '|' + extra;
  if (cache.has(key)) return cache.get(key);
  const f = FIGURES[id];
  const has = (k) => f.acc.includes(k);
  const hat = has('top') || has('chef') || has('witch') || has('cap') || has('beret') || has('scarf');
  const H = f.hair;
  const parts = [];
  parts.push(`<circle cx="50" cy="50" r="50" fill="${f.color}"/>`);
  if (H === 'long') parts.push(`<path d="M25 52 Q23 20 50 19 Q77 20 75 52 L77 84 Q50 92 23 84 Z" fill="${f.hairColor}"/>`);
  parts.push(`<path d="M17 100 Q19 75 50 73 Q81 75 83 100 Z" fill="${f.cloth}"/>`);
  parts.push(`<path d="M44 66 L44 75 Q50 79 56 75 L56 66 Z" fill="${f.skin}"/>`);
  parts.push(`<ellipse cx="50" cy="50" rx="20" ry="23" fill="${f.skin}"/>`);
  if (H === 'short' || H === 'bun' || H === 'long') parts.push(`<path d="M29 47 Q27 23 50 23 Q73 23 71 47 Q65 33 50 33 Q35 33 29 47 Z" fill="${f.hairColor}"/>`);
  if (H === 'curly' && !hat) parts.push(`<g fill="${f.hairColor}"><circle cx="31" cy="40" r="8"/><circle cx="38" cy="30" r="9"/><circle cx="50" cy="26" r="10"/><circle cx="62" cy="30" r="9"/><circle cx="69" cy="40" r="8"/></g>`);
  if (H === 'bun' && !hat) parts.push(`<circle cx="50" cy="17" r="9" fill="${f.hairColor}"/>`);
  if (H === 'spiky' && !hat) parts.push(`<path d="M29 45 L31 26 L39 32 L43 19 L51 30 L58 18 L62 31 L70 25 L71 45 Q62 33 50 33 Q38 33 29 45 Z" fill="${f.hairColor}"/>`);
  if (H === 'bald' || (H === 'spiky' && hat) || (H === 'curly' && hat)) parts.push(`<g fill="${f.hairColor}"><ellipse cx="30" cy="47" rx="4" ry="7"/><ellipse cx="70" cy="47" rx="4" ry="7"/></g>`);
  parts.push(`<circle cx="42" cy="50" r="2.8" fill="#1E1633"/><circle cx="58" cy="50" r="2.8" fill="#1E1633"/>`);
  parts.push(`<circle cx="36" cy="58" r="3.5" fill="#FF7FA3" opacity="0.35"/><circle cx="64" cy="58" r="3.5" fill="#FF7FA3" opacity="0.35"/>`);
  parts.push(`<path d="M45 62 Q50 65.5 55 62" fill="none" stroke="#1E1633" stroke-width="2" stroke-linecap="round"/>`);
  if (has('fangs')) parts.push(`<path d="M46.5 62.6 L47.6 66.5 L48.8 63.4 Z M51.2 63.4 L52.4 66.5 L53.5 62.6 Z" fill="#FFFFFF"/>`);
  if (has('beard')) parts.push(`<path d="M30 54 Q31 80 50 81 Q69 80 70 54 Q64 67 50 67 Q36 67 30 54 Z" fill="${f.hairColor}"/>`);
  if (has('mustache')) parts.push(`<path d="M39 59 Q44.5 54.5 50 58.5 Q55.5 54.5 61 59 Q55.5 62 50 60 Q44.5 62 39 59 Z" fill="${f.hairColor}"/>`);
  if (has('glasses')) parts.push(`<g fill="none" stroke="#1E1633" stroke-width="1.8"><circle cx="42" cy="50" r="6"/><circle cx="58" cy="50" r="6"/><path d="M48 50 H52"/></g>`);
  if (has('monocle')) parts.push(`<g fill="none" stroke="#FFD166" stroke-width="1.8"><circle cx="58" cy="50" r="6.5"/><path d="M63 54 Q66 64 62 72"/></g>`);
  if (has('earring')) parts.push(`<g fill="#FFD166"><circle cx="30" cy="58" r="2.6"/><circle cx="70" cy="58" r="2.6"/></g>`);
  if (has('bow')) parts.push(`<path d="M41 78 L50 82 L41 86 Z M59 78 L50 82 L59 86 Z" fill="${f.accent}"/>`);
  if (has('top')) parts.push(`<g><rect x="35" y="4" width="30" height="22" rx="2" fill="#0F0A1E"/><rect x="35" y="20" width="30" height="4" fill="${f.accent}"/><rect x="26" y="25" width="48" height="6" rx="3" fill="#0F0A1E"/></g>`);
  if (has('chef')) parts.push(`<g fill="#FFFFFF"><circle cx="40" cy="18" r="10"/><circle cx="50" cy="13" r="11"/><circle cx="60" cy="18" r="10"/><rect x="36" y="19" width="28" height="12" rx="2"/></g>`);
  if (has('witch')) parts.push(`<g><path d="M38 28 L55 -4 L62 28 Z" fill="#2B2147"/><path d="M20 31 Q50 22 80 31 Q50 37 20 31 Z" fill="#2B2147"/><rect x="39" y="24" width="23" height="4" fill="${f.accent}"/></g>`);
  if (has('cap')) parts.push(`<g><path d="M28 31 Q30 14 50 14 Q70 14 72 31 Z" fill="${f.accent}"/><path d="M25 31 H75 L71 37 H29 Z" fill="#0F0A1E"/><circle cx="50" cy="24" r="3" fill="#FFD166"/></g>`);
  if (has('beret')) parts.push(`<g><ellipse cx="46" cy="27" rx="25" ry="8" fill="${f.accent}"/><circle cx="47" cy="18" r="3" fill="${f.accent}"/></g>`);
  if (has('scarf')) parts.push(`<g><path d="M27 46 Q26 20 50 19 Q74 20 73 46 Q66 30 50 30 Q34 30 27 46 Z" fill="${f.accent}"/><circle cx="50" cy="24" r="3.5" fill="#FFD166"/></g>`);
  const svg = `<svg class="fig ${extra}" role="img" aria-label="${f.name}" width="${size}" height="${size}" viewBox="0 0 100 100" style="overflow:hidden;border-radius:50%">${parts.join('')}</svg>`;
  cache.set(key, svg);
  return svg;
}

const OBJ_PATHS = {
  stuhl: () => `<path d="M14 5 V42"/><path d="M14 5 H19 V26"/><path d="M14 26 H35 V31 H14"/><path d="M33 31 V42"/>`,
  sessel: (s) => `<path d="M13 24 V12 Q24 5 35 12 V24"/><path d="M8 22 H14 V36 H34 V22 H40 V38 H8 Z" fill="${s}"/><path d="M11 38 V43 M37 38 V43"/>`,
  bett: (s) => `<rect x="5" y="12" width="38" height="24" rx="3"/><rect x="9" y="16" width="10" height="8" rx="2" fill="${s}"/><path d="M22 15 H40 V33 H22 Z" fill="${s}"/><path d="M7 36 V42 M41 36 V42"/>`,
  teppich: (s) => `<rect x="9" y="11" width="30" height="26" rx="2"/><rect x="15" y="17" width="18" height="14" rx="1" fill="${s}"/><path d="M12 7 V11 M18 7 V11 M24 7 V11 M30 7 V11 M36 7 V11 M12 37 V41 M18 37 V41 M24 37 V41 M30 37 V41 M36 37 V41"/>`,
  bank: (s) => `<path d="M5 14 H43"/><path d="M5 20 H43"/><path d="M5 27 H43 V31 H5 Z" fill="${s}"/><path d="M9 31 V42 M39 31 V42 M9 14 V27 M39 14 V27"/>`,
  tisch: (s) => `<path d="M4 17 H44 V23 H4 Z" fill="${s}"/><path d="M9 23 V42 M39 23 V42"/><path d="M18 17 V11 Q22 7 26 11 V17"/>`,
  pflanze: (s) => `<path d="M15 30 H33 L30 43 H18 Z" fill="${s}"/><path d="M24 30 V14"/><path d="M24 20 Q14 18 11 8 Q22 8 24 18"/><path d="M24 17 Q32 10 39 12 Q36 22 24 22"/><path d="M24 27 Q17 26 14 21"/>`,
  fernseher: (s) => `<rect x="5" y="12" width="38" height="25" rx="4" fill="${s}"/><path d="M17 4 L24 12 L31 4"/><path d="M15 43 H33 M24 37 V43"/><path d="M11 18 Q15 16 19 18"/>`,
  fenster: (s) => `<rect x="9" y="5" width="30" height="36" rx="2" fill="${s}"/><path d="M24 5 V41 M9 23 H39"/><path d="M5 44 H43"/><path d="M31 10 Q34 9 35 12" opacity="0.7"/>`,
  regal: () => `<rect x="9" y="4" width="30" height="40" rx="2"/><path d="M9 17 H39 M9 30 H39"/><path d="M13 7 V17 M17 8 V17 M22 9 L25 17 M14 20 V30 M19 20 V30 M29 21 V30 M33 20 V30 M13 34 V44 M20 33 V44" stroke-width="2.2"/>`,
  standuhr: (s) => `<rect x="15" y="3" width="18" height="42" rx="4" fill="${s}"/><circle cx="24" cy="13" r="6"/><path d="M24 10 V13 L26 15"/><path d="M24 22 V34"/><circle cx="24" cy="36" r="2.6"/>`,
  kamin: (s) => `<path d="M4 8 H44 V14 H4 Z" fill="${s}"/><path d="M8 14 V44 M40 14 V44"/><path d="M14 44 V22 H34 V44"/><path d="M24 42 Q18 36 22 30 Q24 34 26 31 Q31 36 24 42 Z"/>`,
};

export function objectSVG(code, size = 40, cls = '') {
  const key = 'o' + code + size + cls;
  if (cache.has(key)) return cache.get(key);
  const o = OBJECTS[code];
  const ink = o.walk ? '#FFE29A' : '#F5EEDC';
  const soft = o.walk ? 'rgba(255,226,154,0.22)' : 'rgba(245,238,220,0.16)';
  const svg = `<svg class="obj ${cls}" role="img" aria-label="${o.name} (${o.walk ? 'begehbar' : 'blockiert'})" width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${OBJ_PATHS[o.id](soft)}</svg>`;
  cache.set(key, svg);
  return svg;
}

export const ICONS = {
  back: '<path d="M15 5l-7 7 7 7"/>',
  pause: '<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/>',
  play: '<path d="M7 4l13 8-13 8z" fill="currentColor" stroke="none"/>',
  undo: '<path d="M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>',
  erase: '<path d="M7 21h10M5 15l9-9 5 5-9 9H7l-2-2z"/>',
  pencil: '<path d="M4 20h4L19 9l-4-4L4 16v4zM13 7l4 4"/>',
  cross: '<path d="M6 6l12 12M18 6L6 18"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M16 16l5 5"/>',
  swap: '<path d="M16 3l4 4-4 4"/><path d="M20 7H8"/><path d="M8 21l-4-4 4-4"/><path d="M4 17h12"/>',
  flame: '<path d="M12 3c-1 4-5 5-5 10a5 5 0 0 0 10 0c0-3-2-4-2-6-2 1-3 3-3 3s1-4 0-7z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  dice: '<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.3" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><circle cx="12" cy="17.5" r="0.8" fill="currentColor"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>',
  flask: '<path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7 15h10"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M5 7l1 13h12l1-13M9 7V4h6v3"/>',
};
export function icon(name, size = 22, cls = '') {
  return `<svg class="ic ${cls}" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;
}

export const GHOST = `<svg class="ghost" aria-hidden="true" viewBox="0 0 240 240"><path d="M120 30 C70 30 55 70 55 110 L55 200 L75 185 L95 200 L120 185 L145 200 L165 185 L185 200 L185 110 C185 70 170 30 120 30 Z" fill="#F5EEDC" opacity="0.14"/><ellipse cx="100" cy="105" rx="10" ry="14" fill="#1E1633" opacity="0.5"/><ellipse cx="140" cy="105" rx="10" ry="14" fill="#1E1633" opacity="0.5"/></svg>`;
