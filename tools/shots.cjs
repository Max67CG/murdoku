// Testlauf im Browser: klickt sich durch die App und macht Screenshots.
const { chromium } = require('playwright');
const path = require('path');
const out = (n) => path.join('/tmp/shots', n);
require('fs').mkdirSync('/tmp/shots', { recursive: true });
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const vp = process.argv[2] === 'portrait' ? { width: 834, height: 1194 } : { width: 1194, height: 834 };
  const p = await b.newPage({ viewport: vp, deviceScaleFactor: 1 }); await require('./testusers.cjs')(p);
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://localhost:8123/');
  await p.waitForSelector('.ucard');
  await p.screenshot({ path: out('1-users.png') });
  await p.click('.ucard >> nth=2');
  await p.waitForSelector('.lvcard');
  await p.waitForTimeout(300);
  await p.screenshot({ path: out('2-home.png') });
  await p.click('.lvcard >> nth=1');
  await p.waitForSelector('.board');
  await p.click('[data-m="ok"]').catch(() => {});
  await p.waitForTimeout(200);
  // ein paar Züge: erste Person richtig setzen
  const sol = await p.evaluate(async () => { const r = await fetch('data/mittel.json'); const l = await r.json(); return l[0]; });
  await p.click(`[data-cell="${sol.s[0]}"]`);
  await p.click(`[data-act="person"][data-arg="0"]`);
  // falsch setzen
  const wrong = [...Array(36).keys()].find((i) => !sol.s.includes(i) && sol.o[i] === '.');
  await p.click(`[data-cell="${wrong}"]`);
  await p.click(`[data-act="person"][data-arg="1"]`);
  await p.waitForTimeout(100);
  await p.screenshot({ path: out('3-game-wrong.png') });
  await p.waitForTimeout(900);
  // Notizen
  await p.click('[data-act="notes"]');
  const free = [...Array(36).keys()].filter((i) => sol.o[i] === '.' || 'sebtn'.includes(sol.o[i])).filter((i) => !sol.s.slice(0, 1).includes(i));
  await p.click(`[data-cell="${free[3]}"]`);
  await p.click(`[data-act="person"][data-arg="2"]`);
  await p.click(`[data-act="person"][data-arg="3"]`);
  await p.click('[data-act="clue"][data-arg="0"]');
  await p.screenshot({ path: out('4-game-notes.png') });
  await p.click('[data-act="notes"]');
  // Rest lösen
  for (let k = 1; k < sol.p.length; k++) { await p.click(`[data-cell="${sol.s[k]}"]`); await p.click(`[data-act="person"][data-arg="${k}"]`); }
  await p.waitForTimeout(200);
  await p.screenshot({ path: out('5-all-placed.png') });
  await p.click('[data-act="accuse"]');
  await p.click(`[data-m="pick"][data-p="${sol.m}"]`);
  await p.screenshot({ path: out('6-accuse.png') });
  await p.click('[data-m="ok"]');
  await p.waitForTimeout(400);
  await p.screenshot({ path: out('7-win.png') });
  await p.click('[data-m="home"]');
  await p.click('[data-act="tab"][data-arg="cases"]');
  await p.waitForSelector('.casegrid');
  await p.screenshot({ path: out('8-cases.png') });
  await p.click('[data-act="tab"][data-arg="daily"]');
  await p.waitForSelector('.cal');
  await p.screenshot({ path: out('9-daily.png') });
  await p.click('[data-act="tab"][data-arg="stats"]');
  await p.screenshot({ path: out('10-stats.png') });
  // Experte-Brett
  await p.click('[data-act="tab"][data-arg="cases"]');
  await p.click('[data-act="casesDiff"][data-arg="experte"]');
  await p.click('[data-act="openCase"][data-arg="2"]');
  await p.waitForSelector('.board');
  await p.screenshot({ path: out('11-expert.png') });
  console.log('Fehler:', errs.length ? errs : 'keine');
  await b.close();
})();
