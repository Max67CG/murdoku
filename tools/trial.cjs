const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1024, height: 690 } }); await require('./testusers.cjs')(p);
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('http://localhost:8123/'); await p.evaluate(() => localStorage.clear()); await p.reload();
  await p.click('.ucard >> nth=0'); await p.click('.lvcard >> nth=1'); await p.waitForSelector('.board');
  await p.click('[data-m="ok"]').catch(() => {});
  const puz = await p.evaluate(async () => (await (await fetch('data/mittel.json')).json())[0]);
  const walk = [...Array(puz.n * puz.n).keys()].filter((i) => puz.o[i] === '.' );
  await p.click('[data-act="trialmode"]');
  await p.click('[data-act="person"][data-arg="0"]');
  await p.click(`[data-cell="${walk[0]}"]`); await p.click(`[data-cell="${walk[1]}"]`); // umsetzen
  await p.click('[data-act="person"][data-arg="0"]'); // abwählen
  await p.click(`[data-cell="${walk[2]}"]`); await p.click(`[data-cell="${walk[3]}"]`);
  const st = await p.evaluate(() => ({ trial: document.querySelectorAll('.person.trial').length, tx: document.querySelectorAll('.tx').length, err: document.querySelector('.skulls').textContent }));
  console.log(JSON.stringify(st));
  await p.screenshot({ path: '/tmp/shots/trial.png' });
  await p.click('[data-act="clearTrial"]');
  console.log('nach Probe weg:', await p.evaluate(() => document.querySelectorAll('.person.trial, .tx').length));
  console.log('Fehler:', errs.length ? errs : 'keine');
  await b.close();
})();
