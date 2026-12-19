// Spiel-Logik: Fall-Geometrie, Hinweise prüfen und als Text ausgeben, logischer Löser.
import { OBJECTS, SCENES, FIGURES } from './data.js';

// ---------- Geometrie ----------
export function geo(puz) {
  if (puz._g) return puz._g;
  const n = puz.n, N = n * n;
  const room = new Int8Array(N), obj = new Array(N), walk = new Uint8Array(N);
  for (let i = 0; i < N; i++) {
    room[i] = puz.r.charCodeAt(i) - 97;
    const o = puz.o[i];
    obj[i] = o === '.' ? null : o;
    walk[i] = o === '.' || OBJECTS[o].walk ? 1 : 0;
  }
  const rooms = puz.rn.length;
  const neigh = [];
  for (let i = 0; i < N; i++) {
    const r = (i / n) | 0, c = i % n, a = [];
    if (r > 0) a.push(i - n);
    if (r < n - 1) a.push(i + n);
    if (c > 0) a.push(i - 1);
    if (c < n - 1) a.push(i + 1);
    neigh.push(a);
  }
  const g = { n, N, room, obj, walk, rooms, neigh };
  Object.defineProperty(puz, '_g', { value: g, enumerable: false });
  return g;
}

export const roomInfo = (puz, ri) => SCENES[puz.sc].rooms[puz.rn[ri]];

// ---------- Hinweise ----------
// Einstellige Hinweise: gilt die Aussage, wenn Person p auf Feld i steht?
function unaryOk(g, cl, i) {
  const [, t, x] = cl;
  const n = g.n, r = (i / n) | 0, c = i % n;
  switch (t) {
    case 'room': return g.room[i] === x;
    case 'nroom': return g.room[i] !== x;
    case 'on': return g.obj[i] === x;
    case 'floor': return g.obj[i] === null;
    case 'next': return g.neigh[i].some((j) => g.obj[j] === x && g.room[j] === g.room[i]);
    case 'row': return r === x;
    case 'col': return c === x;
    case 'empty': return g.room[i] !== x; // gilt für alle Personen
  }
  return true;
}
const UNARY = new Set(['room', 'nroom', 'on', 'floor', 'next', 'row', 'col']);
const BINARY = new Set(['above', 'left', 'rows', 'diag', 'same', 'nsame', 'with']);

// Zweistellig: gilt die Beziehung zwischen Feld a (Person p) und Feld b (Person q)?
function binaryOk(g, cl, a, b) {
  const [, t, , k] = cl;
  const n = g.n, ra = (a / n) | 0, ca = a % n, rb = (b / n) | 0, cb = b % n;
  switch (t) {
    case 'above': return ra < rb;
    case 'left': return ca < cb;
    case 'rows': return rb - ra === k;
    case 'diag': return Math.abs(ra - rb) === 1 && Math.abs(ca - cb) === 1;
    case 'same': return g.room[a] === g.room[b];
    case 'nsame': return g.room[a] !== g.room[b];
    case 'with': return g.room[a] === g.room[b];
  }
  return true;
}

// Prüft eine vollständige Platzierung (cells[p] = Feld) gegen einen Hinweis.
export function clueHolds(puz, cl, cells) {
  const g = geo(puz);
  const [p, t, x] = cl;
  if (t === 'empty') return cells.every((i) => g.room[i] !== x);
  if (UNARY.has(t)) return unaryOk(g, cl, cells[p]);
  if (BINARY.has(t) && t !== 'with') return binaryOk(g, cl, cells[p], cells[x]);
  const rm = g.room[cells[p]];
  const inRoom = cells.map((c, i) => (g.room[c] === rm ? i : -1)).filter((i) => i >= 0);
  if (t === 'alone') return inRoom.length === 1;
  if (t === 'with') return inRoom.length === 2 && inRoom.includes(x);
  return true;
}

