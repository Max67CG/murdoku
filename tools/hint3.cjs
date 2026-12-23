const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1180, height: 740 } }); await require('./testusers.cjs')(p);
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('http://localhost:8123/'); await p.evaluate(() => localStorage.clear()); await p.reload();
  await p.click('.ucard >> nth=0'); await p.click('.lvcard >> nth=3'); await p.waitForSelector('.board');
  await p.click('[data-m="ok"]').catch(() => {});
  for (let k = 0; k < 3; k++) { await p.click('[data-act="hint"]'); await p.waitForTimeout(100); console.log(k + 1, await p.textContent('.hintbox')); }
  await p.screenshot({ path: '/tmp/shots/hint3.png' });
  console.log('Fehler:', errs.length ? errs : 'keine');
  await b.close();
})();
