const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  for (const [w, h, d, i] of [[1180, 740, 'experte', 1], [1080, 730, 'mittel', 0], [1024, 690, 'experte', 5], [820, 1100, 'experte', 2], [1366, 950, 'schwer', 0]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); await require('./testusers.cjs')(p);
    await p.goto('http://localhost:8123/');
    await p.evaluate(() => localStorage.clear());
    await p.reload();
    await p.click('.ucard >> nth=0');
    await p.click('[data-act="tab"][data-arg="cases"]');
    await p.click(`[data-act="casesDiff"][data-arg="${d}"]`);
    await p.click(`[data-act="openCase"][data-arg="${i}"]`);
    await p.waitForSelector('.board');
    await p.click('[data-m="ok"]').catch(() => {});
    await p.waitForTimeout(200);
    const r = await p.evaluate(() => { const t = document.querySelector('.tools').getBoundingClientRect(); const pa = document.querySelector('.playarea').getBoundingClientRect(); return { toolsBottom: Math.round(t.bottom), areaBottom: Math.round(pa.bottom), vh: innerHeight }; });
    console.log(w + 'x' + h, d, JSON.stringify(r), r.toolsBottom <= Math.min(r.areaBottom, r.vh) || h > w ? 'OK' : 'ABGESCHNITTEN');
    await p.screenshot({ path: `/tmp/shots/fit-${w}x${h}.png` });
  }
  await b.close();
})();