// ---------- Hinweistexte ----------
const ORD = ['ersten', 'zweiten', 'dritten', 'vierten', 'fünften', 'sechsten', 'siebten', 'achten', 'neunten'];
function rowText(n, r) {
  if (r === 0) return 'war in der obersten Reihe';
  if (r === n - 1) return 'war in der untersten Reihe';
  if (r < n / 2) return `war in der ${ORD[r]} Reihe von oben`;
  return `war in der ${ORD[n - 1 - r]} Reihe von unten`;
}
function colText(n, c) {
  if (c === 0) return 'war in der Spalte ganz links';
  if (c === n - 1) return 'war in der Spalte ganz rechts';
  if (c < n / 2) return `war in der ${ORD[c]} Spalte von links`;
  return `war in der ${ORD[n - 1 - c]} Spalte von rechts`;
}
const NUMW = ['null', 'eine', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht'];

export function personName(puz, p) { return FIGURES[puz.p[p]].name; }

export function clueText(puz, cl) {
  const [p, t, x, k] = cl;
  const n = puz.n;
  const P = p >= 0 ? personName(puz, p) : '';
  const Q = typeof x === 'number' && x >= 0 && x < puz.p.length ? personName(puz, x) : '';
  switch (t) {
    case 'room': return `${P} war ${roomInfo(puz, x).dat}.`;
    case 'nroom': return `${P} war nicht ${roomInfo(puz, x).dat}.`;
    case 'on': return `${P} ${OBJECTS[x].on}.`;
    case 'floor': return `${P} stand auf freiem Boden (ohne Möbel).`;
    case 'next': return `${P} war ${OBJECTS[x].next}.`;
    case 'row': return `${P} ${rowText(n, x)}.`;
    case 'col': return `${P} ${colText(n, x)}.`;
    case 'above': return `${P} war weiter oben als ${Q}.`;
    case 'left': return `${P} war weiter links als ${Q}.`;
    case 'rows': return k === 1 ? `${P} war genau eine Reihe über ${Q}.` : `${P} war genau ${NUMW[k]} Reihen über ${Q}.`;
    case 'diag': return `${P} stand schräg neben ${Q}.`;
    case 'same': return `${P} war im selben Raum wie ${Q}.`;
    case 'nsame': return `${P} war nicht im selben Raum wie ${Q}.`;
    case 'alone': return `${P} war ganz allein im Raum.`;
    case 'with': return `${P} war allein mit ${Q}.`;
    case 'empty': { const d = roomInfo(puz, x).dat; return `${d.charAt(0).toUpperCase() + d.slice(1)} war niemand.`; }
  }
  return '';
}

// Felder, die zu einem Hinweis passen (zum Hervorheben beim Antippen)
export function clueCells(puz, cl) {
  const g = geo(puz);
  const t = cl[1];
  if (!UNARY.has(t) && t !== 'empty') return [];
  const out = [];
  for (let i = 0; i < g.N; i++) if (g.walk[i] && unaryOk(g, cl, i)) out.push(i);
  return out;
}

// ---------- Logischer Löser ----------
// Domänen: D[p] = Uint8Array(N), 1 = Person p kann auf Feld i stehen.
// Stufen: 1 = Grundtechniken, 2 = Beziehungen/Räume, 3 = Gruppen (Paare/Dreier), 4 = Fallunterscheidung.

export function initialDomains(puz, clues, fixed) {
  const g = geo(puz);
  const m = puz.p.length;
  const D = [];
  for (let p = 0; p < m; p++) {
    const d = new Uint8Array(g.N);
    for (let i = 0; i < g.N; i++) d[i] = g.walk[i];
    D.push(d);
  }
  for (const cl of clues) {
    const [p, t] = cl;
    if (t === 'empty') { for (let q = 0; q < m; q++) for (let i = 0; i < g.N; i++) if (!unaryOk(g, cl, i)) D[q][i] = 0; }
    else if (UNARY.has(t)) for (let i = 0; i < g.N; i++) if (D[p][i] && !unaryOk(g, cl, i)) D[p][i] = 0;
  }
  if (fixed) for (const [p, cell] of fixed) { D[p].fill(0); D[p][cell] = 1; }
  return D;
}

function count(d) { let s = 0; for (let i = 0; i < d.length; i++) s += d[i]; return s; }
function only(d) { let f = -1; for (let i = 0; i < d.length; i++) if (d[i]) { if (f >= 0) return -1; f = i; } return f; }

function rowsOf(g, d) { let mask = 0; for (let i = 0; i < g.N; i++) if (d[i]) mask |= 1 << ((i / g.n) | 0); return mask; }
function colsOf(g, d) { let mask = 0; for (let i = 0; i < g.N; i++) if (d[i]) mask |= 1 << (i % g.n); return mask; }
function roomsOf(g, d) { let mask = 0; for (let i = 0; i < g.N; i++) if (d[i]) mask |= 1 << g.room[i]; return mask; }
function bits(x) { let c = 0; while (x) { x &= x - 1; c++; } return c; }
function lowBit(x) { return 31 - Math.clz32(x & -x); }

// Entfernt Zeilen/Spalten (Bitmasken) aus allen Personen außer den genannten.
function removeLines(g, D, keep, rowMask, colMask) {
  let ch = false;
  for (let q = 0; q < D.length; q++) {
    if (keep & (1 << q)) continue;
    const d = D[q];
    for (let i = 0; i < g.N; i++) {
      if (d[i] && ((rowMask >> ((i / g.n) | 0)) & 1 || (colMask >> (i % g.n)) & 1)) { d[i] = 0; ch = true; }
    }
  }
  return ch;
}
function restrictLines(g, d, rowMask, colMask) {
  let ch = false;
  for (let i = 0; i < g.N; i++) {
    if (!d[i]) continue;
    const okR = rowMask === -1 || (rowMask >> ((i / g.n) | 0)) & 1;
    const okC = colMask === -1 || (colMask >> (i % g.n)) & 1;
    if (!okR || !okC) { d[i] = 0; ch = true; }
  }
  return ch;
}

const DEAD = 'dead';

function level1(g, D) {
  const m = D.length;
  for (let p = 0; p < m; p++) if (!count(D[p])) return DEAD;
  // Gesetzte Person: Zeile und Spalte für andere sperren
  for (let p = 0; p < m; p++) {
    const c = only(D[p]);
    if (c >= 0 && removeLines(g, D, 1 << p, 1 << ((c / g.n) | 0), 1 << (c % g.n))) return true;
  }
  // Versteckter Einzelner: Zeile/Spalte, die nur eine Person erreichen kann
  for (let line = 0; line < g.n; line++) {
    let whoR = -1, nR = 0, whoC = -1, nC = 0;
    for (let p = 0; p < m; p++) {
      const d = D[p];
      let inR = false, inC = false;
      for (let k = 0; k < g.n; k++) { if (d[line * g.n + k]) inR = true; if (d[k * g.n + line]) inC = true; }
      if (inR) { nR++; whoR = p; }
      if (inC) { nC++; whoC = p; }
    }
    if (nR === 0 || nC === 0) return DEAD;
    if (nR === 1 && restrictLines(g, D[whoR], 1 << line, -1)) return true;
    if (nC === 1 && restrictLines(g, D[whoC], -1, 1 << line)) return true;
  }
  return false;
}

function level2(g, D, clues) {
  const m = D.length;
  // Person steckt sicher in einer Zeile/Spalte
  for (let p = 0; p < m; p++) {
    const rm = rowsOf(g, D[p]), cm = colsOf(g, D[p]);
    if (bits(rm) === 1 && removeLines(g, D, 1 << p, rm, 0)) return true;
    if (bits(cm) === 1 && removeLines(g, D, 1 << p, 0, cm)) return true;
  }
  // Beziehungen zwischen zwei Personen (Kantenkonsistenz)
  for (const cl of clues) {
    const t = cl[1];
    if (!BINARY.has(t)) continue;
    const p = cl[0], q = cl[2];
    for (const [a, b, fwd] of [[p, q, true], [q, p, false]]) {
      const da = D[a], db = D[b];
      let ch = false;
      for (let i = 0; i < g.N; i++) {
        if (!da[i]) continue;
        let ok = false;
        for (let j = 0; j < g.N && !ok; j++) {
          if (!db[j]) continue;
          if (((i / g.n) | 0) === ((j / g.n) | 0) || i % g.n === j % g.n) continue;
          ok = fwd ? binaryOk(g, cl, i, j) : binaryOk(g, cl, j, i);
        }
        if (!ok) { da[i] = 0; ch = true; }
      }
      if (ch) return true;
    }
  }
  // Raumregeln: "allein" und "allein mit"
  for (const cl of clues) {
    const t = cl[1];
    if (t !== 'alone' && t !== 'with') continue;
    const p = cl[0];
    const group = t === 'alone' ? [p] : [p, cl[2]];
    const gm = group.reduce((s, x) => s | (1 << x), 0);
    const pr = roomsOf(g, D[p]);
    if (bits(pr) === 1) {
      const r = lowBit(pr);
      let ch = false;
      for (let q = 0; q < m; q++) {
        if (gm & (1 << q)) continue;
        for (let i = 0; i < g.N; i++) if (D[q][i] && g.room[i] === r) { D[q][i] = 0; ch = true; }
      }
      if (ch) return true;
    }
    for (let q = 0; q < m; q++) {
      if (gm & (1 << q)) continue;
      const qr = roomsOf(g, D[q]);
      if (bits(qr) === 1) {
        const r = lowBit(qr);
        let ch = false;
        for (const x of group) for (let i = 0; i < g.N; i++) if (D[x][i] && g.room[i] === r) { D[x][i] = 0; ch = true; }
        if (ch) return true;
      }
    }
  }
  return false;
}

function* combos(arr, k, start = 0, pre = []) {
  if (pre.length === k) { yield pre; return; }
  for (let i = start; i < arr.length; i++) yield* combos(arr, k, i + 1, [...pre, arr[i]]);
}

function level3(g, D) {
  const m = D.length;
  const RM = D.map((d) => rowsOf(g, d)), CM = D.map((d) => colsOf(g, d));
  const people = [...Array(m).keys()];
  const lines = [...Array(g.n).keys()];
  for (let k = 2; k <= Math.min(4, m - 2); k++) {
    // Nackte Gruppen: k Personen teilen sich k Zeilen (bzw. Spalten)
    for (const set of combos(people, k)) {
      let rm = 0, cm = 0, keep = 0;
      for (const p of set) { rm |= RM[p]; cm |= CM[p]; keep |= 1 << p; }
      const br = bits(rm), bc = bits(cm);
      if (br < k || bc < k) return DEAD;
      if (br === k && removeLines(g, D, keep, rm, 0)) return true;
      if (bc === k && removeLines(g, D, keep, 0, cm)) return true;
    }
    // Versteckte Gruppen: k Zeilen werden nur von k Personen erreicht
    for (const set of combos(lines, k)) {
      const mask = set.reduce((s, x) => s | (1 << x), 0);
      const pr = [], pc = [];
      for (let p = 0; p < m; p++) {
        if (RM[p] & mask) pr.push(p);
        if (CM[p] & mask) pc.push(p);
      }
      if (pr.length < k || pc.length < k) return DEAD;
      if (pr.length === k) { let ch = false; for (const p of pr) ch = restrictLines(g, D[p], mask, -1) || ch; if (ch) return true; }
      if (pc.length === k) { let ch = false; for (const p of pc) ch = restrictLines(g, D[p], -1, mask) || ch; if (ch) return true; }
    }
  }
  return false;
}

function fixpoint(g, D, clues, maxLevel, stats) {
  for (let guard = 0; guard < 10000; guard++) {
    let r = level1(g, D);
    if (r === DEAD) return DEAD;
    if (r) continue;
    if (maxLevel >= 2) { r = level2(g, D, clues); if (r === DEAD) return DEAD; if (r) { if (stats) stats.max = Math.max(stats.max, 2); continue; } }
    if (maxLevel >= 3) { r = level3(g, D); if (r === DEAD) return DEAD; if (r) { if (stats) stats.max = Math.max(stats.max, 3); continue; } }
    return true;
  }
  return true;
}

function solvedAll(D) { return D.every((d) => count(d) === 1); }

function consistent(puz, clues, D) {
  const cells = D.map(only);
  const g = geo(puz);
  const rs = new Set(cells.map((c) => (c / g.n) | 0)), cs = new Set(cells.map((c) => c % g.n));
  if (rs.size !== cells.length || cs.size !== cells.length) return false;
  return clues.every((cl) => clueHolds(puz, cl, cells));
}

// Löst rein logisch. Ergebnis: { ok, level, cells, D }
export function solveLogic(puz, clues, maxLevel = 4, fixed = null) {
  const g = geo(puz);
  const D = initialDomains(puz, clues, fixed);
  const stats = { max: 1 };
  for (let guard = 0; guard < 500; guard++) {
    const r = fixpoint(g, D, clues, Math.min(maxLevel, 3), stats);
    if (r === DEAD) return { ok: false, dead: true, level: stats.max, D };
    if (solvedAll(D)) {
      if (!consistent(puz, clues, D)) return { ok: false, dead: true, level: stats.max, D };
      return { ok: true, level: stats.max, cells: D.map(only), D };
    }
    if (maxLevel < 4) return { ok: false, level: stats.max, D };
    // Fallunterscheidung: Annahme testen, bei Widerspruch streichen
    let changed = false;
    for (let p = 0; p < D.length && !changed; p++) {
      if (count(D[p]) < 2) continue;
      for (let i = 0; i < g.N && !changed; i++) {
        if (!D[p][i]) continue;
        const T = D.map((d) => d.slice());
        T[p].fill(0); T[p][i] = 1;
        const rr = fixpoint(g, T, clues, 2, null);
        if (rr === DEAD || (solvedAll(T) && !consistent(puz, clues, T))) { D[p][i] = 0; changed = true; }
      }
    }
    if (!changed) return { ok: false, level: 4, D };
    stats.max = 4;
  }
  return { ok: false, level: stats.max, D };
}

// Zählt Lösungen per Suche mit Propagation (bis limit) – zur Kontrolle der Eindeutigkeit.
export function countSolutions(puz, clues, limit = 2) {
  const g = geo(puz);
  let found = 0;
  const rec = (D) => {
    if (found >= limit) return;
    if (fixpoint(g, D, clues, 2, null) === DEAD) return;
    let best = -1, bn = 1e9;
    for (let p = 0; p < D.length; p++) { const k = count(D[p]); if (k > 1 && k < bn) { bn = k; best = p; } }
    if (best < 0) { if (consistent(puz, clues, D)) found++; return; }
    for (let i = 0; i < g.N && found < limit; i++) {
      if (!D[best][i]) continue;
      const T = D.map((d) => d.slice());
      T[best].fill(0); T[best][i] = 1;
      rec(T);
    }
  };
  rec(initialDomains(puz, clues));
  return found;
}

// Tipp: zeigt, worauf man achten soll, ohne die Lösung zu verraten. Nie über das Opfer.
// seen = Personen, zu denen es schon einen Tipp gab; jeder Tipp soll etwas Neues sagen.
export function nextHint(puz, placed, seen = []) {
  const fixed = Object.entries(placed).map(([p, c]) => [Number(p), c]);
  const g = geo(puz), n = g.n;
  const D = initialDomains(puz, puz.c, fixed);
  fixpoint(g, D, puz.c, 3, null);
  const open = [];
  for (let p = 0; p < D.length; p++) if (placed[p] === undefined && p !== puz.v && count(D[p]) > 0) open.push(p);
  if (!open.length) return { p: -1, cells: [], text: 'Alle Verdächtigen stehen. Das Opfer lag in der einzigen Reihe und Spalte, in der noch niemand steht.' };
  open.sort((a, b) => count(D[a]) - count(D[b]));
  const fresh = open.filter((p) => !seen.includes(p));
  const cellsOf = (p) => { const a = []; for (let i = 0; i < g.N; i++) if (D[p][i]) a.push(i); return a; };
  if (fresh.length) {
    const p = fresh[0], k = count(D[p]), P = personName(puz, p);
    if (k === 1) return { p, cells: [], text: `Schau dir ${P} genau an: Mit den Hinweisen und den Personen, die schon stehen, bleibt nur noch ein einziges Feld übrig. Welches?` };
    return { p, cells: cellsOf(p), text: `${P} kann nur noch auf ${k} Feldern stehen. Sie sind grün markiert. Welcher Hinweis schließt die anderen aus?` };
  }
  // Zu allen offenen Personen gab es schon einen Tipp: jetzt deutlicher werden (Reihe verraten)
  const p = open[0], P = personName(puz, p);
  const row = Math.floor(puz.s[p] / n);
  const cells = cellsOf(p).filter((i) => Math.floor(i / n) === row);
  return { p, cells, text: `Stärkerer Tipp: ${P} steht in der ${row + 1}. Reihe von oben. Die möglichen Felder dort sind grün markiert.` };
}

// Erklärung, was ein Hinweis genau bedeutet
export function clueExplain(puz, cl) {
  const t = cl[1];
  switch (t) {
    case 'room': return 'Das Feld liegt in diesem Raum. Räume sind durch dicke Linien getrennt.';
    case 'nroom': return 'Irgendwo, nur nicht in diesem Raum.';
    case 'on': return 'Genau auf dem Feld mit diesem Möbelstück.';
    case 'floor': return 'Auf einem Feld ganz ohne Möbelstück.';
    case 'next': return 'Neben heißt: direkt darüber, darunter, links oder rechts, im selben Raum. Schräg zählt nicht, und durch eine Wand hindurch auch nicht.';
    case 'row': return 'Reihen gehen waagerecht von links nach rechts. Gezählt wird ab dem oberen bzw. unteren Rand.';
    case 'col': return 'Spalten gehen senkrecht von oben nach unten. „Ganz links“ ist die linke Spalte, „ganz rechts“ die rechte. Gezählt wird ab dem Rand.';
    case 'above': return 'In irgendeiner Reihe weiter oben, die Spalte ist egal.';
    case 'left': return 'In irgendeiner Spalte weiter links, die Reihe ist egal.';
    case 'rows': return 'Genau so viele Reihen weiter oben, die Spalte ist egal.';
    case 'diag': return 'Schräg neben heißt: diagonal direkt angrenzend, also eine Reihe und eine Spalte versetzt. Raum ist egal.';
    case 'same': return 'Beide waren im gleichen Raum (es können noch andere dort gewesen sein).';
    case 'nsame': return 'Die beiden waren in verschiedenen Räumen.';
    case 'alone': return 'Niemand sonst war im selben Raum.';
    case 'with': return 'Genau diese beiden waren im Raum, sonst niemand.';
    case 'empty': return 'In diesem Raum stand überhaupt niemand.';
  }
  return '';
}
