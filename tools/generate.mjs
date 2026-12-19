// Erzeugt Fälle: node tools/generate.mjs [anzahlProStufe] [dailyFaktor]
// Schreibt data/leicht.json … data/experte.json und data/daily.json
import { writeFileSync } from 'node:fs';
import { FIGURES, OBJECTS, WALK_CODES, BLOCK_CODES, SCENES } from '../js/data.js';
import { solveLogic, countSolutions, clueHolds } from '../js/logic.js';

// ---------- Zufall mit Startwert ----------
function rng(seed) {
  let s = seed >>> 0;
  return () => { s += 0x6D2B79F5; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
let R = rng(1);
const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
const pick = (arr) => arr[Math.floor(R() * arr.length)];
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// ---------- Stufen ----------
const CONF = {
  leicht:  { sizes: [5, 5, 6], level: 1, want: 1, types: ['room', 'on', 'next', 'floor', 'row', 'col', 'nroom', 'empty'], blocked: 0.22, walkObj: 0.3 },
  mittel:  { sizes: [6, 7], level: 2, want: 2, types: ['room', 'nroom', 'on', 'floor', 'next', 'row', 'col', 'same', 'nsame', 'diag', 'empty'], blocked: 0.2, walkObj: 0.3 },
  schwer:  { sizes: [7, 8], level: 3, want: 2, types: ['room', 'nroom', 'on', 'floor', 'next', 'row', 'col', 'same', 'nsame', 'diag', 'above', 'left', 'rows', 'alone', 'with', 'empty'], blocked: 0.2, walkObj: 0.3 },
  experte: { sizes: [8, 9, 9], level: 4, want: 3, types: ['room', 'nroom', 'on', 'floor', 'next', 'row', 'col', 'same', 'nsame', 'diag', 'above', 'left', 'rows', 'alone', 'with', 'empty'], blocked: 0.2, walkObj: 0.28 },
};
// Gewichte: direkte Hinweise in schweren Stufen seltener
const WEIGHT = {
  // Wie im Buch: meistens Möbel ("saß auf einem Stuhl", "neben einem Fenster"), Reihe/Spalte nur selten
  leicht:  { room: 2, on: 4, next: 3, floor: 1, row: 0.25, col: 0.25, nroom: 1, empty: 0.5 },
  mittel:  { room: 1.5, nroom: 1.5, on: 3.5, floor: 1, next: 3.5, row: 0.2, col: 0.2, same: 1.2, nsame: 1.2, diag: 1.2, empty: 0.5 },
  schwer:  { room: 1.2, nroom: 1.2, on: 3, floor: 1, next: 3, row: 0.15, col: 0.15, same: 1.2, nsame: 1.2, diag: 1.5, above: 1.2, left: 1.2, rows: 1.2, alone: 1.2, with: 1.2, empty: 0.4 },
  experte: { room: 1.2, nroom: 1.2, on: 3, floor: 0.8, next: 3, row: 0.1, col: 0.1, same: 1.2, nsame: 1.2, diag: 1.5, above: 1.4, left: 1.4, rows: 1.4, alone: 1.2, with: 1.2, empty: 0.4 },
};

// ---------- Grundriss ----------
function makeRooms(n) {
  const N = n * n, k = Math.max(3, n + ri(-1, 1));
  for (let tries = 0; tries < 200; tries++) {
    const room = new Int8Array(N).fill(-1);
    const seeds = shuffle([...Array(N).keys()]).slice(0, k);
    const size = new Array(k).fill(1);
    seeds.forEach((s, i) => (room[s] = i));
    let left = N - k;
    while (left > 0) {
      // kleinsten wachsenden Raum bevorzugen
      const order = [...Array(k).keys()].sort((a, b) => size[a] - size[b] + (R() - 0.5) * 2.5);
      let grown = false;
      for (const r of order) {
        const front = [];
        for (let i = 0; i < N; i++) if (room[i] === r) {
          const row = (i / n) | 0, c = i % n;
          for (const j of [row > 0 ? i - n : -1, row < n - 1 ? i + n : -1, c > 0 ? i - 1 : -1, c < n - 1 ? i + 1 : -1]) if (j >= 0 && room[j] === -1) front.push(j);
        }
        if (front.length) { room[pick(front)] = r; size[r]++; left--; grown = true; break; }
      }
      if (!grown) break;
    }
    if (left > 0) continue;
    if (size.some((s) => s < 2)) continue;
    return { room, k };
  }
  throw new Error('rooms');
}

function makeCase(diff, n) {
  const conf = CONF[diff];
  const N = n * n;
  const { room, k } = makeRooms(n);
  // Lösung: Permutation Zeile -> Spalte
  const perm = shuffle([...Array(n).keys()]);
  const solCells = perm.map((c, r) => r * n + c);
  // Mord-Bedingung: Opfer-Raum hat genau zwei Personen
  const roomCount = new Array(k).fill(0);
  solCells.forEach((c) => roomCount[room[c]]++);
  const pairRooms = [...Array(k).keys()].filter((r) => roomCount[r] === 2);
  if (!pairRooms.length) return null;
  // Figuren mit unterschiedlichen Anfangsbuchstaben
  const figs = shuffle(Object.keys(FIGURES));
  const chosen = [], letters = new Set();
  for (const f of figs) { const L = FIGURES[f].short[0]; if (!letters.has(L)) { letters.add(L); chosen.push(f); } if (chosen.length === n) break; }
  // Personen in zufälliger Reihenfolge den Zellen zuordnen
  const cells = shuffle(solCells.slice());
  const vr = pick(pairRooms);
  const pair = cells.map((c, i) => (room[c] === vr ? i : -1)).filter((i) => i >= 0);
  const [v, m] = R() < 0.5 ? pair : [pair[1], pair[0]];

  // Möbel
  const obj = new Array(N).fill('.');
  const solSet = new Set(cells);
  const edge = (i) => { const r = (i / n) | 0, c = i % n; return r === 0 || c === 0 || r === n - 1 || c === n - 1; };
  const free = shuffle([...Array(N).keys()].filter((i) => !solSet.has(i)));
  const nBlock = Math.round(N * conf.blocked);
  let placed = 0;
  for (const i of free) {
    if (placed >= nBlock) break;
    let code = pick(BLOCK_CODES.split(''));
    if (code === 'W' && !edge(i)) code = pick('TPFRUK'.split(''));
    obj[i] = code; placed++;
  }
  const nWalk = Math.round(N * conf.walkObj);
  const walkSpots = shuffle([...cells.filter(() => R() < 0.8), ...[...Array(N).keys()].filter((i) => obj[i] === '.' && !solSet.has(i))]);
  let w = 0;
  for (const i of walkSpots) { if (w >= nWalk) break; if (obj[i] === '.') { obj[i] = pick(WALK_CODES.split('')); w++; } }

  // Kein Raum darf komplett blockiert sein (sonst seltsam) – erlaubt, aber dann kein "empty"-Hinweis nötig
  const scene = Math.floor(R() * SCENES.length);
  const rn = shuffle([...Array(SCENES[scene].rooms.length).keys()]).slice(0, k);
  const puz = { n, r: Array.from(room, (x) => String.fromCharCode(97 + x)).join(''), rn, sc: scene, o: obj.join(''), p: chosen, s: cells, v, m };
  return puz;
}

// Alle wahren Hinweise sammeln
function allClues(puz, diff) {
  const conf = CONF[diff];
  const types = new Set(conf.types);
  const n = puz.n, cells = puz.s, m = cells.length;
  const room = (i) => puz.r.charCodeAt(i) - 97;
  const k = puz.rn.length;
  const out = [];
  const add = (cl) => { if (types.has(cl[1]) && clueHolds(puz, cl, cells)) out.push(cl); };
  for (let p = 0; p < m; p++) {
    const c = cells[p], o = puz.o[c];
    add([p, 'room', room(c)]);
    for (let r = 0; r < k; r++) if (r !== room(c)) add([p, 'nroom', r]);
    if (o !== '.') add([p, 'on', o]); else add([p, 'floor']);
    for (const code of Object.keys(OBJECTS)) add([p, 'next', code]);
    add([p, 'row', (c / n) | 0]);
    add([p, 'col', c % n]);
    add([p, 'alone']);
    for (let q = 0; q < m; q++) {
      if (q === p) continue;
      add([p, 'above', q]); add([p, 'left', q]);
      const dr = ((cells[q] / n) | 0) - ((c / n) | 0);
      if (dr >= 1 && dr <= 3) add([p, 'rows', q, dr]);
      if (p < q) { add([p, 'diag', q]); add([p, 'same', q]); add([p, 'nsame', q]); }
      add([p, 'with', q]);
    }
  }
  for (let r = 0; r < k; r++) add([-1, 'empty', r]);
  // Wie im Buch: Über das Opfer gibt es keinen Hinweis. Sein Feld ist am Ende das letzte freie.
  const BIN = new Set(['above', 'left', 'rows', 'diag', 'same', 'nsame', 'with']);
  return out.filter((cl) => cl[0] !== puz.v && !(BIN.has(cl[1]) && cl[2] === puz.v));
}

function weightedOrder(clues, diff) {
  const W = WEIGHT[diff];
  return clues.map((cl) => ({ cl, key: Math.pow(R(), 1 / (W[cl[1]] || 1)) })).sort((a, b) => b.key - a.key).map((x) => x.cl);
}

function buildClues(puz, diff) {
  const conf = CONF[diff];
  const pool = weightedOrder(allClues(puz, diff), diff);
  const perPerson = (s) => { const c = new Array(puz.p.length).fill(0); s.forEach((cl) => { if (cl[0] >= 0) c[cl[0]]++; }); return c; };
  // 1. Hinzufügen, bis eindeutig (schnelle Suche)
  const set = [];
  let unique = false;
  const per = new Array(puz.p.length).fill(0);
  let general = 0;
  for (const cl of pool) {
    // Beim Sammeln großzügig (max. 3), später wird auf max. 2 ausgedünnt
    if (cl[0] >= 0 ? per[cl[0]] >= 4 : general >= 2) continue;
    if (cl[1] === 'nroom' && set.some((x) => x[0] === cl[0] && x[1] === 'nroom')) continue;
    // Reihe/Spalte höchstens zweimal pro Fall
    if ((cl[1] === 'row' || cl[1] === 'col') && set.filter((x) => x[1] === 'row' || x[1] === 'col').length >= 2) continue;
    if (cl[0] >= 0) per[cl[0]]++; else general++;
    set.push(cl);
    if (set.length < puz.n - 1) continue;
    if (countSolutions(puz, set, 2) === 1) { unique = true; break; }
  }
  if (!unique) return null;
  // 2. Überflüssige entfernen (Eindeutigkeit bleibt)
  const removed = [];
  const cnt = perPerson(set);
  // Hinweise von Personen mit vielen Hinweisen zuerst entfernen
  const order = shuffle(set.slice()).sort((a, b) => (b[0] >= 0 ? cnt[b[0]] : 0) - (a[0] >= 0 ? cnt[a[0]] : 0));
  for (const cl of order) {
    const trial = set.filter((x) => x !== cl);
    if (perPerson(trial).some((x, p) => x === 0 && p !== puz.v)) continue;
    if (countSolutions(puz, trial, 2) === 1) { set.splice(set.indexOf(cl), 1); removed.push(cl); }
  }
  // 3. Muss logisch lösbar sein – sonst Hinweise zurücklegen
  let res = solveLogic(puz, set, conf.level);
  while (!res.ok && removed.length) {
    set.push(removed.shift());
    res = solveLogic(puz, set, conf.level);
  }
  if (!res.ok) return null;
  if (perPerson(set).some((x) => x > 2)) return null;
  // 4. In leichteren Stufen nochmal ausdünnen, solange logisch lösbar
  if (conf.level <= 3) {
    for (const cl of shuffle(set.slice())) {
      const trial = set.filter((x) => x !== cl);
      if (perPerson(trial).some((x, p) => x === 0 && p !== puz.v)) continue;
      const r = solveLogic(puz, trial, conf.level);
      if (r.ok) { set.splice(set.indexOf(cl), 1); res = r; }
    }
  }
  if (set.filter((c) => c[1] === 'empty').length > 2) return null;
  return { clues: set, level: res.level };
}

// ---------- Texte ----------
const TITLE_A = ['Der Schrei', 'Spuk', 'Der Schatten', 'Das Flüstern', 'Der Geist', 'Gänsehaut', 'Das Knarzen', 'Der Fluch', 'Das Heulen', 'Die Gruselnacht', 'Das Gepolter', 'Der Nebel', 'Das Kichern', 'Die Spinne', 'Das Phantom', 'Der Kerzenschein', 'Die Fledermaus', 'Das Klopfen', 'Der Mitternachtstee', 'Das Geheimnis'];
const EVENTS = ['Plötzlich ging das Licht aus.', 'Um Mitternacht schlug die Uhr dreizehnmal.', 'Ein Blitz zuckte, und alle hielten die Luft an.', 'Irgendwo knarzte eine Tür.', 'Eine Fledermaus flatterte durch die Dunkelheit.', 'Alle Kerzen flackerten gleichzeitig.', 'Ein Donnerschlag ließ die Gläser klirren.', 'Ein eiskalter Windhauch fuhr durch die Räume.', 'Jemand kicherte im Dunkeln.', 'Ein Kreischen hallte durch die Nacht.'];
const MOTIVES = ['das geheime Kuchenrezept', 'die goldene Taschenuhr', 'den Schlüssel zur Schatzkammer', 'das verschwundene Testament', 'den letzten Schokoladentrüffel', 'die Hauptrolle beim Gruselball', 'die Krone aus dem Keller', 'das magische Notizbuch', 'die Karte zum Piratenschatz', 'den Preis für die schönste Kürbislaterne', 'das Zauberbuch mit dem Eselsohr', 'die Perlenkette der Urgroßtante', 'den Sieg beim Geister-Bingo', 'das letzte Stück Erdbeertorte'];
const WAKE = ['Zum Glück war {V} nur vor Schreck in Ohnmacht gefallen und ist schon wieder auf den Beinen.', 'Zum Glück wachte {V} kurz darauf wieder auf, mit einer dicken Beule und großem Hunger.', 'Keine Sorge: {V} hat sich nur furchtbar erschreckt und trinkt jetzt einen heißen Kakao.', '{V} kam mit einem Riesenschrecken davon und will nie wieder im Dunkeln allein sein.'];

function texts(puz) {
  const sc = SCENES[puz.sc];
  const roomOf = (i) => sc.rooms[puz.rn[puz.r.charCodeAt(i) - 97]];
  const any = roomOf(Math.floor(R() * puz.n * puz.n));
  const V = FIGURES[puz.p[puz.v]], M = FIGURES[puz.p[puz.m]];
  const pron = V.g === 'f' ? 'ihr' : 'ihm';
  const title = `${pick(TITLE_A)} ${any.dat}`;
  const story = `${sc.intro} ${pick(EVENTS)} Danach lag ${V.name} reglos am Boden. Aber wo? Und wer war allein mit ${pron}?`;
  const vroom = roomOf(puz.s[puz.v]);
  const end = `${M.name} war allein mit ${V.name} ${vroom.dat}. Das Motiv? ${M.short} wollte unbedingt ${pick(MOTIVES)}. ${pick(WAKE).replace('{V}', V.short)}`;
  return { t: title, st: story, en: end };
}

// ---------- Hauptprogramm ----------
function generate(diff, count, seed) {
  R = rng(seed);
  const out = [];
  const levels = {};
  let attempts = 0;
  while (out.length < count) {
    attempts++;
    const conf = CONF[diff];
    const n = pick(conf.sizes);
    const puz = makeCase(diff, n);
    if (!puz) continue;
    const res = buildClues(puz, diff);
    if (!res) continue;
    // Schwere Stufen sollen auch schwere Techniken brauchen (meistens)
    if (res.level < conf.want && R() < 0.85) continue;
    if (countSolutions(puz, res.clues, 2) !== 1) { console.error('NICHT EINDEUTIG', diff); continue; }
    puz.c = res.clues;
    puz.lv = res.level;
    Object.assign(puz, texts(puz));
    levels[res.level] = (levels[res.level] || 0) + 1;
    out.push(puz);
    if (out.length % 25 === 0) process.stderr.write(`${diff}: ${out.length}/${count}\n`);
  }
  console.error(diff, 'fertig', out.length, 'Versuche', attempts, 'Techniken', levels);
  return out;
}

// Aufruf: node tools/generate.mjs <set> <anzahl> <seed> <datei>
//   set = leicht|mittel|schwer|experte, datei = Ausgabedatei (JSON)
// Große Mengen parallel: mehrere Teile mit verschiedenen Seeds erzeugen und mit tools/merge.mjs zusammenfügen.
const [, , diff, count, seed, file] = process.argv;
const list = generate(diff, Number(count), Number(seed));
writeFileSync(file, JSON.stringify(list));
