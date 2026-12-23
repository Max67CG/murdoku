const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1180, height: 740 } }); await require('./testusers.cjs')(p);
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('http://localhost:8123/'); await p.evaluate(() => localStorage.clear()); await p.reload();
  await p.click('.ucard >> nth=0'); await p.click('.lvcard >> nth=2'); await p.waitForSelector('.board');
  await p.click('[data-m="ok"]').catch(() => {});
  await p.click('[data-act="hint"]'); await p.waitForTimeout(150);
  await p.screenshot({ path: '/tmp/shots/hint1.png' });
  const placed = await p.evaluate(() => document.querySelectorAll('.cell .person').length);
  await p.click('[data-act="clue"][data-arg="0"]');
  await p.screenshot({ path: '/tmp/shots/hint2.png' });
  console.log('Personen gesetzt nach Tipp:', placed, 'Fehler:', errs.length ? errs : 'keine');
  await b.close();
})();
